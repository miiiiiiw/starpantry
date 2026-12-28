# 桌機／手機雙端互動分流（模式卡）

- **類別**：版面構圖
- **標籤**：模式卡、響應式設計、雙端差異化、細指標偵測、觸控替代、優雅降級
- **來源網址**：跨素材歸納（oiloil.org https://www.oiloil.org ＋ Filip Zrnzević Photographs https://filip.fyi/p/val-dorcia）
- **收藏日期**：2026-12-25

## 拆解內容

這張模式卡歸納自兩份不同來源、共 2 張素材卡的共同做法：同一個網站不只依螢幕寬度縮放，而是同時看「螢幕寬度」與「指標能力（hover／pointer）」，替桌機和手機各自安排操作方式與資訊位置。依賴游標的效果在觸控端不會只是消失，而是換成常駐按鈕、滑動手勢或感測器。

- **oiloil.org（`2026-12-20-oiloil-responsive-dual-layout`）**：用寬度 `760px` 加上 `(hover: hover) and (pointer: fine)` 兩把尺分流。桌機用滑鼠驅動瞳孔與狗狗轉頭、自訂游標、卡片聚光燈；手機改顯示「开启体感」按鈕，由陀螺儀接手轉頭；捲動透視角度從 `-14° ~ +28°` 收斂為 `-9° ~ +18°`；原本藏在 hover 的箭頭在觸控端常駐顯示；自訂游標在手機完全不啟用。
- **Filip 攝影作品集（`2026-12-25-val-dorcia-fullbleed-hud-layout`）**：寬度小於 `820px` 視為手機，CSS 另用 `(hover: hover) and (pointer: fine)`、`(pointer: coarse)`、`(any-pointer: coarse)` 分開處理。桌機圖說在照片右側，有自訂游標、左側隱藏底片條、音效與深淺色按鈕，用滾輪或拖曳換張；手機 Grid 移到左上、logo 置中，圖說置中在照片下方，排序選項移到底部，沒有音效與深淺色的文字標籤，改用左右滑動換張。開場的深度係數桌機 1、手機 0.35。

## 通用版

做跨端網站時，把「版面寬度」和「輸入能力」分開判斷：

1. 寬度斷點決定版面：欄數、資訊位置、字級。
2. 指標能力決定互動：凡是依賴游標持續座標或 hover 的效果（自訂游標、聚光燈、hover 才出現的導覽），在觸控端要改成常駐可見、換成手勢（滑動、長按），或換成感測器（陀螺儀）。
3. 動態幅度在手機收斂：3D 角度、深度、視差減半或更少。
4. 次要控制在手機可以拿掉文字標籤或移到底部，但不能拿掉必要操作。

### 核心參數

| 參數 | oiloil | Filip 攝影作品集 |
| --- | --- | --- |
| 寬度斷點 | 760px | 820px |
| 指標判斷 | `(hover: hover) and (pointer: fine)` | `(hover: hover) and (pointer: fine)`、`(pointer: coarse)`、`(any-pointer: coarse)` |
| 觸控端替代 | 陀螺儀按鈕、箭頭常駐 | 左右滑動、長按、Grid 按鈕常駐 |
| 手機動態收斂 | 翻頁角度約減半 | 開場深度 1 → 0.35 |

### 可以換

- 斷點寬度（常見 760px、768px、820px、900px）。
- 觸控端的替代輸入（滑動、長按、點擊、陀螺儀）。
- 手機上資訊的位置（下方、底部、頂欄）。
- 視覺風格。

### 不能動

- 必要操作提示在沒有 hover 的裝置上必須直接可見，不能藏在 hover 裡。
- 依賴游標的高耗能效果在觸控端要停用或替換，不能照搬。
- 手機上的 3D、深度與視差幅度要收斂。

## 可直接用的東西

```css
/* 只給有滑鼠的裝置 */
@media (hover: hover) and (pointer: fine) {
  .hover-only { opacity: 0; }
  .item:hover .hover-only { opacity: 1; }
}
/* 觸控裝置：原本藏在 hover 的提示直接顯示 */
@media (any-pointer: coarse) {
  .hover-only { opacity: 1; }
  .custom-cursor { display: none; }
}
/* 窄螢幕：資訊移到主視覺下方 */
@media (max-width: 819px) {
  .caption { text-align: center; }
}
```

## 適合用在哪

個人網站、設計作品集、攝影作品集、互動式產品介紹頁，任何同時有桌機游標互動與手機觸控操作的網站。

## 所屬模式卡

本卡即為模式卡（來源卡共 2 張：`2026-12-20-oiloil-responsive-dual-layout`、`2026-12-25-val-dorcia-fullbleed-hud-layout`）。

## 相關詞

- `pointer-fine-media-query`　細指標媒體查詢
- `custom-cursor`　自訂游標
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `long-press`　長按互動

## 縮圖

assets/pattern-responsive-dual-interaction.png（左右並排：oiloil 桌機與手機首屏 ＋ Filip 攝影作品集手機單張）
