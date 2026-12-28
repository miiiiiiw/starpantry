# 圓形波深淺色轉場＋手寫塗鴉線＋Web Audio 微音效

- **類別**：UI 元件與動態
- **標籤**：圓形波轉場、深淺色切換、手寫塗鴉線、微音效、Web Audio、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：著色器算式、CSS 與音檔清單為**確認**，取自 `Scene-DDCPQg3z.js`、`photos-CnMw6uOI.css` 與載入請求紀錄；標「推測」的是看截圖判斷。

### 深淺色圓形波（確認）

- 點右上的圓點切換深淺色；偏好存在 `photos-v3:dark`。
- 波形 `Cl = [Smear, Shatter]`，預設 `waveStyle = 0`，即 Smear。
- 波前距離 `e = uRadius - length(s - uDot)`，從觸發點 `uDot` 擴散。
- 照片彎曲帶：`front = exp(-e * e / 9000.0) * uWave`。
- 頁面柔邊：`edge = exp(-e * e / (2.0 * 26.0 * 26.0)) * uWave`。
- 新舊底色：`mix(uGroundA, uGroundB, smoothstep(-1.0, 1.0, e))`。
- 註解說明頁面只留一道柔邊：「the page shows one soft rim at the front」。
- Shatter：「the print breaks into tiles that jolt as the front crosses」，格子 `floor(vScreen / 42.0)`，抖動帶 `exp(-eS * eS / (2.0 * 110.0 * 110.0))`，位移最多 70px。
- 波前經過照片時會短暫露出長按的繪畫版（見 Field notes 卡）。
- 畫面（推測，看 `desk_theme_sheet.png`）：深色圓從右上角擴散，邊緣帶一圈亮邊，最後整頁變深。

### 手寫塗鴉線（確認，CSS）

- 選取文字的塗鴉線 `.v3-selection-scribble`：`mix-blend-mode: difference`，線寬 1.25px、圓頭、透明度 0.7，`stroke-dasharray: 1`，以 `v3-pen-stroke` 在 0.22 秒內畫出。
- 連結的塗鴉底線 `.v3-fill-scribble` 在 hover、鍵盤 focus 或面板展開時畫出。
- 簡介頁的關鍵詞底線（推測，看 `gd_about.png`）。

### 微音效（確認）

- 用 Web Audio 的 `AudioContext` 播放。
- 載入的音檔共 16 個：about-close、about-open、glitch-a、glitch-b、phantom、open、paper、reveal、riser、sheet、shutter-a、shutter-b、theme、tick、tick-soft、tune。
- 預設靜音（根元素有 `data-sfx-silent`），可用按鈕或 m 鍵切換；靜音偏好存在 `photos-v3:muted`。

### 時間與緩動（確認）

- `--dur-fast: 0.18s`、`--dur-base: 0.22s`、`--dur-slow: 0.3s`、`--dur-micro: 0.12s`。
- `--ease-out: cubic-bezier(.22, 1, .36, 1)`、`--ease-in-out: cubic-bezier(.625, .05, 0, 1)`、`--ease-hover: cubic-bezier(.4, 0, .2, 1)`。
- `prefers-reduced-motion: reduce` 時把時間變數歸零。

## 通用版

主題切換不用整頁淡化，而是從觸發點長出一個圓形前沿，前沿半徑隨時間變大；新舊底色在前沿前後各 1 個單位內平滑交換，前沿本身帶一道柔邊，照片在前沿附近輕微彎曲。可另備一種碎裂版本：前沿經過時把畫面切成小格各自抖動。文字細節用手寫線：選取或 hover 時，一條手繪線用描邊動畫畫出來。每個動作配一個短音效，但預設靜音，由使用者主動打開。

### 可以換

- 波的起點（按鈕、點擊位置、畫面角落）。
- 前沿質感（柔邊、折射、碎裂）。
- 音效素材與對應的動作。
- 塗鴉線的粗細與顏色。

### 不能動

- 波從觸發點擴散，讓使用者知道是自己觸發的。
- 音效預設關閉。
- 尊重減少動態設定。

## 可直接用的東西

```glsl
float e = uRadius - length(s - uDot);
float front = exp(-e * e / 9000.0) * uWave;
float edge  = exp(-e * e / (2.0 * 26.0 * 26.0)) * uWave;
vec3 ground = mix(uGroundA, uGroundB, smoothstep(-1.0, 1.0, e));
```

```css
:root {
  --dur-fast: .18s; --dur-base: .22s; --dur-slow: .3s;
  --ease-out: cubic-bezier(.22, 1, .36, 1);
  --ease-in-out: cubic-bezier(.625, .05, 0, 1);
}
.selection-scribble { mix-blend-mode: difference; pointer-events: none; }
.selection-scribble path {
  fill: none; stroke: currentColor; stroke-width: 1.25px; stroke-linecap: round;
  opacity: .7; stroke-dasharray: 1; animation: pen-stroke var(--dur-base) var(--ease-out) both;
}
@keyframes pen-stroke { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { :root { --dur-fast: 0s; --dur-base: 0s; --dur-slow: 0s; } }
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：深淺色圓形波由片段著色器計算波前、柔邊與照片彎曲；手寫塗鴉線是 CSS（stroke-dasharray 描邊、mix-blend-mode: difference）；微音效用 Web Audio 的 AudioContext 播放 16 個音檔，預設靜音（確認，取自原始碼與載入請求紀錄）。
- **單頁 HTML（GitHub Pages）可行性**：需外部資產或權限取捨：音效需要另外準備音檔；瀏覽器通常要求使用者互動後才能啟動 AudioContext，原作預設靜音、由使用者打開，正好符合。
- **純 HTML + CSS + JS 低耗能遷移**：圓形波可用原生 WebGL，或簡化成 CSS clip-path: circle() 從觸發點放大（沒有彎曲與亮邊）；塗鴉線用內嵌 SVG path 加描邊動畫；音效用原生 AudioContext 或 Audio 元素。

## 適合用在哪

有雙主題的作品集、品牌網站的主題切換、需要觸感回饋的介面、個人網站。

## 所屬模式卡

無

## 相關詞

- `circular-reveal`　圓形揭露轉場
- `web-audio-api`　網頁音訊 API
- `mix-blend-difference`　差值混色
- `smoothstep`　平滑階梯函數
- `motion-visibility-apis`　偏好減少動態與頁面可見性

## 縮圖

assets/2026-12-25-val-dorcia-theme-wave-sound-ui.png（深淺色切換連續畫面：深色圓從右上角擴散到整頁，並接到簡介頁）
