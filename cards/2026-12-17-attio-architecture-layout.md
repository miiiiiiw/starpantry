# 建築藍圖細線框 × 黑白章節反轉

- **類別**：版面構圖
- **標籤**：細線網格、藍圖感、黑白切換、雙欄對開、留白、端點方點
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

整頁內容收在一個置中的固定欄裡，左右用 1px 淺灰線框住，橫向分隔線的兩端各放一個極小的實心方點。章節之間靠整段的明暗反轉和大量留白切開。以下結構取自頁面 HTML 與 CSS（確認）。

### 骨架

- 固定欄：`container` 內再包一層 `flex w-full flex-1 flex-col border-subtle-stroke border-x max-lg:border-x-0`，也就是左右各一條 1px 細線（亮色 `#e4e7ec`）；lg 以下拿掉左右線。
- 橫向分隔線：`relative h-px shrink-0 bg-subtle-stroke`，兩端各一個 `absolute ... size-1.25 bg-black-50`（5px 方點，lg 以下隱藏），位置 ` -top-0.5 -left-0.75`／`-right-0.75`，剛好壓在左右框線與橫線的交點上。
- 雙欄圖文：`grid gap-y-10 lg:grid-cols-2 lg:gap-x-29 px-[calc(100%/12)] lg:px-14.5`，欄內左右內距是欄寬的 1/12。
- 留白：段落上下內距 `pt-10 pb-10`，lg 以上 `lg:pt-20 lg:pb-60`，下方留白明顯大於上方。

### 章節節奏（依截圖順序）

- 1. Hero：Canvas 2D 字元格網開場（見 Hero 開場卡）。
- 2. Story 章節封面：暖色柔霧漸層底，置中等寬眉標＋襯線大標。
- 3. 白底雙欄圖文：左圖（細線圖解）右文，或左大標右內文。
- 4. 黑底長段：整段 `dark` 反轉，襯線大字配等距點陣圖。
- 5. Architecture 章節封面：冷色柔霧漸層底。
- 6. 白底規格列：細線圖解＋襯線小標＋等寬說明。
- 7. 收尾：置中襯線大標＋細線雙格按鈕，下方透視地平線網格，再接黑底頁尾。
- 8. 捲動時底部固定三段章節條（見 UI 卡）。

### 結構示意

```text
        ┌──────────────────────────────────────┐
   Hero │      字元格網＋置中襯線大標          │
        ├■────────────────────────────────────■┤
 Story  │░░░░ 暖色柔霧封面  [THE STORY] ░░░░░░ │
        ├■────────────────────────────────────■┤
        │  大襯線標題        │  小內文          │
        │  （左欄）          │  （右欄）        │
        ├■────────────────────────────────────■┤
  黑底  │██████████████████████████████████████│
  核心  │██ 襯線大字          等距點陣圖 ██████│
        ├■────────────────────────────────────■┤
 Arch.  │▒▒ 冷色柔霧封面 [THE ARCHITECTURE] ▒▒ │
        ├■────────────────────────────────────■┤
        │  細線圖解          │  規格說明        │
        ├■────────────────────────────────────■┤
  收尾  │      襯線大標                        │
        │      [ TALK TO US ][ GET STARTED ]    │
        │   ╲╲╲ 透視地平線網格 ╱╱╱             │
        └──────────────────────────────────────┘
        ■ = 交點上的 5px 實心方點；左右兩條 1px 細線貫穿全頁
        底部固定：[ STORY [01] ][ ARCHITECTURE [02] ][ LAUNCH [03] ]
```

## 通用版

規則：

- 全頁共用左右兩條 1px 垂直基準線，內容都在這兩條線之間。
- 橫向分隔線與垂直線的交點放一個約 5px 的實心方點，建立製圖、藍圖的感覺。
- 段落內左右內距約為欄寬的 1/12；段落下方留白大於上方。
- 用「整段明暗反轉」區分敘事段落：背景故事用白底，核心段落整段翻成黑底。
- 每個大章節先用一張滿版柔霧漸層封面，置中放眉標與大標。

### 可以換

- 欄寬、雙欄比例、內距比例。
- 反轉的段落數量與位置，只要明暗切換對應內容的段落。
- 端點方點的大小與顏色（保持極小、實心）。
- 章節封面的漸層色相。

### 不能動

- 框線必須極細（1px）且單色，加粗或加陰影就失去藍圖感。
- 左右兩條基準線要貫穿全頁，內容不能隨意突破。
- 留白要夠大，細線骨架才看得出呼吸。
- 黑白反轉要以「整段」為單位，不要在同一段裡混雜。

## 可直接用的東西

### 細線框與端點方點（依原頁 class 改寫成純 CSS）

```css
.frame{width:100%;max-width:1200px;margin-inline:auto;display:flex;flex-direction:column;
  border-left:1px solid #e4e7ec;border-right:1px solid #e4e7ec}
.rule{position:relative;height:1px;flex-shrink:0;background:#e4e7ec}
.rule::before,.rule::after{content:"";position:absolute;top:-2px;width:5px;height:5px;background:#101010}
.rule::before{left:-3px}
.rule::after{right:-3px}
.row{display:grid;gap:40px 0;padding:40px calc(100%/12)}
@media (min-width:992px){
  .row{grid-template-columns:1fr 1fr;column-gap:116px;padding:80px 58px 240px}
}
@media (max-width:991px){.frame{border-left:0;border-right:0}.rule::before,.rule::after{display:none}}
```

註：max-width 1200px 是示意值，原頁用的是站台共用的 `container` 寬度，未逐一核對。

## 適合用在哪

建議：產品架構或技術理念的長篇頁、品牌故事頁、年度報告式網頁、作品集的專案說明頁。

## 所屬模式卡

目前沒有。

## 相關詞

- `hairline-grid`　極細線網格
- `perspective-wireframe-grid`　透視線框網格
- `editorial-tech-blueprint`　編輯感科技風／技術藍圖風（推測）
- `sticky-navigation`　固定導覽（底部章節條）

## 縮圖

assets/2026-12-17-attio-architecture-layout.png（SQL Engine 規格列：左右 1px 框線、分隔線端點方點、左圖右文雙欄，底部章節條）
