# 方格筆記本微質感組合（格子紙、螢光筆、聚光燈、自訂游標、首屏載入器）

- **類別**：質感與手法
- **標籤**：方格紙、螢光筆動畫、游標聚光燈、自訂游標、空心數字、首屏載入器、確認取自程式
- **來源網址**：https://www.oiloil.org
- **收藏日期**：2026-12-20

## 拆解內容

標註：確認，所有 CSS 規則與數值取自 `9c1ceec4ce7ae3dd.css` 與 `page-1e57750e8a3d8bbd.js`。

這個網站沒有任何厚重貼圖或 WebGL，但整頁逛起來非常細緻，靠的是 7 個體積超小、風格完全統一的 CSS 微質感細節：

1. **32px 固定方格紙背景（`.bg-grid`）**：用兩條 1px `#00000008`（約 3% 黑）的 `linear-gradient` 拼出 `32px × 32px` 細格，固定鋪底不隨捲動跳格。
2. **雙暖黃漂浮柔霧光暈（`.field`）**：固定背景層 `opacity: 0.16`，放兩個大面積黃色柔霧光斑慢速漂浮（`float1` / `float2`），桌機還會隨捲動速度微幅慣性位移（最大 `±28px`）。
3. **螢光筆左到右劃開（`.tab:after` / `.social .s-name`）**：分頁底線用 `scaleX(0 → 1)`（`transform-origin: 0`、`0.8s cubic-bezier(.19,1,.22,1)`）；社交連結標題用 `background-image: linear-gradient(var(--hl), var(--hl))` 把 `background-size` 從 `0 42%` 展開到 `100% 42%`（位置 `0 68%`），像真的拿螢光筆劃過去。
4. **描邊空心編號（`.scard:after` / `.pnum` / `.experience-no`）**：透過 `counter-increment` 自動編號 `01, 02...`，套用 `color: transparent; -webkit-text-stroke: 1px #00000024` 放在卡片左下角。
5. **游標聚光燈懸停（`.card-spotlight`）**：卡片內層疊 `radial-gradient(circle 170px at var(--spot-x) var(--spot-y), #ffe28a3d, #ffe28a14 42%, transparent 74%)`，僅在 `(hover: hover) and (pointer: fine)` 顯示。
6. **三態自訂游標（`.cursor-fx`）**：預設為帶白描邊的黑箭頭 SVG；移到連結時箭頭縮小消失、變成 `24×24px` 奶油黃半透明圓圈（`#ffe28a8c` ＋ `1.5px` 黑框）；移到文字時變成 `2×20px` 細黑豎線，過渡時間統一 `0.2s`。
7. **首屏手繪標誌載入器（`.site-loader`）**：鋪同款 32px 格子紙，中央 88px 手繪頭像加黃色偏移投影（`drop-shadow(5px 6px #ffe28ab8)`）左右輕晃 `-2deg`，下方 `76×3px` 黃色進度條；完成後整片往上拉起 `translateY(-100%)`（`0.62s`）退場，進場文字與插畫則用 `clip-path: inset(0)` 接力揭露。

## 通用版

「極簡純 CSS 紙本微質感套件」：不需要圖片材質檔，就能用「細方格背景（2–4% 不透明）＋ 同色系微光暈（< 20%）＋ 螢光筆線性展開 ＋ 單色徑向聚光燈 ＋ 低透明空心序號」五件套，幫白底網站做出可觸摸的文具與編輯感。所有動效統一共用一條快出慢收曲線（`cubic-bezier(.19, 1, .22, 1)`），手感才會一致。

### 可以換

- 格子間距（24–48px）與線色（淺灰、淡藍工程格、淡暖棕）。
- 強調色（同時驅動光暈、螢光筆、聚光燈與游標 hover 圓圈）。
- 是否啟用自訂游標（資訊密度高的工具頁建議保留系統游標）。

### 不能動

- 格子線與空心編號的透明度必須極低，確保不與文字搶焦點。
- 全站微動效共用同一條緩動曲線（例如 `--ease: cubic-bezier(.19, 1, .22, 1)`），避免不同元件節奏打架。
- 聚光燈、自訂游標與光暈慣性在觸控裝置或 `prefers-reduced-motion` 必須關閉。

## 可直接用的東西

### 32px 方格紙 ＋ 螢光筆展開 ＋ 游標聚光燈（CSS）

```css
:root { --hl: #ffe28a; --ease: cubic-bezier(.19, 1, .22, 1); }

/* 32px 方格紙背景 */
.bg-grid {
  position: fixed; inset: 0; pointer-events: none; z-index: 0;
  background-image:
    linear-gradient(rgba(0,0,0,.03) 1px, transparent 0),
    linear-gradient(90deg, rgba(0,0,0,.03) 1px, transparent 0);
  background-size: 32px 32px;
}

/* 螢光筆懸停劃記 */
.hl-link {
  background-image: linear-gradient(var(--hl), var(--hl));
  background-repeat: no-repeat; background-position: 0 68%;
  background-size: 0 42%; transition: background-size .6s var(--ease);
}
.hl-link:hover { background-size: 100% 42%; }

/* 卡片游標聚光燈 */
.card-spotlight {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0;
  background: radial-gradient(circle 170px at var(--spot-x, 50%) var(--spot-y, 50%),
    rgba(255,226,138,.24), rgba(255,226,138,.08) 42%, transparent 74%);
  transition: opacity .45s var(--ease);
}
@media (hover: hover) and (pointer: fine) {
  .card:hover .card-spotlight { opacity: 1; }
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：純 CSS 微質感（方格背景、螢光筆、聚光燈、空心序號等）加上 SVG 自訂游標與少量 JS，沒有貼圖或 WebGL（確認，取自 CSS 與 JS）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。卡片註明不需要圖片材質檔。
- **純 HTML + CSS + JS 低耗能遷移**：全部可用 CSS 漸層、pseudo 元素與 CSS 變數完成；自訂游標用 JS 更新位置，觸控裝置隱藏。

## 適合用在哪

個人作品集、設計師工作室首頁、專欄文章站、工具產品著陸頁，想要在極簡白底上增加「逛起來很舒服」的互動細節。

## 所屬模式卡

無（單一來源）

## 相關詞

- `pointer-fine-media-query`　細指標媒體查詢
- `css-clip-path-mask`　CSS 遮罩與裁切
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `grid-paper-background`　方格紙背景
- `marker-highlight`　螢光筆底線劃記
- `outlined-stroke-text`　描邊空心大字
- `custom-cursor`　自訂游標
- `spotlight-hover`　游標聚光燈懸停
- `reel-counter-flip`　滾輪數字翻轉進場
- `web-animations-api`　網頁動畫 API
- `graph-paper-notebook-style`　方格筆記本極簡風

## 縮圖

assets/2026-12-20-oiloil-texture-details.png
