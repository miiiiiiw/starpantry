# CSS 漂移柔霧漸層 × 點線工程圖解

- **類別**：質感與手法
- **標籤**：CSS漸層、柔霧背景、SVG圖解、等距視角、點陣網格、細虛線
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

章節封面的背景不用圖片也不用 WebGL，只用多層 CSS 徑向漸層慢慢漂移；說明用的圖解則一律降成單色的細線、虛線與小方點。以下取自頁面 CSS 與 HTML（確認）；圖解的畫法名稱部分為看圖判斷（推測）。

### 柔霧漸層

- 容器 `.architecture-gradient`：絕對定位鋪滿，`overflow:hidden`，底色直接寫在行內樣式（Story `#e0d9cc`、Architecture `#e4ebe4`）。
- 每個色塊是一個絕對定位的方框（用百分比指定 left、top、width、height），裡面一層 `radial-gradient(closest-side, ...)`，從中心 100% 不透明，經 20% 處 92%、40% 處 71%、60% 處 41%、80% 處 13%，到邊緣 0%，用 `color-mix(in srgb, 色碼 N%, transparent)` 做淡出。
- Story 封面 8 個色塊，第三組漸層 9 個；部分色塊帶固定旋轉（-8deg、20deg、-10deg、15deg 等）。
- 漂移：`animation: 24s ease-in-out infinite both architecture-gradient-drift`，各色塊行內覆寫成 16s、21s、26s，延遲依序錯開 0、-3.7、-7.4…秒。
- 關鍵影格在 25%、50%、75% 分別往 `(--drift-x, --drift-y/2)`、`(--drift-x*0.4, --drift-y)`、`(-0.6*--drift-x, 0.4*--drift-y)` 移動，並在 25%、75% 放大到 `--drift-scale`（1.06、1.09 或 1.12）。
- 暫停：容器帶 `data-paused` 時停止；`prefers-reduced-motion: reduce` 時也停止。

### 點線工程圖解

- 白底圖解用 SVG：細虛線同心圓或弧線、十字準星虛線、置中的小圓點節點，旁邊配等寬小標籤（例如 `[SQL]`）。
- 黑底核心段用等距視角的分層平板，每層由細點陣或細線條構成，看起來像系統分層架構圖（等距視角為看圖判斷，推測）。
- 收尾處是往地平線收斂的透視點線網格，上面有小方塊節點。
- 頁面的 canvas 都用 `getContext("2d")`，打包程式裡沒有 WebGL 或 three.js 的呼叫。

## 通用版

規則：

- 想替乾淨的文字頁加空氣感，用 6 到 9 個低飽和的 CSS 徑向漸層色塊，各自以 16 到 26 秒的不同週期慢漂，延遲錯開。
- 色塊邊緣用多段透明度淡出（100% → 92% → 71% → 41% → 13% → 0%），才會像霧而不是圓。
- 漂移幅度小（原作約 10% 到 18%），縮放只到 1.06 到 1.12。
- 技術說明圖一律降維成「單色細線／虛線＋小方點節點＋等寬標籤」，不放寫實 UI 截圖。
- 要附停止機制：離開畫面暫停、偏好減少動態時靜止。

### 可以換

- 色塊的顏色、數量、位置與大小。
- 漂移週期與幅度（維持「慢」即可）。
- 圖解的節點形狀與內容。

### 不能動

- 漸層必須低飽和、柔邊，否則會搶走文字。
- 圖解維持零陰影、極細線、單色。
- 各色塊週期不能一致，否則看起來像整體在晃。

## 可直接用的東西

### CSS 漂移漸層（取自原頁 CSS 與 Story 封面的行內樣式，確認）

```css
.architecture-gradient{position:absolute;inset:0;overflow:hidden;background:#e0d9cc}
.blob-wrap{position:absolute}
.architecture-gradient-blob{
  width:100%;height:100%;
  animation:24s ease-in-out infinite both architecture-gradient-drift;
}
@keyframes architecture-gradient-drift{
  0%,to{translate:0;scale:1}
  25%{translate:var(--drift-x) calc(var(--drift-y) * .5);scale:var(--drift-scale)}
  50%{translate:calc(var(--drift-x) * .4) var(--drift-y);scale:1}
  75%{translate:calc(var(--drift-x) * -.6) calc(var(--drift-y) * .4);scale:var(--drift-scale)}
}
.architecture-gradient[data-paused] .architecture-gradient-blob{animation:none}
@media (prefers-reduced-motion:reduce){.architecture-gradient-blob{animation:none}}
```

