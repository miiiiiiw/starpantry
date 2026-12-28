# 動態字距、套色錯位與字體轉盤組

- **類別**：字體與排版
- **標籤**：字距尺規、套色錯位、字體轉盤、編輯排版、印刷感
- **來源網址**：https://x.com/tony010902/status/2133825744476545280
- **收藏日期**：2026-12-18

## 拆解內容

這組收錄影片中 4 張把「排版參數與印刷檢視感」直接當成視覺主角的字體卡片（無原始碼，字體與實作方式皆標推測）：

- **#19 字距尺規排版卡 TRACKING 21.3 PX（00:55–00:56）**：高飽和螢光黃綠底（`#d9ff26` 取樣），上方放超大被裁切的粗黑斜體無襯線字（推測 grotesque／neo-grotesque 類字體），下方直接畫一條水平刻度尺規與等寬小標 `TRACKING 21.3 PX`，字距拉開時刻度與數值即時連動跳動。
- **#20 印刷套色錯位卡 PRE...（00:56–00:57）**：細紙紋米灰底上，以青色與珊瑚紅兩層超大無襯線字疊印（`mix-blend-mode: multiply` 推測，交疊處自然混出深墨色）；左下角刻意保留印刷十字對位標與兩格色票，青／紅兩層微幅隨機錯位抖動，模擬孔版印刷（Risograph）或活版套色誤差。
- **#21 圓形字母字體轉盤 19/24 → 20/24（00:57–00:59）**：深梅紫底配柔粉紅襯線大字母（`S→T`，推測高對比古典襯線體如 Didone／Editorial Serif）；外圈包著一圈帶精密長短刻度的 A–Z 圓盤逆時針旋轉切換，左下角等寬頁碼 `19 / 24` 同步遞增，像機械儀器般展示字型標本。
- **#24 編輯感字級比例卡 SCALE（01:01–01:02）**：極簡白底圓角卡，上下兩段深墨色襯線正文（推測 Georgia／Newsreader 一類書報襯線體），中段插入一行極小大寫等寬灰標 `SCALE`，單靠字級大小、行距呼吸感與段落留白示範編輯排版節奏。

### 取樣主色（由影片畫面取樣）

- `#d9ff26`　字距尺規卡螢光黃綠底（取樣）
- `#351c2e`　字體轉盤深梅紫底（取樣）
- `#f7b2b7`　字體轉盤柔粉紅襯線字（取樣）
- `#38a3c7`　印刷套色青色層（取樣）
- `#ef4444`　印刷套色珊瑚紅層（取樣）

## 通用版

把平常藏在設計軟體屬性欄裡的排版技術標記（字距數值、水平尺規、印刷十字對位標、色票、圓周刻度、分頁計數）大方留在畫面上，搭配超大裁切字母或高反差色盤，讓「檢視字體結構的過程」本身成為極具設計感的視覺作品。

### 可以換

- 展示字體（粗黑無襯線、古典高對比襯線、中文黑體／宋體大字）。
- 技術標記類型（字距 TRACKING、行高 LEADING、字重 WEIGHT、字級 SCALE、套色 CMYK 標記）。
- 配色方向（螢光工具風、孔版紙紋風、深梅紫復古標本風、黑白書報風）。

### 不能動

- 畫面必須同時存在「超大主角字（可故意裁切出框）」與「極小等寬技術標記（10–12px）」，兩者尺寸落差至少 6 倍以上。
- 雙色套色錯位必須使用正片疊底（`multiply`）讓交疊處變深，不能單純調低透明度。
- 數值或刻度變化時，等寬數字需開啟 `font-variant-numeric: tabular-nums` 避免左右抖動。

## 可直接用的東西

### 雙色印刷套色錯位 CSS 骨架（推測實作）

```css
.riso-stage {
  position: relative;
  background: #f0ede4;
  isolation: isolate;
}
.riso-text {
  font: 900 clamp(72px, 14vw, 160px)/0.9 system-ui, sans-serif;
  letter-spacing: -0.04em;
  color: #38a3c7; /* 青色層 */
  mix-blend-mode: multiply;
}
.riso-text::after {
  content: attr(data-text);
  position: absolute;
  inset: 0;
  color: #ef4444; /* 紅橙層 */
  mix-blend-mode: multiply;
  transform: translate(4px, -3px); /* 錯位偏移，可加微幅關鍵影格動畫 */
}
.metric-readout {
  font: 500 11px/1.2 ui-monospace, SFMono-Regular, monospace;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
}
```

## 適合用在哪

字體設計標本頁（Type Specimen）、設計系統規範文件、展覽與活動主視覺海報、創意工作室作品集、中英混排的標題動態展示。

## 所屬模式卡

目前沒有。

## 相關詞

- `print-misregistration`　印刷套色錯位
- `overshoot-easing`　過衝緩動

## 縮圖

assets/2026-12-18-tony-motion-typography-play.png（2×2 拼貼：字距尺規卡、印刷套色錯位卡、圓形字母字體轉盤、SCALE 編輯排版卡）
