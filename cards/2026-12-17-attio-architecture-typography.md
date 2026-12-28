# 編輯感襯線 × 等寬方括號

- **類別**：字體與排版
- **標籤**：襯線大標、等寬標籤、編輯感、三字體系統、cqi、黑白灰
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

整頁用三套字體分工：襯線體只負責大標，無襯線體負責內文，等寬體負責眉標、編號與狀態。以下數值取自頁面 CSS 與 HTML（確認）。

### 三套字體

- 襯線：`--font-tiempos-text: "tiemposText", "tiemposText Fallback", Georgia, serif`，`.font-serif` 指向它。Tiempos Text 是商業字體，這裡只記錄名稱，不下載字體檔。
- 無襯線：`--font-inter: "inter", "inter Fallback"`（`.font-sans`），另有 `--font-inter-display`。
- 等寬：`--font-jetbrains-mono: "JetBrains Mono", "JetBrains Mono Fallback"`（`--font-mono`）。

### 層級

| 角色 | 字體 | 字級與設定 |
| --- | --- | --- |
| Hero 大標 | Tiempos Text 400 | 992px 以上 4rem、字距 -0.03em、行高 1.1；768px 以上 3.5rem；更小為 min(2.75rem, 8.69565vw - .347826rem) |
| 章節大標（h2） | Tiempos Text 400 | 手機 1.75rem、lg 以上 3.625rem，行高 1.1，字距 -0.01em（lg -0.02em） |
| 段落小標（h3） | Tiempos Text 400 | 手機 1.5rem、lg 以上 3rem，行高 1.1，字距 -0.01em（lg -0.02em） |
| 引言句 | Tiempos Text 400 | 手機 1.25rem、lg 以上 2.375rem，行高 1.2 |
| 黑底段大字 | Tiempos Text 400 | 手機 2.25rem、lg 以上 min(5rem, 6.6vw)，行高 1，字距 -0.03em |
| Five Reasons 大字 | Tiempos Text 400 | 桌機細指標 8.62cqi，其他 min(3rem, 12.5vw)，行高 1，字距 -0.03em，平常 opacity 0.2 |
| 強調段落 | Inter 600 | 手機 1.5rem、lg 以上 1.75rem，行高 1.2（lg 1.15），字距 -0.02em |
| 內文 | Inter 400 | 手機 0.875rem、lg 以上 1rem，行高 1.4 |
| 眉標／編號／按鈕 | JetBrains Mono 500 | 12px（text-xs）、全大寫、行高 1.3、字距 0.05em，例如 `[THE STORY]`、`[01]` |

- 襯線一律只用 400，不加粗；大字靠字級和緊字距撐氣勢。
- Five Reasons 的大字用容器寬度單位 `cqi`，外層是 `@container`，字會跟著容器寬度等比縮放；旁邊的 `[01]` 編號是 `max(0.75rem, 0.862cqi)`。
- 原頁是全英文，沒有中英混排的做法可記錄。

## 通用版

規則：

- 三套字體各管一件事：細緻襯線體寫大標、中性無襯線寫內文、等寬體寫分類與編號。
- 襯線大標鎖死 Regular（400），字距收緊到約 -0.02 到 -0.03em，行高約 1.1。
- 索引、章節名、編號、狀態一律用等寬體 11–12px、全大寫、加方括號。
- 內文維持 14–16px、行高約 1.4，和標題拉開明顯層級。
- 需要滿版的大字時，用 cqi 讓字跟著容器縮放。

### 可以換

- 字體本身：免費替代可考慮 Newsreader、Instrument Serif（建議，未在原頁使用）；等寬可用 JetBrains Mono 或其他等寬字。
- 中英混排：中文大標可配思源宋體的細或標準字重（建議），等寬標籤維持英文大寫。
- 字級比例與 cqi 數值。
- 括號樣式（方括號可換成其他成對符號，但要維持「標籤感」）。

### 不能動

- 襯線大標不加粗。一加粗就失去編輯感，變成一般標題。
- 三套字體的分工不能混用：編號不要改用襯線，大標不要改用等寬。
- 等寬標籤要小、全大寫、低存在感，只當索引。

## 可直接用的東西

### 字體變數與階層（依原頁 CSS 整理）

```css
:root{
  --font-serif:"tiemposText","tiemposText Fallback",Georgia,serif;
  --font-sans:"inter","inter Fallback",system-ui,sans-serif;
  --font-mono:"JetBrains Mono","JetBrains Mono Fallback",monospace;
}
.hero-title{font-family:var(--font-serif);font-weight:400;font-size:4rem;letter-spacing:-.03em;line-height:1.1}
.section-title{font-family:var(--font-serif);font-weight:400;font-size:3.625rem;letter-spacing:-.02em;line-height:1.1}
.body{font-family:var(--font-sans);font-weight:400;font-size:1rem;line-height:1.4}
.eyebrow{font-family:var(--font-mono);font-weight:500;font-size:12px;text-transform:uppercase;line-height:1.3;letter-spacing:.05em}
.reasons{container-type:inline-size}
.reasons .word{font-family:var(--font-serif);font-weight:400;font-size:8.62cqi;line-height:1;letter-spacing:-.03em;opacity:.2}
```

### 免費替代字體（建議）

```css
/* Tiempos Text 是商業字體；沒有授權時可先用以下替代測試 */
--font-serif:"Newsreader","Instrument Serif","Noto Serif TC",Georgia,serif;
```

## 適合用在哪

建議：長篇產品故事頁、品牌宣言頁、年度報告式的網頁、需要雜誌感的英文大字封面；中文專案可套用「襯線大標＋等寬索引」的分工。

## 所屬模式卡

- `editorial-serif-sans-mono-typography`　襯線標題＋無襯線正文＋等寬註記

## 相關詞

- `container-query-units`　容器查詢單位（cqi）
- `monospace-bracket-label`　等寬方括號標籤
- `editorial-tech-blueprint`　編輯感科技風／技術藍圖風（推測）
- `editorial-serif-sans-mono`　襯線標題＋無襯線正文＋等寬註記

## 縮圖

assets/2026-12-17-attio-architecture-typography.png（Story 章節封面：柔霧底上的 `[THE STORY]` 等寬眉標與襯線大標）
