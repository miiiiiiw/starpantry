# 襯線標題＋無襯線正文＋等寬註記（模式卡）

- **類別**：字體與排版
- **標籤**：模式卡、襯線標題、無襯線正文、等寬註記、編輯感、細字重
- **來源網址**：跨素材歸納（Attio Architecture https://attio.com/architecture ＋ Impermanence https://tcosta.com/impermanence）
- **收藏日期**：2026-12-24

## 拆解內容

這張模式卡歸納自兩份不同來源、共 2 張素材卡的共同排版做法：三套字體各管一件事，襯線體負責標題，無襯線體負責內文，等寬體負責編號、標籤與註記；襯線標題一律用 400 細字重，靠字級與字距撐層級。

- **Attio Architecture（`2026-12-17-attio-architecture-typography`）**：襯線 Tiempos Text 400 寫大標、章節標與引言，字距 -0.01 到 -0.03em、行高約 1.1；無襯線 Inter 寫內文；等寬 JetBrains Mono 500 寫 12px 全大寫方括號標籤，例如 `[THE STORY]`、`[01]`。
- **Impermanence（`2026-12-24-impermanence-serif-sans-mono-typography`）**：襯線 Financier Text 400 寫 h1、h2、h3 與放大的引言（引言約為正文 2.44 倍）；無襯線 Calibre 寫正文（行高 1.55）；系統等寬字寫關卡標記「LEVEL n – 5」與圖表裡的程式碼註解式公式和數值。

## 通用版

準備三套字體：一套筆畫有粗細對比的襯線體、一套中性無襯線體、一套等寬體。襯線只用在標題與引言，字重固定 400，字距略收（約 -0.01 到 -0.03em），行高約 1.0–1.2。無襯線負責所有長篇閱讀文字，行高約 1.4–1.6。等寬體只用在小字：編號、分類、章節標記、技術註記與數值，通常全大寫或帶字距，存在感低。標題與正文的層級靠字級和字體差異，不靠加粗。

### 核心參數區間

| 參數 | Attio | Impermanence |
| --- | --- | --- |
| 襯線字重 | 400 | 400 |
| 標題字距 | -0.01～-0.03em | -0.008～-0.026em |
| 標題行高 | 約 1.1 | 1.04–1.2 |
| 正文行高 | 約 1.4 | 1.55 |
| 等寬註記 | 12px，大寫，字距 0.05em，方括號 | 約 14–15px，關卡標記大寫字距 0.04em |

### 可以換

- 三套字體的品牌（商業字體可換免費替代）。
- 明暗主題（Attio 淺底、Impermanence 黑底）。
- 等寬標籤的樣式（方括號、大寫、字距）。
- 字級比例。

### 不能動

- 三套字體的分工不能混用：編號與註記不用襯線，標題不用等寬。
- 襯線標題不加粗。
- 等寬註記保持小字、低存在感，只當索引或技術說明。

## 可直接用的東西

### 三字體分工 CSS 骨架

```css
:root {
  --serif: "Newsreader", "Noto Serif TC", Georgia, serif;   /* 免費替代，建議 */
  --sans: "Inter", "Noto Sans TC", system-ui, sans-serif;    /* 免費替代，建議 */
  --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
h1, h2, h3, .pull { font-family: var(--serif); font-weight: 400; line-height: 1.1; letter-spacing: -.02em; }
body, p { font-family: var(--sans); font-weight: 400; line-height: 1.55; }
.label, .level-mark, .mono { font-family: var(--mono); font-size: 12px; text-transform: uppercase; letter-spacing: .05em; }
```

## 適合用在哪

長篇產品故事頁、品牌宣言、案例研究、互動長文、需要雜誌編輯感的英文大字頁面。

## 所屬模式卡

本卡即為模式卡（來源卡共 2 張：`2026-12-17-attio-architecture-typography`、`2026-12-24-impermanence-serif-sans-mono-typography`）。

## 相關詞

- `monospace-bracket-label`　等寬方括號標籤
- `editorial-tech-blueprint`　編輯感科技風
- `editorial-serif-sans-mono`　襯線標題＋無襯線正文＋等寬註記
- `container-query-units`　容器查詢單位

## 縮圖

assets/pattern-editorial-serif-sans-mono.png（左右並排：Attio 等寬眉標與襯線大標 ＋ Impermanence 首屏襯線大標）
