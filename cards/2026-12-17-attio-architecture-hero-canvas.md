# Hero Canvas 2D 字元格網開場與捲動裂解

- **類別**：質感與手法
- **標籤**：Canvas 2D、字元格網、打字機、開場動畫、捲動連動、亂碼、虛線球體、黑白灰
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

開場不是 WebGL，而是純 Canvas 2D：白底上一面 JetBrains Mono 字元格網，黑色小方塊沿格線移動，置中的襯線大標逐字打出；往下捲時格網裂開，最後浮出一個旋轉的虛線球體。以下取自頁面原始碼筆記 assets/2026-12-17-attio-architecture-source.md（確認）。

### 技術

- `getContext("2d", { alpha: false })`，Canvas 2D。用 `fillRect` 畫方塊、`fillText` 畫字元、`Path2D`＋`stroke` 畫球體虛線。
- 字元與球體刻度圈先畫到離屏 canvas（`document.createElement("canvas")`），再 `drawImage` 貼回主畫面。
- 顏色從 canvas 的 computed style 讀：底 `#fff`、墨色 `#1c1d1f`、球體 `#b5bdc9`、線 `#8f99a8`；字體是 JetBrains Mono。
- devicePixelRatio 上限 2。字元格：欄寬＝13px 等寬字「M」的寬度，列高 18px。
- 動畫迴圈只在 Hero 與視窗相交時跑（IntersectionObserver）。

### 開始條件

- 伺服器輸出的 `<section>` 帶 `data-intro="pending"`。
- 沒開減少動態、而且 `scrollY < 4` 時進入 pending；pending 期間只畫空白底色。
- pending 開始播放的條件：`document.fonts.ready` 完成、目前在第 0 段、`scrollY < 4`。
- 結束：使用者捲動（`scrollY >= 4`）或播放滿 3.17 秒；按鍵（Alt／Ctrl／Meta／Shift 除外）或 pointerdown 會跳過。
- 偏好減少動態：不播開場，直接顯示完整標題。

### 開場節奏（共 3.17 秒）

- 字元格網：前 1.1 秒內建立，`grid = min(1, t/1.1)`；橫線 `-`、直線 `¦`、交點 `+`。
- 方塊：每顆出發時間 `1 + 0.09 * a + 0.06 * rand()` 秒；出發前 0.28 秒在起點畫一個亂碼字元（字元集 `$/^+#~|&<>\=*%`）。
- 路徑先直走再橫走（曼哈頓路徑）；移動時間和距離成正比，速度係數 `clamp(0.6, 1.3, 距離/45)`，緩動 `easeInOutCubic`。
- 拖尾：落後 8% 行程的位置透明度 0.2，落後 4% 的位置透明度 0.45。
- 起點在下方，離中線至少 4 欄、離中列至少 5 列，左右交替。
- 打字機：第一次每字 22ms，之後換句每字 12ms；換行處停 70ms。第一次開始前等 1660ms。游標是一條 0.5em 寬、0.065em 高的橫線；等待時以 530ms 閃 2 次，閒置時 1.06s 無限閃。還沒打出的字用 `visibility:hidden` 佔位，置中位置不會跳動。
- 三句標題依捲動切換，門檻 `[0, 0.3, 0.62]`。

### 捲動裂解與球體

- 裂開進度：捲動進度 0 → 0.58，套 `easeInOutCubic`。網格裂開後部分字元飄向兩側邊緣，最多 140 個，每 0.5 到 3 秒換掉字串裡的一個字元。
- 球體出現：捲動進度 0.62 → 0.95；20 條經線，緯線在緯度 `[0.157, 0.334, 0.478, 0.664]` 加赤道，拆成虛線段，以 3D 座標旋轉；背面透明度 0.3，依深度分 8 級淡出。
- 外圈刻度每 3° 一格、中刻度每 15°、長刻度每 45°；一段弧跟著滑鼠方向（靜止角 -69°）。
- 震動：球體出現後 0.25 秒內或 agent 醒來後，畫面位移最多 `10*z*2` px，每 0.03 秒換一次亂數。

### 彩蛋：三個可點擊喚醒的 agent 方塊

| 名稱 | 顏色 | 醒來後的旋轉符號 | 每格秒數 |
| --- | --- | --- | --- |
| claude | `#d97757` | ✻ ✽ ✻ ✶ ✳ ✢ · ✢ ✳ ✶ | 0.12 |
| gemini | `rgb(145 119 199)` | ✦ ✦ ✧ | 0.18 |
| gpt | 墨色（跟隨主題） | ⊛ ❂ ✺ ❂ | 0.15 |

