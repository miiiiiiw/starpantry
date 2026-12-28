# 首屏人物視線追蹤 × 240 格狗狗精靈圖轉頭（桌機游標＋手機陀螺儀）

- **類別**：UI 元件與動態
- **標籤**：視線追蹤、精靈圖、陀螺儀體感、跨端互動、SmoothDamp、lerp、確認取自程式
- **來源網址**：https://www.oiloil.org
- **收藏日期**：2026-12-20

## 拆解內容

標註：確認，所有數值與邏輯取自網站原始碼（`684-2a599787e13dd047.js` 與 `9c1ceec4ce7ae3dd.css`）並經實機模擬驗證。

首屏角色看似整個人與狗都在盯著使用者，實際上是「四層分工」做出的極輕量錯覺：

- **第 1 層（人像本體）**：單張靜態圖 `person.png`（1086×1448），本身**完全不隨游標轉頭**，只套用 `5.4s ease-in-out infinite` 的微幅呼吸動畫（`translateY(-2px) rotate(-0.25deg)`，軸心 `31% 82%`）。
- **第 2 層（眼鏡內雙瞳孔）**：疊在左眼（`top: 25.7%; left: 22.6%`）與右眼（`top: 26.15%; left: 31.35%`）上的兩個圓形容器（寬 `6.8%`），裡面各一顆黑點透過 CSS 變數 `--eye-x`（最大 `±3.2px`）與 `--eye-y`（最大 `±2.4px`）位移，每幀用 `lerp 0.14` 追向游標；另附 `5.6s` 週期眨眼動畫（`blink-pupil` 隱形同時 `blink-lid` 橫線展開）。
- **第 3 層（240 格狗狗轉頭精靈圖）**：`dog-look-angle-atlas.webp`（3840×3600）切成 **16 欄 × 15 列 ＝ 240 格**，對應 360° 各方向視角（中性朝向為第 `157` 格）。用 `atan2(dy, dx)` 算出目標格號後，以「最短角差（±120 格環狀折返）」搭配 `SmoothDamp`（`smoothTime = 0.11s`、`maxSpeed = 460`）算出平滑格號，再切換 `background-position`（`col / 15 * 100%`、`row / 14 * 100%`）。
- **第 4 層（手機端陀螺儀體感，非相機眼球追蹤）**：原始碼完全沒有 `getUserMedia` 或臉部模型。手機端改監聽 `DeviceOrientationEvent`（iOS 需點擊「开启体感」按鈕呼叫 `DeviceOrientationEvent.requestPermission()`；Android 直接監聽）。首度收到事件或 `screen.orientation.angle`（0°/90°/180°/270°）改變時自動鎖定當下傾斜為基準歸零，並套用死區 `0.2°` 與飽和角（水平 `24°`、垂直 `20°`）。**注意：手機體感分支只驅動狗狗轉頭，人物瞳孔不動**；離屏時由 `IntersectionObserver`（`rootMargin: "100% 0px 100% 0px"`）自動復位回中性格 `157` 並停止 rAF。

## 通用版

把「角色活起來」拆成極低成本的四層：靜態微呼吸底圖 ＋ 極小位移瞳孔（CSS 變數 ＋ lerp）＋ 環狀精靈圖多角度頭／配角（最短角差 ＋ SmoothDamp）＋ 跨端輸入切換（桌機吃 `pointermove`，手機改吃 `DeviceOrientationEvent`）。不需要 3D 引擎或相機權限，就能做到近乎 3D 的凝視陪伴感。

### 可以換

- 角色與配角題材（人物、寵物、品牌吉祥物、產品機器人）。
- 精靈圖格數（例如 12×12＝144 格或 16×15＝240 格，只要配合總格數換算角度與 `background-size`）。
- 瞳孔活動半徑（依眼眶大小調整，通常 2–5 px）與眨眼週期（4–7 秒）。
- 手機體感靈敏度（死區 0.2°–1.5°、飽和角 18°–30°）。

### 不能動

