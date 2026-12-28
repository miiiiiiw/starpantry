# 襯線標題 × 無襯線正文 × 等寬圖註：深色長文的三字體分工

- **類別**：字體與排版
- **標籤**：襯線標題、無襯線正文、等寬圖註、引言大字、編輯排版、確認取自程式
- **來源網址**：https://tcosta.com/impermanence
- **收藏日期**：2026-12-24

## 拆解內容

標註：字體名稱、字級、行高、字距皆為**確認**（取自 `page.html` 的 `@font-face` 與 `Figure.EnEE8yYm.css`、`impermanence.CwTj12Ao.css`）。

### 三套字體（確認）

- 標題與引言：**Financier Text** 400／500（`--heading-font: "Financier Text"`，`src: /fonts/financier-text-regular.woff2`、`financier-text-medium.woff2`），備援 `--serif-fallback` 以 Times New Roman 等襯線字做尺寸校正。
- 正文：**Calibre** 400／600（`--body-font: "Calibre"`，`src: /fonts/calibre-web-regular.woff2`、`calibre-web-semibold.woff2`）。
- 等寬：系統等寬 `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace`（`--mono`），用在關卡標記與圖表註解。
- Financier Text 與 Calibre 都是商業字體，這裡只記錄名稱，不下載字體檔。

### 字級層級（確認）

`.article` 根字級為 `1.25rem`（20px），`≤1100px` 改 `1.125rem`，`≤560px` 改 `1.1875rem`；以下 em 都以根字級換算。

| 角色 | 字體 | 設定 | 約略 px（根字級 20px） |
| --- | --- | --- | --- |
| 首屏 h1 | Financier Text 400 | `clamp(42px, 15.35vw - 33.8px, 135px)`，行高 1.04，字距 `-.026em`，單行不換行 | 42–135 |
| h2 | Financier Text 400 | `1.611em/1.2`，字距 `-.008em`；接在關卡標記後放大到 `2em` | 約 32（40） |
| h3 | Financier Text 400 | `1.333em/1.2` | 約 27 |
| 引言 `.pull` | Financier Text 400 | `min(2.444em, 8.5vw)/1.16`，字距 `-.014em`，放在比正文寬的欄 | 約 49 |
| 導言 `.dek` | Calibre 400 | `1.167em/1.4`，顏色 `--soft`，`text-wrap: balance` | 約 23 |
| 正文 `p` | Calibre 400 | `1em/1.55`（`≤560px` 改 1.5），`text-wrap: pretty`，段距 `1.25em` | 20 |
| 圖說 figcaption | Calibre 400 | `.778em/1.4`，顏色 `--dim`，置中 | 約 16 |
| 關卡標記 | 等寬 400 | `.72em/1`，大寫，字距 `.04em`，例如「LEVEL 1 – 5」 | 約 14 |

### 圖表內文字（確認，SVG 座標單位）

- 等寬註解 `.mono`：`400 15px`，`#b9b7b5`，例如 `engine.ts · the ball leaves the paddle`、`offset = (ball.x − paddle.x) / half`。
- 標籤 `.lab`：`400 16px`，`--label`；數值 `.val`：`600 16px` 白色，`font-variant-numeric: tabular-nums`。
- 大數字 `.big`：`600 36px`，字距 `-.02em`，`tabular-nums`。
- SVG 內一般文字：`500 34px` 無襯線，字距 `-.01em`。

### 其他細節

- 標題一律 400，不加粗，靠字級與襯線／無襯線對比分層級。
- 正文中的 `strong` 用 Calibre 600 並改成 `#fff`。
- 原頁是全英文，沒有中英混排的做法可記錄。

## 通用版

三套字體各管一件事：襯線體負責標題與放大的引言，無襯線體負責長篇閱讀，等寬體負責技術註記、編號與數值。標題字重固定 400，層級靠字級拉開；引言明顯大於正文，作為段落之間的停頓點。圖表裡的數值用等寬數字，變動時不跳動。

### 核心參數區間

| 參數 | 原作數值 | 建議調整區間 |
| --- | --- | --- |
| h1 : 引言 : h2 : h3 : 正文 | 約 6.75 : 2.44 : 1.61 : 1.33 : 1（桌機） | 引言約正文 2–2.6 倍，h2 約 1.5–1.8 倍 |
| 正文行高 | 1.55（手機 1.5） | 1.45–1.65 |
| 標題行高 | 1.04–1.2 | 1.0–1.25 |
| 標題字距 | `-.026em`～`-.008em` | `-0.03em`～`0` |
| 標題字重 | 400 | 400（最多 500） |

### 可以換

- 字體品牌（免費替代可用 Newsreader、Source Serif 4 配 Inter 或 Noto Sans，屬建議，原作未使用）。
- 根字級與比例。
- 等寬標籤是否大寫、是否加字距。

### 不能動

- 三套字體的分工：註記與數值用等寬，標題用襯線，正文用無襯線。
- 標題維持細字重，不加粗。
- 引言要明顯大於正文，並用襯線，才有停頓感。

## 可直接用的東西

### 字體與層級 CSS（依原作 CSS 整理）

```css
:root {
  --serif: "Financier Text", "Times New Roman", Times, serif;
  --font-stack: "Calibre", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
}
.article { font-size: 1.25rem; }
.hero h1 { font: 400 clamp(42px, 15.35vw - 33.8px, 135px) / 1.04 var(--serif); letter-spacing: -.026em; }
.body > h2 { font: 400 1.611em / 1.2 var(--serif); letter-spacing: -.008em; }
.body > h3 { font: 400 1.333em / 1.2 var(--serif); }
.body > .pull { font: 400 min(2.444em, 8.5vw) / 1.16 var(--serif); letter-spacing: -.014em; }
.body > p { font: 400 1em / 1.55 var(--font-stack); text-wrap: pretty; margin-bottom: 1.25em; }
.level-mark { font: 400 .72em / 1 var(--mono); letter-spacing: .04em; text-transform: uppercase; }
.art .mono { font: 400 15px / 1 var(--mono); }
.art .val { font: 600 16px / 1 var(--font-stack); font-variant-numeric: tabular-nums; }
```

## 適合用在哪

英文長文、案例研究、品牌故事頁、附圖表解說的產品文章；中文專案可保留「襯線標題＋無襯線正文＋等寬註記」的分工，中文襯線改用思源宋體（建議）。

## 所屬模式卡

- `editorial-serif-sans-mono-typography`　襯線標題＋無襯線正文＋等寬註記

## 相關詞

- `monospace-bracket-label`　等寬方括號標籤
- `editorial-serif-sans-mono`　襯線標題＋無襯線正文＋等寬註記
- `tabular-nums`　等寬數字
- `code-comment-annotation`　程式碼註解式圖註

## 縮圖

assets/2026-12-24-impermanence-serif-sans-mono-typography.png（首屏：襯線大標、無襯線導言與日期小字）