點擊還沒醒的方塊（半徑 24px 內）會喚醒下一個：先亂碼 0.3 秒（每 0.04 秒換字），再播放旋轉符號；滑鼠移到未醒的方塊上時游標變 pointer。

## 通用版

規則：

- 用純 Canvas 2D 畫「等寬字元格網＋幾何方塊沿格線移動＋襯線打字機標題」，就能做出俐落的科技開場，不必上 3D 引擎。
- 開場要等字體載完才起跑（`document.fonts.ready`），而且只在頁面頂端播放。
- 節奏：約 1 秒建格網 → 方塊沿格線移動並拖殘影 → 大標逐字打出（每字約 20ms）→ 總長約 3 秒。
- 使用者一捲動、按鍵或點擊就立刻跳過；偏好減少動態時直接顯示完成畫面。
- 捲動後把開場元素「裂解」帶走，再換成下一個圖形（原作是虛線球體）。

### 可以換

- 格網字元、亂碼字元集、方塊數量。
- 標題字體與文字、打字速度。
- 捲動後出現的圖形。
- 配色（原作是白底黑字）。

### 不能動

- 方塊必須沿格線走（先直再橫），才有「電路、製圖」的感覺。
- 格網、方塊、標題要共用同一套細線與單色。
- 一定要能跳過，並尊重減少動態設定。
- 字體沒載完不要開始，否則格網字寬會跳動。

## 可直接用的東西

### 關鍵參數

| 參數 | 值 |
| --- | --- |
| 開場總長 | 3.17s |
| 格網建立 | 1.1s |
| 方塊出發 | 1 + 0.09·a + 0.06·rand() 秒，出發前 0.28s 閃亂碼 |
| 方塊緩動 | easeInOutCubic，速度係數 clamp(0.6, 1.3, 距離/45) |
| 拖尾 | 落後 8%／透明度 0.2；落後 4%／透明度 0.45 |
| 打字 | 首次 22ms／字，之後 12ms／字，換行停 70ms |
| 裂解 | 捲動進度 0 → 0.58，最多 140 個亂碼字元 |
| 球體 | 捲動進度 0.62 → 0.95，20 條經線 |
| 字元格 | 欄寬＝13px「M」寬，列高 18px |

### 核心狀態機（依原始碼整理的邏輯摘要）

```js
// 初始：沒開減少動態且在頁首 → pending
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let state = (!reduce && scrollY < 4) ? "pending" : "done";

// pending：等字體載完才開始；期間只畫空白底
async function startWhenReady(){
  await document.fonts.ready;
  if (state === "pending" && scrollY < 4) { state = "playing"; t0 = performance.now(); }
}

// 每幀
function frame(now){
  if (state === "pending") return draw({ grid:0, open:0, rip:0 });
  if (state === "playing") {
    const t = (now - t0) / 1000;
    if (t >= 3.17 || scrollY >= 4) { state = "done"; }
    return draw({ grid: Math.min(1, t / 1.1), /* 方塊、拖尾、打字機 */ });
  }
  // done 之後依捲動進度 p：
  // rip   = easeInOutCubic(clamp((p - 0) / 0.58))
  // globe = clamp((p - 0.62) / (0.95 - 0.62))
}
// 按鍵或 pointerdown → 跳過開場
```

原始碼筆記存於 assets/2026-12-17-attio-architecture-source.md。

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：原生 Canvas 2D（getContext("2d", { alpha: false })），用 fillRect、fillText、Path2D 繪製，字元與球體刻度先畫到離屏 canvas 再貼回；IntersectionObserver 控制迴圈只在 Hero 可見時跑（確認，取自原始碼筆記）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不需外部圖檔；字元用 JetBrains Mono，若不想載入字型檔可改用系統等寬字。
- **純 HTML + CSS + JS 低耗能遷移**：原生 Canvas 2D 加 requestAnimationFrame 即可，記得處理 devicePixelRatio 與離屏快取；離開畫面時停止迴圈。

## 適合用在哪

建議：技術產品或開發者工具的首頁開場、活動或發表頁的序幕、作品集首屏。

## 所屬模式卡

`scroll-driven-section-transform-ui`　捲動位置驅動的區塊變形

## 相關詞

- `canvas-2d`　Canvas 2D
- `offscreen-canvas`　離屏畫布
- `dot-matrix-ascii-art`　點陣／字元圖
- `scroll-linked-reveal`　捲動連動顯現
- `motion-visibility-apis`　prefers-reduced-motion 與 Page Visibility API

## 縮圖

assets/2026-12-17-attio-architecture-hero-canvas.png（開場播放中：字元格網、上方的黑色小方塊群，置中襯線大標）
