# 游標感應與磁吸互動（模式卡）

- **類別**：UI 元件與動態
- **標籤**：模式卡、游標感應、磁吸按鈕、近距離場域、光學鏡、陀螺儀替代、微互動
- **來源網址**：跨素材歸納（Attio Architecture ＋ Tony 互動動效合集 ＋ oiloil.org）
- **收藏日期**：2026-12-18

## 拆解內容

這張模式卡歸納自三份不同來源、共 6 張素材卡的共同互動手法：把游標從單純的「點擊工具」升級成「帶有影響半徑的物理場源」，並在觸控裝置上提供合理的感測器替代方案。只要指標進入感應區，畫面上的字元、按鈕、3D 幾何、角色視線或圖像遮罩就會依距離與方向產生連續、有手感的即時回饋。

- **Attio Architecture**：桌面端細指標 hover 時，主詞列往左推開並讓等寬黑底說明卡帶彈簧跟著游標滑動；背景字元陣列則在游標周邊半徑內點亮、擾動字元，形成近距離感應場。
- **Tony 互動動效合集**：把同一個原理延伸到四種載體——按鈕本體朝游標磁吸偏移並推出背景短線波紋（#3）、3D 角錐與螢光點陣依游標距離翻轉／凹陷（#2、#4）、以及跟隨游標移動的圓形像素還原鏡與光學放大鏡（#7、#12）。
- **oiloil.org**：把場源回饋套在「角色凝視」上——桌機滑鼠同時驅動人物極小位移瞳孔（`±3.2/±2.4px`、`lerp 0.14`）與 240 格狗狗精靈圖轉頭（最短角差＋`SmoothDamp 0.11s`）；手機端沒有 hover，改由使用者點按鈕授權 `DeviceOrientationEvent`（含基準歸零、螢幕方向補償與 `0.2°` 死區），用傾斜角度接手驅動狗狗轉頭。

## 通用版

在互動區域內追蹤指標座標 `(x, y)`（或觸控端的傾斜向量 `(gamma, beta)`），計算目標元素與感應源的距離 `d` 或方向角 `atan2(dy, dx)`，透過平滑衰減函數（如高斯衰減、`smoothstep` 或死區夾值）映射到位移、縮放、翻轉角、精靈圖格號或遮罩中心，並加上彈簧、`lerp` 或 `SmoothDamp` 讓離開後平順回位。

### 核心參數區間

| 參數 | 建議區間 | 說明 |
| --- | --- | --- |
| 感應半徑（Radius） | 80–240 px（或畫布寬度 15–30%） | 太小不易察覺，太大會讓整頁同時晃動干擾閱讀 |
| 最大位移（Max Pull） | 2–4 px（瞳孔）／8–18 px（按鈕）／0.3–0.8 單位（3D） | 限制偏移上限，避免元素跑太遠或脫框 |
| 平滑係數（Lerp / SmoothDamp） | Lerp 0.10–0.22 ／ SmoothDamp 0.08–0.15s | 數值越低越有重量延遲感，越高越緊跟 |
| 跨端輸入切換 | 桌機 `(hover: hover) and (pointer: fine)`；手機退靜態或改吃 `DeviceOrientationEvent`（死區 0.2°–1.5° ＋ 基準歸零） | iOS 需按鈕觸發 `requestPermission()`，並依 `screen.orientation.angle` 修正軸向 |

### 可以換

- 感應對象（單顆按鈕、文字卡片、點陣背景、3D 網格、雙層圖像遮罩、角色瞳孔與多角度精靈圖）。
- 場域力方向（朝游標吸引、遠離游標排斥、繞軸傾斜、視線凝視、揭露底層清晰圖）。
- 觸控端策略（直接退回靜態，或切換成陀螺儀傾斜感應）。
- 視覺風格（極簡工程線稿、高飽和 3D、手繪筆記本插畫、攝影寫實）。

### 不能動

- 必須有「距離衰減／死區」與「偏移上限」，不能讓元素無限制亂飛或因感測器微震抖動。
- 游標離開感應區、區塊離屏或方向切換時必須平滑回正／重新歸零，不能停在歪斜殘留狀態。
- 手機等粗指標裝置不可把必要資訊藏在 hover 裡；若啟用陀螺儀，iOS 必須由使用者主動點擊授權。

## 可直接用的東西

### 跨載體游標場域計算核心（JS 通用骨架）

```js
function computeProximity(pointer, targetCenter, radius, maxPull = 14) {
  const dx = pointer.x - targetCenter.x;
  const dy = pointer.y - targetCenter.y;
  const dist = Math.hypot(dx, dy);
  if (dist >= radius) return { active: false, strength: 0, tx: 0, ty: 0 };
  const t = 1 - dist / radius;
  const strength = t * t * (3 - 2 * t); // smoothstep 衰減
  return {
    active: true,
    strength,
    tx: (dx / (dist || 1)) * maxPull * strength,
    ty: (dy / (dist || 1)) * maxPull * strength,
  };
}
```

## 適合用在哪

桌面端作品集首頁、產品架構導覽頁、主 CTA 磁吸按鈕、互動式背景點陣、圖片細節放大檢視區、跨端陪伴型吉祥物 Hero。

## 所屬模式卡

本卡即為模式卡（來源卡共 6 張：`2026-12-17-attio-architecture-ui`、`2026-12-17-attio-architecture-text-motion`、`2026-12-18-tony-motion-pointer-physics-ui`、`2026-12-18-tony-motion-optical-lens-texture`、`2026-12-18-tony-motion-3d-fields-texture`、`2026-12-20-oiloil-hero-gaze-ui`）。

## 相關詞

- `pointer-follow`　跟隨游標
- `proximity-field`　游標近距離感應場
- `magnetic-button-physics`　磁力吸附互動
- `spring-physics`　彈簧物理
- `optical-refraction`　光學玻璃折射
- `device-orientation-event`　裝置方向事件
- `lerp`　線性插值
- `smooth-damp`　臨界阻尼平滑

## 縮圖

assets/pattern-pointer-proximity-attraction.png（2×2 跨素材拼貼：Attio 感應背景與跟隨卡＋Tony 磁力按鈕與光學放大鏡）
