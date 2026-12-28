# 開場三段節奏：中央小圖顯影、48 張照片錯開鋪滿、鏡頭推進到選中的一張

- **類別**：UI 元件與動態
- **標籤**：開場序列、載入動畫、縮圖鋪滿、鏡頭推進、錯開、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：開場與浮現樣式的預設值、著色器註解為**確認**，取自 `photosApp-DFKUV-0p.js` 與 `Scene-DDCPQg3z.js`；畫面流程標「推測」的是看截圖判斷。

### 開場樣式（確認）

- 可選開場：`preload`（Preloader）、`arrive`（Arrive）、`flip`（Flip-book）、`off`。預設 `Ga = preload`。
- 照片浮現樣式清單：Gather + depth（15）、Pulse（0）、Pulse early（0）、Pop（7）、Ripple（1）、Drops（2）、Liquid（3）、Fade（4）、Develop（5）。清單第一項是 Gather + depth，非設計者模式取第一項，所以預設是 Gather + depth。

### Gather + depth（確認，著色器註解）

- 「the drift inside the frame runs on its own clock, swept across the sheet from the top left … staggered … so it doesn't look like all images zoom inside at once」。
- 深度係數：桌機 1、手機 0.35、交接 0.38（`revealDepth = { desktop: 1, mobile: 0.35, handoff: 0.38 }`）。
- 中央那張不跟著脈動：「waits under the loader's ink and is uncovered as the ink lifts off」。

### 畫面流程（推測，看 `sheet_gi_desk.png`）

1. 背景先出現淡淡的點陣，中央一張小圖由灰慢慢顯影。
2. 48 張照片以錯落的欄位鋪滿整個畫面，像一張張相片攤在桌上。
3. 鏡頭推進，畫面落到選中的那張，四周介面再出現。

## 通用版

載入型開場分三段：「一張 → 一片 → 一張」。先在畫面中央給一張小預覽，讓等待有焦點；載入完成後把整批縮圖鋪滿畫面，出現順序從一個角落掃過去、彼此錯開，不要同時出現；最後鏡頭推進到其中一張，直接銜接主要瀏覽畫面。手機上降低深度與位移幅度。

### 可以換

- 縮圖數量與排列（錯落欄、格線、散落）。
- 掃過的方向（左上到右下、中央往外）。
- 推進的目標與速度。
- 預覽小圖的顯影方式。

### 不能動

- 保留「一張、一片、一張」的三段節奏。
- 縮圖出現要錯開，不能整片同時出現。
- 最後要落在主畫面的那一張，位置與大小接得上。

## 可直接用的東西

```js
// 深度係數：手機降低
const revealDepth = { desktop: 1, mobile: 0.35, handoff: 0.38 };
// 錯開：依縮圖到起始角的距離決定出現時間
function revealDelay(x, y, maxDist, spread = 0.6) {
  return (Math.hypot(x, y) / maxDist) * spread; // 0…spread 秒
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：照片浮現由片段著色器處理（Gather + depth，深度係數桌機 1、手機 0.35），開場樣式預設 preload；卡片相關詞列有 Three.js／React Three Fiber 與 Web Worker（著色器與預設值確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：需外部資產或權限取捨：要準備多張照片；若沿用 3D 函式庫需載入該函式庫，手寫 WebGL 則不必。
- **純 HTML + CSS + JS 低耗能遷移**：簡化版可用 DOM 圖片加 CSS transform 與錯開延遲：中央小圖先淡入，其餘照片錯開出現，最後用 scale 與位移模擬鏡頭推進；要保留框內漂移與深度感時再改用手寫 WebGL。

## 適合用在哪

作品集首頁、圖庫入口、品牌形象頁開場、展覽網站。

## 所屬模式卡

無

## 相關詞

- `preload-intro-sequence`　載入開場序列
- `threejs-r3f`　Three.js／React Three Fiber
- `fragment-shader`　片段著色器
- `photography-portfolio`　攝影作品集網站
- `web-worker`　Web Worker
- `distance-field`　距離場（SDF）
- `distance-transform`　距離轉換
- `developer-tray-reveal`　顯影盤顯影
- `paper-fibres`　紙纖維

## 縮圖

assets/2026-12-25-val-dorcia-intro-gather-ui.png（桌機開場連續畫面：中央小圖顯影、照片鋪滿、推進到單張）
