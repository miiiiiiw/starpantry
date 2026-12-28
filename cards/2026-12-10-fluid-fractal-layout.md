# 左下標題＋全幅固定背景

- **類別**：版面構圖
- **標籤**：全螢幕背景、左下對齊、響應式、標題層級、深色、留白
- **來源網址**：https://claude.ai/artifact/UzRLokLpvpvvywRatMSFtj（claude.ai artifact「流體分形動態背景」；未取得作者資訊，不記錄）
- **收藏日期**：2026-12-10

## 拆解內容

背景佔滿整個視窗，所有內容沉到左下角；畫面上方四分之三留給背景本身。以下取自原始碼（確認）。

- 背景：`#fluid-bg` 是 position: fixed、inset: 0 的全螢幕 canvas，z-index: -1，內容捲動時背景不動。
- 內容容器：`main` 是 flex 直排，`justify-content: flex-end`，內容貼底靠左；內距 `max(5vw, 20px)`，元素間距 `gap: 22px`。
- 視覺動線：由左下的大標題起，往下到說明段落，再到控制列，最後是小提示行；全部左對齊，沿同一條左邊線。
- 層級（由大到小）：h1 `clamp(32px, 6vw, 52px)`、字重 600、行高 1.05、text-wrap: balance；說明段落 16px、最寬 34em、用次要文字色；控制列字 15px；fps 讀數與提示行 13px。
- 字體：Noto Sans TC，載入 400 與 600 兩個字重（Google Fonts），body 16px／行高 1.55，後備 system-ui。中文標題與說明沒有混排英文，原作沒有展示中英混排的做法。
- 文字保護：標題加 `text-shadow: 0 2px 24px rgba(0,0,0,.35)`，說明加 `0 1px 12px rgba(0,0,0,.5)`，讓文字在流動的背景上不被吃掉。
- 手機：600px 以下控制列改滿寬。

### 結構示意

```text
┌────────────────────────────────────────────┐
│ canvas#fluid-bg（fixed、inset:0、z-index:-1） │
│                                            │
│            （上方約 2/3：只有背景）          │
│                                            │
│  ┌ h1  clamp(32px,6vw,52px) / 600 ─────┐   │
│  │ 流體分形背景                          │   │
│  └──────────────────────────────────────┘   │
│   p.lede  16px / 最寬 34em / 次要文字色      │
│  ┌ .bar 玻璃控制列（fit-content）────────┐   │
│  │ [省電|標準|高畫質] [暫停] [複製] fps   │   │
│  └──────────────────────────────────────┘   │
│   p.hint  13px                              │
└─ main：flex-end、padding:max(5vw,20px)、gap:22px ─┘
```

## 通用版

規則：

- 全幅背景固定在最底層，內容只佔左下角，上方大片留給背景，內容約佔畫面下方三分之一。
- 內容用單欄、左對齊、同一條左邊線，順序固定：大標題、說明、操作、小提示。
- 標題用 clamp 做流體字級（約 32 到 52px，隨視窗寬度的 6% 變化），字重 600、行高約 1.05。
- 說明段落最寬約 34em，用比標題暗一階的文字色；控制與註解字更小（15、13px）。
- 邊距與間距：外距 max(5vw, 20px)，元素間 22px，維持呼吸感。
- 疊在動態背景上的文字，一定要加柔和的 text-shadow。

### 可以換

- 對齊的角落：左下可以換成左上、右下，只要整組內容貼同一個角。
- 字體、字級範圍（clamp 的最小、最大值）、說明段落的最大寬度。
- 內容元素的數量，只要維持由大到小的層級。

### 不能動

- 背景必須滿版且固定，內容不能在背景上平均鋪開。
- 層級要清楚：標題明顯大於其他，用一個字重（600）撐出主次，而不是多種顏色。
- 內容區佔畫面比例要小，背景才是主角。
- 疊在背景上的文字，要用 text-shadow 或半透明玻璃底保住可讀性。

## 可直接用的東西

### 版面 CSS（摘自原始碼）

```css
:root{--ink:#eef4f5;--dim:#a9bcc4}
body{margin:0;background:#0b1026;color:var(--ink);font:16px/1.55 "Noto Sans TC",system-ui,sans-serif;overflow-x:clip}
#fluid-bg{position:fixed;inset:0;width:100%;height:100%;display:block;z-index:-1}
main{min-height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding:max(5vw,20px);gap:22px}
h1{font-size:clamp(32px,6vw,52px);line-height:1.05;margin:0;font-weight:600;text-wrap:balance;text-shadow:0 2px 24px rgba(0,0,0,.35)}
.lede{margin:0;max-width:34em;color:var(--dim);text-shadow:0 1px 12px rgba(0,0,0,.5)}
.hint{font-size:13px;color:var(--dim);margin:0}
```

## 適合用在哪

建議：作品集首頁、產品或專案的封面頁、活動倒數或預告頁，也就是「一句話加一個操作」的單屏頁。

## 所屬模式卡

目前沒有。

## 相關詞

- `webgl`　WebGL（全螢幕 canvas 背景）
- `backdrop-filter`　backdrop-filter（控制列的玻璃底）

## 縮圖

assets/2026-12-10-fluid-fractal-default.png（預設標準檔位的整體構圖；截圖含瀏覽器頂部列）