- 環狀格號一定要做「最短角差折返」，否則角度跨過 0°/360° 邊界時角色會突然倒轉一圈。
- 手機陀螺儀必須有「進入時基準歸零＋方向旋轉補償＋死區」，否則躺著或橫拿手機時角色會一直歪向一邊。
- iOS 必須由使用者點擊按鈕觸發 `DeviceOrientationEvent.requestPermission()`，不能頁面載入就直接呼叫。
- 離屏與 `prefers-reduced-motion: reduce` 必須停掉迴圈並回到中性姿態。

## 可直接用的東西

### 瞳孔 CSS 與 240 格精靈圖定位（精簡版）

```css
:root { --eye-x: 0px; --eye-y: 0px; }
.hero-eye { position: absolute; width: 6.8%; aspect-ratio: 1; transform: translate(-50%, -50%); }
.hero-eye i {
  position: absolute; top: 50%; left: 50%; width: 34%; aspect-ratio: 1;
  border-radius: 50%; background: #1a1a1a;
  transform: translate3d(calc(-50% + var(--eye-x)), calc(-50% + var(--eye-y)), 0);
  animation: blink-pupil 5.6s infinite;
}
.hero-dog-sprite {
  background-image: url("/dog-look-angle-atlas.webp");
  background-size: 1600% 1500%; background-repeat: no-repeat;
  will-change: background-position;
}
```

### 最短角差＋陀螺儀死區核心（JS）

```js
const wrap240 = n => ((n % 240) + 240) % 240;
const shortDelta = (cur, target) => {
  let d = wrap240(target) - wrap240(cur);
  if (d > 120) d -= 240; else if (d < -120) d += 240;
  return d;
};
const deadZone = (val, dead = 0.2, max = 24) => {
  const a = Math.abs(val);
  return a <= dead ? 0 : Math.sign(val) * Math.min(1, (a - dead) / (max - dead));
};
// 切換精靈圖格號 f (0..239)
function setFrame(el, f) {
  const col = f % 16, row = Math.floor(f / 16);
  el.style.backgroundPosition = `${(col / 15) * 100}% ${(row / 14) * 100}%`;
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：原生 CSS ＋ 原生 JS：靜態人像 person.png 加呼吸動畫、瞳孔以 CSS 變數位移、240 格狗狗精靈圖 dog-look-angle-atlas.webp 切換 background-position；手機端用 DeviceOrientationEvent，離屏用 IntersectionObserver（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：需外部資產或權限取捨：要自備人像圖與多角度精靈圖；GitHub Pages 是 HTTPS，可用陀螺儀，但 iOS 必須由使用者點擊按鈕觸發 requestPermission()。
- **純 HTML + CSS + JS 低耗能遷移**：原生做法，不用 Canvas 或 WebGL。沒有精靈圖時可先只做瞳孔跟隨；沒有陀螺儀權限時退回觸控或保持中性朝向。離屏與偏好減少動態時停掉迴圈。

## 適合用在哪

個人品牌／獨立開發者首頁 Hero、產品吉祥物互動區、AI 助手待機形象、輕量不吃 GPU 的雙端角色互動頁。

## 所屬模式卡

`pointer-proximity-attraction-ui`（游標感應與磁吸互動）

## 相關詞

- `pointer-follow`　跟隨游標
- `proximity-field`　游標近距離感應場
- `spring-physics`　彈簧物理
- `pointer-fine-media-query`　細指標媒體查詢
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `device-orientation-event`　裝置方向事件
- `device-orientation-permission`　iOS 體感權限請求
- `screen-orientation-api`　螢幕方向介面
- `intersection-observer`　交叉觀察器
- `lerp`　線性插值
- `smooth-damp`　臨界阻尼平滑
- `angle-wrapping`　最短角差折返
- `sensor-dead-zone`　感測器死區
- `baseline-calibration`　基準姿態歸零
- `sprite-atlas`　精靈圖集
- `pupil-look-at`　瞳孔視線追蹤
- `blink-animation`　自然眨眼動畫

## 縮圖

assets/2026-12-20-oiloil-hero-gaze.png
