# PP Eiko 襯線作品標題＋Timeless Sans 可變無襯線介面：小字、細字重、微幅負字距

- **類別**：字體與排版
- **標籤**：襯線作品標題、可變無襯線、負字距、小字介面、攝影圖說、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：字體、字重、字級與字距為**確認**，取自根元素的字體變數、`@font-face` 與 `styles_desk.json`／`styles_mob.json` 計算樣式。

### 字體分工（確認）

- 作品標題：`"PP Eiko", "Timeless Serif", serif`，字重 400，字距 -0.02em（`--t-display`）。
- 介面與圖說：`"Timeless Sans Text", sans-serif`，字重 420，字距 -0.02em（`--t-text`）。
- `--t-mono` 指向 `"Timeless Sans", sans-serif`，字重 500，字距 0.04em：名稱叫 mono，實際不是等寬字。
- 載入的字體檔都是可變字體：PP Eiko 100–900、Timeless Sans 300–800、Timeless Sans Text 300–800、Timeless Serif 200–700。字體清單另有 Rouge Circuit Wide 400，用在哪裡未查到。

### 字級（確認，計算樣式）

| 元素 | 桌機 | 手機 |
| --- | --- | --- |
| 作品標題（PP Eiko 400） | 21.64px，字距 -0.4328px | 20px，字距 -0.4px |
| 地點、拍攝參數、頂欄 | 14px，字重 420，行高 19.6px | 14px |
| 格狀總覽縮圖標題 | 12px | 12px |
| 「Copied」提示 | 11px | — |

標題只比說明文字大約 1.5 倍，不搶照片。標題、地點、相機參數由上而下排成三行，參數用灰色。

## 通用版

影像為主的頁面，文字全部縮小：襯線只給作品名稱，無襯線負責所有介面與說明。兩者都用 400 左右的細字重，字距微收約 -0.02em。層級靠字體差異（襯線／無襯線）和一階半以內的字級差，不靠加粗或放大。說明文字分主次兩階：主要資訊用墨色，次要資訊（拍攝參數）用灰。

### 可以換

- 字體品牌（商業字體可換免費替代，例如襯線 Newsreader、無襯線 Inter）。
- 基準字級（介面 13–15px、標題 18–24px）。
- 說明文字的語言與內容。

### 不能動

- 襯線與無襯線的分工：作品名稱用襯線，介面用無襯線。
- 細字重，不加粗。
- 標題維持小字級，讓照片當主角。

## 可直接用的東西

```css
:root {
  --display: "PP Eiko", "Timeless Serif", serif;          /* 商業字體 */
  --text: "Timeless Sans Text", sans-serif;               /* 商業字體 */
}
.title { font-family: var(--display); font-weight: 400; font-size: 21.64px; letter-spacing: -0.02em; }
.ui, .caption { font-family: var(--text); font-weight: 420; font-size: 14px; line-height: 1.4; letter-spacing: -0.02em; }
.caption .meta { color: #828485; }
@media (max-width: 819px) { .title { font-size: 20px; } }
```

## 適合用在哪

攝影作品集圖說、藝廊或展覽頁、以影像為主的小字介面、作品目錄。

## 所屬模式卡

無（`--t-mono` 實際是無襯線，不屬於「襯線標題＋無襯線正文＋等寬註記」）

## 相關詞

- `variable-font`　可變字體

## 縮圖

assets/2026-12-25-val-dorcia-eiko-sans-typography.png（桌機單張定格：右側襯線標題「Cypress Light」與下方兩行無襯線說明）
