# 紙感淺灰＋深墨＋單一螢光黃綠：用 difference 讓介面文字在照片上自動反差

- **類別**：配色
- **標籤**：紙感淺灰、深墨、單一螢光強調色、difference 反差、雙主題、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：色碼與 CSS 規則為**確認**，取自頁面根元素 `.v3` 的行內 CSS 變數與 `photos-CnMw6uOI.css`；點陣背景取自場景著色器註解。

攝影作品集頁，照片以外的底色是一片帶點陣的淺灰，介面文字用深墨色，只有少數小地方出現螢光黃綠。

### 色票（確認，取自程式）

- `#e9ebed`　底色／紙色（`--v3-ground`、`--v3-paper`），body 計算樣式同為 rgb(233, 235, 237)
- `#141619`　墨色／夜間底（`--v3-ink`、`--v3-night`）
- `#000000`　純黑（`--v3-void`），選取文字的字色
- `#ccff00`　螢光黃綠強調色（`--v3-neon`）：選取文字底色、格狀總覽 hover 的編號、像素軌跡
- `#828485`　次要文字（計算樣式 color(srgb 0.5117 0.5161 0.5205)）

### 反差策略（確認）

- `.v3-ui > :is(:not(.v3-caption), .v3-notes)` 設 `mix-blend-mode: difference`：頂欄、計數等介面文字疊在照片上也會自動反相，亮處變暗、暗處變亮。
- 圖說（caption）不套 difference，維持固定墨色，確保閱讀穩定。
- 深色模式 `.v3[data-dark]` 把底色換成 `--v3-night`（`#141619`），次要文字改用 `color-mix(in srgb, var(--v3-paper) 68%, var(--v3-void))`。
- `::selection` 底色 `var(--v3-neon)`、字色 `var(--v3-void)`。

### 背景點陣（確認，著色器註解）

- 「a very fine dot grid, barely there: one soft dot every 6 px, in the page's opposite tone at 3%」：每 6px 一個柔點，用頁面反色、3% 透明度，讓淺灰底有紙面顆粒感。

## 通用版

用中性淺灰當底、近黑當墨色，只留一個高彩度顏色當強調色，而且只出現在選取、hover 編號、軌跡這類小面積。疊在影像上的介面文字交給 `mix-blend-mode: difference` 自動反差，不另外加遮罩或陰影；需要固定顏色、長時間閱讀的文字（圖說）不套 difference。底色可加極淡的點陣或顆粒，增加紙感。

### 可以換

- 底色的冷暖（淺灰、米白、淡藍灰）。
- 強調色的色相（螢光黃綠可換螢光橘、桃紅），但維持一色。
- 點陣間距（4–8px）與透明度（2–5%）。
- 明暗主題。

### 不能動

- 強調色只留一色，面積很小。
- difference 只套在介面層，不套在需要固定顏色的圖說上。
- 底色保持低彩度，讓照片本身成為唯一的色彩來源。

## 可直接用的東西

```css
:root {
  --ground: #e9ebed;
  --ink: #141619;
  --void: #000000;
  --neon: #ccff00;
  --night: #141619;
  --ink-dim: #828485;
}
body { background: var(--ground); color: var(--ink); }
.ui > :not(.caption) { mix-blend-mode: difference; }
::selection { background: var(--neon); color: var(--void); }
[data-dark] { background: var(--night); color: var(--ground); }
```

## 適合用在哪

攝影作品集、影像為主的品牌頁、需要在照片上疊操作文字的介面、藝廊或展覽網站。

## 所屬模式卡

無

## 相關詞

- `mix-blend-difference`　差值混色
- `dot-matrix-ascii-art`　點陣／字元圖
- `paper-like-interface`　紙感介面
- `photography-portfolio`　攝影作品集網站

## 縮圖

assets/2026-12-25-val-dorcia-paper-ink-lime-color.png（桌機單張定格：淺灰點陣底、置中照片與四角介面文字）
