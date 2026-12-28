# 置中照片＋四角介面＋左側隱藏底片條，可切換成錯落多欄總覽，桌機與手機分流

- **類別**：版面構圖
- **標籤**：置中主視覺、四角介面、隱藏底片條、錯落多欄總覽、雙端分流、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：CSS 與媒體查詢為**確認**，取自 `photos-CnMw6uOI.css` 與計算樣式；構圖描述中標「推測」的是看截圖判斷。

### 單張模式

- 照片置中，四周留大面積淺灰點陣底（推測，看 `rep_desk_settled.png`）。
- 介面疊在邊緣：左上簽名 logo、頂部中間 Grid、右上音效／深淺色／About／信箱；圖說在照片右側（桌機），左側是「01 / 48」計數（推測，看截圖）。
- 介面文字用 difference 混色，疊到照片上也看得清楚（確認）。

### 左側底片條（確認，CSS）

- `.v3-mini`：`position: fixed; top: 50%; left: 28px`，平常 `opacity: 0; pointer-events: none`，有 `data-shown` 才顯示。
- `.v3-mini-film` 寬 44px；每張縮圖 44×58px，垂直位置 `translate: 0 calc(-50% + var(--d) * 66px)`，透明度 `calc(1 - var(--far) * 0.24)`，離目前這張越遠越淡。
- 目前這張 `[data-here]` 放大 `scale: 1.12`。
- 可選樣式有 Filmstrip、Ruler、Off、Deck（設計者模式選項）。

### 格狀總覽

- 按 Grid 進入 `/sheet`；照片排成錯落的多欄，每張旁有編號與標題，頂部可按 Nº / Place / Light 換排序（推測，看 `gg_hover.png`）。
- 手機版排序選項移到底部（確認，手機計算樣式中排序文字位於 y 799）。

### 桌機與手機分流（確認）

- 手機判斷：`Kt = (e, t = 0) => e < 820 || (t > e && e < 1100)`，寬度小於 820px 視為手機。
- CSS 依指標類型分開：`(hover: hover) and (pointer: fine)`、`(pointer: coarse)`、`(any-pointer: coarse)`。
- 桌機：圖說在右側、有自訂游標、左側底片條、音效與深淺色按鈕。
- 手機：Grid 在左上、logo 置中、About 在右上；圖說置中在照片下方；沒有音效與深淺色的文字標籤；左右滑動換張。

## 通用版

主視覺置中，四周保留大面積底色；操作與資訊退到畫面邊緣四角，字小、存在感低。次要導覽（縮圖列）平時隱藏，靠近或需要時才出現，並以「離目前項目越遠越淡」表示距離。另提供一個總覽模式，把全部項目排成錯落多欄，方便跳選。跨端時同時看螢幕寬度與指標類型：觸控端把依賴 hover 的導覽改成常駐按鈕，資訊移到不擋主視覺的位置。

### 可以換

- 四角放哪些控制項。
- 縮圖列的位置（左、右、下）與縮圖尺寸。
- 總覽的欄數與排序方式。
- 斷點寬度（常見 768–900px）。

### 不能動

- 主視覺周圍保留大面積底色。
- 邊緣介面維持小字、低存在感。
- 觸控端不能把必要操作藏在 hover 裡。

## 可直接用的東西

```css
.mini-rail {
  position: fixed; top: 50%; left: 28px;
  opacity: 0; pointer-events: none;
  transition: opacity .3s cubic-bezier(.22, 1, .36, 1);
}
.mini-rail[data-shown] { opacity: 1; pointer-events: auto; }
.mini-rail .thumb {
  width: 44px; height: 58px;
  translate: 0 calc(-50% + var(--d) * 66px);
  opacity: calc(1 - var(--far) * 0.24);
}
.mini-rail .thumb[data-here] { scale: 1.12; }
@media (hover: hover) and (pointer: fine) { .mini-rail .thumb:hover { opacity: 1; } }
```

```js
// 手機判斷：寬度小於 820px
const isNarrow = (w, t = 0) => w < 820 || (t > w && w < 1100);
```

## 適合用在哪

攝影作品集、產品圖庫、作品展示頁、影像型幻燈片。

## 所屬模式卡

- `responsive-dual-interaction-layout`　桌機／手機雙端互動分流

## 相關詞

- `masonry-layout`　錯落多欄排列
- `pointer-fine-media-query`　細指標媒體查詢
- `mix-blend-difference`　差值混色
- `photography-portfolio`　攝影作品集網站

## 縮圖

assets/2026-12-25-val-dorcia-fullbleed-hud-layout.png（桌機單張定格：置中照片、四角介面、左側計數與右側圖說）
