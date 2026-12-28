# Five Reasons 彈簧跟隨互動牆 × 吸底章節導覽列

- **類別**：UI 元件與動態
- **標籤**：彈簧跟隨、hover 互動、分區命中、吸底導覽、章節切換、細線按鈕、觸控降級、cqi
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

這張卡收兩個互動元件：Five Reasons 的 hover 互動牆，以及捲動時固定在底部的三段章節條（附收尾的細線雙格按鈕）。以下取自頁面原始碼筆記 assets/2026-12-17-attio-architecture-source.md 與頁面 HTML、CSS（確認）。

### Five Reasons 互動牆

- 五個襯線大字（Scale、Context、Interface、Language、Permissions）排成 3 列，平常 opacity 0.2，旁邊有細直線與邊緣折線。
- 分區命中：事件掛在整個容器（pointerenter／pointermove／pointerleave），不是掛在文字上。容器依 y 切成 3 列，每列依 x 在相鄰兩詞的中點切開，所以滑到詞旁邊的空白也會啟用那個詞。觸控不啟用。
- 啟用的詞：opacity 0.2 → 1（`transition-opacity 200ms ease-out`），並橫移 `3 * slide` cqi（Scale、Interface 往左，其餘往右），`transition: translate 500ms cubic-bezier(0.23, 1, 0.32, 1)`。
- 細線同步：相鄰詞之間的兩條直線和邊緣折線群（9 或 11 條），依兩端位移量線性內插 `from + (to - from) * r`，看起來像被拉開或收攏。
- 跟隨黑卡：`useSpring`，參數 `{ stiffness: 300, damping: 20, mass: 0.5 }`。黑底 `#101010`，寬 `w-82.25`（20.5625rem，約 329px），圓角 `.25rem`，內距 12px；標題 `[詞]` 15px 白字，說明 12px `#717a88`；淡入淡出 150ms。
- 卡片位置：`x = 滑鼠x + 16 - a * (卡寬 + 32)`，其中 `a = clamp(滑鼠x / 容器寬, 0, 1)`；`y = 滑鼠y + 16`。滑鼠越靠右，卡片越往游標左側移，不會超出視窗。第一次出現直接定位，之後彈簧跟隨；減少動態時直接跟隨。
- pointerleave 後 200ms 內仍追蹤 window 的 pointermove，讓卡片淡出時繼續跟著。鍵盤 `:focus-visible` 聚焦時也會啟用，Escape 取消。
- 只在 `@media (min-width:768px) and (pointer:fine)` 啟用。手機或觸控改成點按展開的手風琴：說明區用 CSS Grid `grid-rows` 從 `0fr` 到 `1fr`，500ms、同一條曲線；線條區高度 1px → `h-20`。

### 吸底章節導覽列

- `nav[aria-label="Chapters"]`：`fixed inset-x-0 bottom-0 z-10`，隱藏時 `invisible` 並 `translate-y-full`，轉場 300ms ease-out。
- 三段 `Story [01]`／`Architecture [02]`／`Launch [03]`：`grid-cols-3`，上緣 1px 細線，底色次背景；JetBrains Mono 500、12px、全大寫、字距 0.05em；每格高 36px，lg 以下 44px。
- 所在章節：底下墊一塊 `#101010` 實心黑底，用 `layoutId` 在章節間滑動，0.4 秒、ease `[0.22, 1, 0.36, 1]`；選中文字 `#fff`，編號 `#b5bdc9`；目前章節標 `aria-current="location"`。
- 進入黑底段落時整條導覽加上 `dark` 類別跟著換色；點擊平滑捲到該章節（減少動態時直接跳）。

### 收尾細線雙格按鈕

- 外框 `grid grid-cols-2 border border-subtle-stroke`，最寬 580px（max-w-145）。
- 兩格 `Talk to us`／`Get started`：高 58px（lg 以上 81px），中間一條 1px 直線（`border-l`），無圓角，等寬 12px 全大寫；hover 或鍵盤聚焦時底色變次背景，`transition-colors 150ms ease-out`。

## 通用版

規則：

- 一組大字選項平常淡到約 20% 不透明度，滑到哪個哪個變實色，並往外側推開一小段（約容器寬的 3%），周圍細線跟著被拉開。
- 命中範圍用整個容器分區，而不是文字本身，滑鼠在空白處也有反應。
- 說明卡跟著游標，用彈簧（stiffness 約 300、damping 約 20、mass 約 0.5）產生輕微延遲；水平位置依游標在容器的左右比例，從游標右側平滑換到左側，避免出界。
- 只在桌機細指標啟用 hover 版；觸控與手機改成點按展開。
- 長頁底部固定一條 3 到 4 段的章節條，所在章節用實心反白標示，色塊在章節間滑動。
- 按鈕與邊框都跟版面共用 1px 細線、不加陰影、不加圓角。

### 可以換

- 選項數量、文字與排列。
- 卡片顏色與內容（保持和底色強烈對比）。
- 章節條的段數與名稱。
- 推開距離與動畫時間。

### 不能動

- 平常狀態要夠淡，啟用狀態才有「被點亮」的對比。
- 文字與細線要同步移動，只動文字會顯得線條斷裂。
- 跟隨卡片一定要有防出界的偏移邏輯。
- 觸控裝置不能依賴 hover。

