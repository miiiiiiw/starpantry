# 單欄窄文 × 三級寬度互動插圖：長文與 20 張插圖的穿插節奏

- **類別**：版面構圖
- **標籤**：單欄長文、具名線格線、寬幅插圖、章節標記、留白節奏、確認取自程式
- **來源網址**：https://tcosta.com/impermanence
- **收藏日期**：2026-12-24

## 拆解內容

標註：格線、寬度、邊距皆為**確認**（取自 `Figure.EnEE8yYm.css`、`impermanence.CwTj12Ao.css` 與 `page.html`）。

### 格線（確認）

- `.article .body` 是具名線 CSS Grid：
  ```
  [full-start] minmax(20px,1fr) [wide-start] minmax(0,4.5em) [text-start] minmax(0,670px) [text-end] minmax(0,4.5em) [wide-end] minmax(20px,1fr) [full-end]
  ```
- 正文預設放 `text` 欄（最寬 670px）；引言 `.pull` 放 `wide` 欄（兩側各多 4.5em）。
- `≤860px` 時 wide 與 text 合併，引言與正文同寬。

### 插圖三級寬度（確認）

- 全篇共 20 張 `<figure class="fig">`。
- 預設 `grid-column: full`，寬 `min(65.5em, 100% - 40px)`，上下邊距 `3.1em` / `4.4em`。
- `.fig.narrow` 放 wide 欄、`.fig.column` 放 text 欄，各 4 張。
- 圖卡 `.fig-card` 基準高 480px，圓角 11px，底色 `--card`；`.plain` 版沒有底色與圓角。
- 圖卡內容依容器寬度等比縮放：`--unit: min(max(1px, 1em / 18), (100cqw - var(--side) * 2) / var(--w, 1250))`，`container-type: inline-size`。
- 20 張裡 17 張是頁面即時繪製（Canvas、SVG、CSS），3 張嵌入遊戲實錄 `<video>`（多球、雷射、最後一關）。

### 分段與導覽（確認）

- 5 個關卡標記「Level 1 – 5」～「Level 5 – 5 ∞」，等寬大寫，上邊距 `7.4em`，下接的 h2 放大到 `2em`。
- 左側固定章節導覽 `.chapters`：6 條短橫線（寬 16px、高 1.5px），目前章節的線 `scaleX(1.5)`；hover 或 focus 時橫線收起、章名從模糊 5px 展開，依序延遲 `40ms`。
- 章節導覽在 `≤1100px` 或 `(hover: none)` 時隱藏。
- 首屏 `.hero.stage` 高 `clamp(520px, 88vh, 900px)`，手機 `clamp(456px, 78svh, 608px)`。

### 結構示意

```
┌──────────────────────────────────────┐
│        首屏：置中襯線大標＋打磚塊        │
│            [ 朗讀播放器 ]              │
│        │    正文 670px    │           │
│  │   引言（wide，較寬）   │            │
│ │======= 互動插圖 full 全寬 =======│   │
│        │    正文          │           │
│      LEVEL 2 – 5                      │
│        │    h2            │           │
│      │   插圖 narrow（wide 欄）  │      │
└──────────────────────────────────────┘
```

## 通用版

窄正文欄（約 33–36em）負責閱讀；重點句跨到略寬的欄；插圖依重要性分三級寬度（全寬、略寬、同正文）。每個大段用一行小型等寬標記起頭，並在標記前留大段空白（原作上邊距 7.4em），讓長文像一關一關往下讀。寬幅插圖上下留白比段落間距大，讓圖成為獨立的視覺段落。

### 核心參數區間

| 參數 | 原作數值 | 建議調整區間 |
| --- | --- | --- |
| 正文欄寬 | 670px | 600–720px |
| wide 欄外擴 | 兩側各 4.5em | 3–6em |
| 全寬插圖 | `min(65.5em, 100% - 40px)` | 正文欄的 1.6–2 倍 |
| 插圖上下邊距 | 3.1em / 4.4em | 上 2.5–3.5em、下 3.5–5em |
| 分段標記前留白 | 7.4em | 5–8em |

### 可以換

- 欄寬、插圖數量、分段標記的文字（章節名、日期、編號）。
- 插圖內容（互動圖、影片、靜態圖）。
- 側邊導覽的形式。

### 不能動

- 正文保持窄欄，行長才好讀。
- 插圖寬度要分級，不能全部同寬，否則節奏變平。
- 分段之間要有明顯大於段落間距的留白。

## 可直接用的東西

### 具名線格線（取自原作 CSS）

```css
.body {
  display: grid;
  grid-template-columns:
    [full-start] minmax(20px, 1fr)
    [wide-start] minmax(0, 4.5em)
    [text-start] minmax(0, 670px)
    [text-end] minmax(0, 4.5em)
    [wide-end] minmax(20px, 1fr)
    [full-end];
}
.body > * { grid-column: text; }
.body > .pull { grid-column: wide; }
.body > .fig { grid-column: full; justify-self: center; width: min(65.5em, 100% - 40px); margin: 3.1em 0 4.4em; }
.body > .fig.narrow { grid-column: wide; width: 100%; }
.body > .fig.column { grid-column: text; width: 100%; }
@media (width <= 860px) {
  .body {
    grid-template-columns:
      [full-start] minmax(20px, 1fr)
      [wide-start text-start] minmax(0, 670px)
      [text-end wide-end] minmax(20px, 1fr)
      [full-end];
  }
}
```

## 適合用在哪

作品集案例、產品故事、互動長文、附大量圖表的專題報導。

## 所屬模式卡

無（單一來源）

## 相關詞

- `named-grid-lines`　CSS Grid 具名線
- `monospace-bracket-label`　等寬方括號標籤
- `sticky-navigation`　固定導覽
- `container-query-units`　容器查詢單位
- `interactive-essay`　互動長文／滾動敘事
- `dark-editorial`　深色編輯風

## 縮圖

assets/2026-12-24-impermanence-essay-figure-rhythm-layout.png（20 組插圖總覽，含首屏與文字消散段落）
