# 零外掛系統字體 × 超緊大標 × 描邊水印編號排版

- **類別**：字體與排版
- **標籤**：系統字體、展示大標、中英混排、等寬標籤、空心描邊字、零字體下載、確認取自程式
- **來源網址**：https://www.oiloil.org
- **收藏日期**：2026-12-20

## 拆解內容

標註：確認，所有字體堆疊、級距、行高與字距取自 `9c1ceec4ce7ae3dd.css`。

全站**完全沒有載入任何 Web Font（零外部字體請求）**，直接靠系統無襯線與等寬字堆疊，卻做出極具品牌辨識度的編輯排版，關鍵在於「極端字級反差＋緊收大標字距＋等寬微標籤」：

- **無襯線主堆疊**：`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif`（在 macOS/iOS 呈現 SF Pro ＋ 蘋方，Windows 呈現 Segoe UI ＋ 思源／微軟正黑）。
- **等寬標籤堆疊**：`ui-monospace, SFMono-Regular, Menlo, Monaco, monospace`，專用於日期（`2026.10.14`）、英文副標（`ENGINEER / DESIGNER / OPEN-SOURCE`）、進度百分比（`10px`）、社群帳號與行內程式碼。
- **首屏展示大標（`.hero h1`）**：字級 `clamp(72px, 12vw, 140px)`（手機 `clamp(58px, 19.5vw, 82px)`）、字重 `700`、行高緊縮到 `0.94`、字距 `-0.045em`，三行進場依序錯開 `0.1s / 0.24s / 0.38s`；上標 `®` 縮到 `0.16em`、字重 `400`。
- **分頁與文章層級**：分頁大字（`.tab`）字重 `800`、字距 `-0.03em`，手機 `clamp(24px, 7.5vw, 32px)`；文章內頁主標 `clamp(30px, 5vw, 44px)`、字重 `800`、行高 `1.25`；正文 `16px`、行高 `2.0`、字距 `0.01em`，中文字閱讀極寬鬆不擁擠。
- **背景空心描邊大字（`.ghost` / `.wordmark` / `.pnum`）**：用 `color: transparent; -webkit-text-stroke: 1px #0000001a` 把章節編號（`01`）與背景字標放大到 `120–320px` 墊在角落，為白底頁面建立「不用圖片也有結構感」的第二層景深。
- **中英混排手法**：小節眉標採「中文 / 英文全大寫等寬」並列（如 `关于我 / ABOUT`、`文章 / ARTICLES`），利用字距拉開（`letter-spacing: 0.06em ~ 0.08em`）與低明度灰（`#999`）撐出編輯目錄感。

## 通用版

「零 Web Font 的高辨識系統字排版」公式：不買字體、不拖慢首屏，改靠三組強烈反差撐出設計感——① 大標題把 `line-height` 壓破 1.0（`0.92–0.98`）並收緊負字距（`-0.03 ~ -0.05em`），② 中文字正文反其道把 `line-height` 拉鬆到 `1.85–2.0`，③ 輔助資訊全部換成 `10–13px` 等寬字加寬字距（`+0.06 ~ 0.08em`），再疊一層低透明空心描邊大編號當背景層。

### 可以換

- 標題字體（如果想更有個性，可只把大標題換成一款英文展示字體，正文與等寬維持系統字）。
- 描邊大字的內容（章節編號 `01`、品牌縮寫、年份）。
- 正文字級（15–17px）。

### 不能動

- 展示大標（> 60px）必須收緊負字距與小於 1.0 的行高，否則系統字看起來會像預設簡報。
- 中文長文行高不可低於 `1.8`，且與大標的字級比例至少拉開 4 倍以上。
- 背景描邊字必須設 `pointer-events: none; user-select: none` 與極低透明度，避免干擾選字或閱讀。

## 可直接用的東西

### 零外掛系統字級與描邊大字 CSS

```css
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
}
.display-h1 {
  font-family: var(--font-sans);
  font-size: clamp(58px, 12vw, 140px);
  font-weight: 700; line-height: 0.94; letter-spacing: -0.045em;
}
.kicker-mono {
  font-family: var(--font-mono);
  font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #999;
}
.article-body { font-size: 16px; line-height: 2; letter-spacing: 0.01em; color: #333; }
.ghost-num {
  color: transparent; -webkit-text-stroke: 1px rgba(0,0,0,0.12);
  font-size: clamp(120px, 22vw, 220px); font-weight: 800; line-height: 1;
  user-select: none; pointer-events: none;
}
```

## 適合用在哪

追求秒開效能的個人網站、英文大字配中文長文的雙語部落格、技術產品文件頁與極簡作品集。

## 所屬模式卡

無（單一來源）

## 相關詞

- `outlined-stroke-text`　描邊空心大字
- `marker-highlight`　螢光筆底線劃記
- `reel-counter-flip`　滾輪數字翻轉進場
- `graph-paper-notebook-style`　方格筆記本極簡風

## 縮圖

assets/2026-12-20-oiloil-typography.png