## 可直接用的東西

### Five Reasons 關鍵 CSS（取自原頁，確認）

```css
.reasons{--reasons-ease:cubic-bezier(0.23, 1, 0.32, 1);container-type:inline-size;position:relative}
.reason{transition:translate 500ms var(--reasons-ease)}
.reason .word{
  font-family:var(--font-serif);font-weight:400;line-height:1;letter-spacing:-.03em;
  font-size:min(3rem,12.5vw);opacity:.2;transition:opacity 200ms ease-out;
}
.reason .num{font-family:var(--font-mono);font-weight:500;font-size:12px;text-transform:uppercase;letter-spacing:.05em;opacity:.2}
.reason.is-active{translate:calc(3cqi * var(--slide));}   /* --slide 為 1 或 -1 */
.reason.is-active .word,.reason.is-active .num{opacity:1}
.vline{position:absolute;inset-block:0;width:1px;background:#e4e7ec;transition:translate 500ms var(--reasons-ease)}

@media (min-width:768px) and (pointer:fine){
  .reason .word{font-size:8.62cqi}
}
/* 觸控／手機：點按展開 */
.accordion-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows 500ms cubic-bezier(0.23,1,0.32,1)}
.accordion-panel[data-open]{grid-template-rows:1fr}
.accordion-panel > *{overflow:hidden}
```

### 跟隨黑卡樣式與 spring 參數

```css
.follow-card{
  width:20.5625rem; /* 約 329px */
  display:flex;flex-direction:column;gap:6px;
  padding:12px;border-radius:.25rem;
  background:#101010;color:#fff;
  font-family:var(--font-mono);
  transition:opacity 150ms ease-out;
}
.follow-card .title{font-size:15px;line-height:1.3}
.follow-card .desc{font-size:12px;color:#717a88}
```

```js
// 彈簧參數
const spring = { stiffness: 300, damping: 20, mass: 0.5 };
// 卡片位置：a 為游標在容器中的水平比例，靠右時卡片換到游標左側
const a = Math.min(1, Math.max(0, pointerX / containerWidth));
const cardX = pointerX + 16 - a * (cardWidth + 32);
const cardY = pointerY + 16;
```

### 吸底章節條與細線雙格按鈕（依原頁 class 改寫）

```css
.chapter-nav{position:fixed;inset-inline:0;bottom:0;z-index:10;transition:translate .3s ease-out, visibility .3s ease-out}
.chapter-nav[data-hidden]{visibility:hidden;translate:0 100%}
.chapter-nav ul{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #e4e7ec;background:#fafafb;
  font:500 12px/1.3 "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.05em}
.chapter-nav a{position:relative;display:flex;height:36px;align-items:center;justify-content:center;gap:6px;color:#505967}
.chapter-nav a[aria-current="location"]{color:#fff}
.chapter-nav .active-bg{position:absolute;inset:0;background:#101010} /* 以 0.4s、cubic-bezier(.22,1,.36,1) 在章節間滑動 */

.cta{display:grid;grid-template-columns:1fr 1fr;width:100%;max-width:580px;border:1px solid #e4e7ec;background:#fff}
.cta a{display:flex;height:58px;align-items:center;justify-content:center;transition:background-color 150ms ease-out;
  font:500 12px/1.3 "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.05em}
.cta a + a{border-left:1px solid #e4e7ec}
.cta a:hover,.cta a:focus-visible{background:#fafafb}
@media (min-width:992px){.cta a{height:81px}}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：DOM ＋ CSS 轉場，加上彈簧跟隨：跟隨黑卡用 useSpring（stiffness 300、damping 20、mass 0.5），章節黑底用 layoutId 滑動（確認，取自原始碼筆記與頁面 HTML、CSS）。卡片沒有寫明這兩個 API 來自哪個套件。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。hover 變亮、橫移、細線內插、吸底導覽與雙格按鈕都能用 CSS 轉場與少量 JS 完成；手機改成點按手風琴（CSS Grid 0fr → 1fr）。
- **純 HTML + CSS + JS 低耗能遷移**：跟隨黑卡可用原生 pointermove 加 lerp 或簡易彈簧積分逼近；章節黑底滑動可用一個絕對定位的色塊，依目前章節改 left 與 width 並加 CSS transition。只在 (min-width:768px) and (pointer:fine) 啟用跟隨。

## 適合用在哪

建議：列出幾個關鍵特色或理由的區塊、長篇敘事頁的進度導覽、產品頁收尾的雙行動呼籲。

## 所屬模式卡

`pointer-proximity-attraction-ui`　游標感應與磁吸互動、`spring-physics-micro-interactions-ui`　彈簧物理微互動

## 相關詞

- `spring-physics`　彈簧物理
- `pointer-follow`　跟隨游標
- `hit-testing`　分區命中
- `pointer-fine-media-query`　細指標媒體查詢
- `css-grid-0fr-1fr`　CSS Grid 0fr 到 1fr 展開
- `sticky-navigation`　固定導覽
- `container-query-units`　容器查詢單位（cqi）
- `monospace-bracket-label`　等寬方括號標籤
- `hairline-grid`　極細線網格

## 縮圖

assets/2026-12-17-attio-architecture-ui.png（滑到 Scale：該詞轉實黑並往左推開，旁邊浮出黑底等寬字說明卡，底部章節條）
