# 玻璃控制列

- **類別**：UI 元件與動態
- **標籤**：玻璃、控制列、品質切換、無障礙、深色、毛玻璃
- **來源網址**：https://claude.ai/artifact/UzRLokLpvpvvywRatMSFtj（claude.ai artifact「流體分形動態背景」；未取得作者資訊，不記錄）
- **收藏日期**：2026-12-10

## 拆解內容

標題文字下方的一條浮動控制列，疊在動態背景上；以下數值取自原始碼（確認）。

### 控制列本體

- 底：`rgba(8,14,32,.55)`，邊框 `1px solid rgba(255,255,255,.14)`，圓角 16px，內距 10px，間距 10px。
- 模糊：`backdrop-filter: blur(10px)`，同時寫 -webkit- 前綴。
- 寬度：`width: fit-content; max-width: 100%`；手機（寬度 600px 以下）改為滿寬，分段按鈕平均分配。

### 元件

- 品質分段切換：省電、標準、高畫質（三選一）。外框圓角 12px、overflow hidden；選中項底色 `rgba(242,160,123,.22)`（珊瑚 22%），文字 #fff。以 `aria-pressed` 表示狀態。
- 暫停／繼續：同一顆按鈕，按下後文字在「暫停」與「繼續」間切換，並以 aria-pressed 記錄。
- 複製程式碼：按下後複製可直接貼用的 canvas 加 script；文字變「已複製」，1800ms 後還原；剪貼簿失敗則顯示「無法複製」。
- fps 讀數：13px、tabular-nums，每 1000ms 更新一次；暫停時顯示「已停止」；不支援 WebGL 時顯示「不支援 WebGL」。
- 按鈕尺寸：最小高 44px、字 15px、左右內距 16px。
- 聚焦：`outline: 2px solid #f2a07b; outline-offset: 2px`，只在 focus-visible 出現。

### 狀態與動態

- 滑鼠或手指在畫面上移動，會推動背景的流場，提示文字寫「在畫面上拖曳或滑動，可以推動流場」。
- 切到別的分頁（document.hidden）就停止運算；回來再啟動。
- 偏好減少動態（prefers-reduced-motion）：背景只畫一張靜態畫面，CSS 也把 animation 與 transition 設為 none。
- 時間長度與緩動：原始碼沒有設定任何 CSS transition 或 animation，控制列本身沒有動畫；唯一的時間值是「已複製」顯示 1800ms 與 fps 每 1000ms 更新。

## 通用版

規則：

- 控制列是「半透明深色底＋背景模糊＋細亮邊」的圓角容器，底的透明度約 55%、模糊約 10px、邊框約 14% 白。
- 容器內的分段切換與按鈕共用同一組圓角（外大內小：16 對 12）、同一條細邊與同一個強調色。
- 選中狀態不靠加粗或換字色，而是用強調色的低透明度（約 22%）當底。
- 每個互動元件最小高度 44px，聚焦框用強調色、2px、外移 2px。
- 狀態讀數（fps、已複製）放在列尾，用較小、較暗的字與等寬數字。
- 動態相關的元件要有三個保護：分頁隱藏停止運算、偏好減少動態時靜止、提供暫停。

### 可以換

- 強調色與玻璃底色的色相（保持半透明深色即可）。
- 圓角大小（外圈與內圈維持外大內小的關係即可）。
- 分段選項的數量與文字、按鈕的功能。
- 模糊強度（原作 10px）。

### 不能動

- 一定要有 backdrop-filter 與半透明底，兩者缺一，玻璃感就不成立。
- 選中狀態必須用強調色透明底，而不是粗體。
- 最小高度 44px 與可見的聚焦框，是這個元件可用性的底線。
- 背景在分頁隱藏時要停止運算，並尊重減少動態的設定。

## 可直接用的東西

### 控制列 CSS（摘自原始碼）

```css
:root{--ink:#eef4f5;--dim:#a9bcc4;--glass:rgba(8,14,32,.55);--line:rgba(255,255,255,.14);--acc:#f2a07b}
.bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px;border:1px solid var(--line);border-radius:16px;background:var(--glass);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);width:fit-content;max-width:100%}
.seg{display:flex;border:1px solid var(--line);border-radius:12px;overflow:hidden}
button{font:inherit;font-size:15px;color:var(--ink);background:transparent;border:0;min-height:44px;padding:0 16px;cursor:pointer}
.seg button[aria-pressed=true]{background:rgba(242,160,123,.22);color:#fff}
.btn{border:1px solid var(--line);border-radius:12px}
button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.stat{font-size:13px;color:var(--dim);padding:0 6px;font-variant-numeric:tabular-nums;white-space:nowrap}
@media(max-width:600px){.bar{width:100%}.seg{flex:1}.seg button{flex:1;padding:0 8px}}
```

### HTML 結構（摘自原始碼）

```html
<div class="bar" role="group" aria-label="背景控制">
  <div class="seg" id="q">
    <button data-q="low" aria-pressed="false">省電</button>
    <button data-q="mid" aria-pressed="true">標準</button>
    <button data-q="high" aria-pressed="false">高畫質</button>
  </div>
  <button class="btn" id="pause" aria-pressed="false">暫停</button>
  <button class="btn" id="copy">複製程式碼</button>
  <span class="stat" id="stat">— fps</span>
</div>
```

### 停止運算與減少動態（JS，摘自原始碼）

```js
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
reduce.addEventListener?.('change',()=>reduce.matches?(stop(),still()):start());
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：原生 HTML ＋ CSS（backdrop-filter 玻璃底、aria-pressed 狀態）＋ 原生 JS（暫停、品質切換、複製、fps 讀數、visibilitychange 與 prefers-reduced-motion）（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。控制列的 CSS 與 HTML 結構都已摘在本卡，不需外部資產；「複製程式碼」用到剪貼簿 API，GitHub Pages 是 HTTPS 可用，失敗時原作會顯示「無法複製」。
- **純 HTML + CSS + JS 低耗能遷移**：完全是原生寫法，零套件。按鈕切換 aria-pressed、用 CSS 變數控制選中底色即可；控制列本身沒有動畫，成本很低。

## 適合用在哪

建議：任何疊在動態或影像背景上的小型控制面板，例如播放器控制、背景設定、示範頁的參數切換。

## 所屬模式卡

目前沒有。

## 相關詞

- `backdrop-filter`　backdrop-filter
- `glassmorphism`　玻璃擬態
- `motion-visibility-apis`　prefers-reduced-motion 與 Page Visibility API

## 縮圖

assets/2026-12-10-fluid-fractal-paused.png（暫停後按鈕變「繼續」、讀數變「已停止」；截圖含瀏覽器頂部列）