```html
<div class="architecture-gradient" aria-hidden="true">
  <div class="blob-wrap" style="height:42%;left:-19%;top:-16%;width:68%">
    <div class="architecture-gradient-blob" style="--drift-scale:1.06;--drift-x:-9.8%;--drift-y:8.4%;animation-duration:16s;background:radial-gradient(closest-side,#e8e1d4 0%,color-mix(in srgb,#e8e1d4 92%,transparent) 20%,color-mix(in srgb,#e8e1d4 71%,transparent) 40%,color-mix(in srgb,#e8e1d4 41%,transparent) 60%,color-mix(in srgb,#e8e1d4 13%,transparent) 80%,transparent 100%)"></div>
  </div>
  <div class="blob-wrap" style="height:60%;left:44.5%;top:30%;width:51%">
    <div class="architecture-gradient-blob" style="--drift-scale:1.09;--drift-x:12.6%;--drift-y:-11.2%;animation-delay:-3.7s;animation-duration:21s;background:radial-gradient(closest-side,#e6dccb 0%,color-mix(in srgb,#e6dccb 92%,transparent) 20%,color-mix(in srgb,#e6dccb 71%,transparent) 40%,color-mix(in srgb,#e6dccb 41%,transparent) 60%,color-mix(in srgb,#e6dccb 13%,transparent) 80%,transparent 100%)"></div>
  </div>
  <div class="blob-wrap" style="height:68%;left:-26%;top:2%;width:68%">
    <div class="architecture-gradient-blob" style="--drift-scale:1.06;--drift-x:18.2%;--drift-y:-8.4%;animation-delay:-11.1s;animation-duration:16s;rotate:-8deg;background:radial-gradient(closest-side,#aaa8ac 0%,color-mix(in srgb,#aaa8ac 92%,transparent) 20%,color-mix(in srgb,#aaa8ac 71%,transparent) 40%,color-mix(in srgb,#aaa8ac 41%,transparent) 60%,color-mix(in srgb,#aaa8ac 13%,transparent) 80%,transparent 100%)"></div>
  </div>
  <!-- 其餘色塊：#d7d7d0（26s）、#e7c09f（21s）、#e2c6b9（26s）、#b9a582（16s，rotate 20deg）、#e2c19f（21s） -->
</div>
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：多層 CSS 徑向漸層色塊 ＋ CSS keyframes 漂移；點線圖解用 SVG（細虛線、小圓點、等寬標籤）。頁面 canvas 都是 Canvas 2D，打包程式沒有 WebGL 或 three.js（確認，取自頁面 CSS 與 HTML；圖解畫法名稱部分推測）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不用圖片也不用 WebGL，只要 CSS 與內嵌 SVG。
- **純 HTML + CSS + JS 低耗能遷移**：純 CSS 就能完成：每個色塊一個絕對定位方框加 radial-gradient，用 CSS 變數錯開週期與延遲；以 data-paused 與 prefers-reduced-motion 停止動畫。

## 適合用在哪

建議：章節封面或段落轉場的背景、技術產品的架構說明圖、簡報的章節頁、極簡網站的收尾區塊。

## 所屬模式卡

目前沒有。

## 相關詞

- `css-radial-gradient-drift`　CSS 徑向漸層漂移
- `mesh-gradient`　網格漸層／柔霧漸層
- `isometric-projection`　等距視角（推測）
- `dot-matrix-ascii-art`　點陣／字元圖
- `perspective-wireframe-grid`　透視線框網格
- `hairline-grid`　極細線網格

## 縮圖

assets/2026-12-17-attio-architecture-texture.png（黑底核心段：等距視角的點陣分層平板，左側襯線大字）
