# 桌機 × 手機雙端互動與版面差異化降級架構

- **類別**：版面構圖
- **標籤**：響應式設計、雙端差異化、細指標偵測、體感替代、優雅降級、確認取自程式
- **來源網址**：https://www.oiloil.org
- **收藏日期**：2026-12-20

## 拆解內容

標註：確認，所有斷點與媒體查詢取自 `9c1ceec4ce7ae3dd.css` 與 `684-2a599787e13dd047.js`，並以 1440×900 與 390×844 雙端實測核對。

這個網站不是單純把桌機縮窄成手機，而是用「螢幕寬度 `760px`」加上「指標能力 `(hover: hover) and (pointer: fine)`」兩把尺，為同一套元件設計不同的呈現與互動方式：

| 區塊／元件 | 桌機版（> 760px ＋ 細指標） | 手機版（≤ 760px 或 粗指標） | 設計理由 |
| --- | --- | --- | --- |
| 主容器寬度 | `max-width: 820px`，左右內距 `32px` | 左右內距縮為 `20px` | 桌機留大量左右空白突顯格子紙，手機最大化閱讀寬度 |
| Hero 互動輸入 | 滑鼠同時驅動瞳孔＋狗狗轉頭 | 顯示「开启体感」膠囊按鈕，點後改由陀螺儀只驅動狗頭 | 觸控沒有持續 hover，用裝置傾斜補上陪伴感 |
| 捲動透視翻頁 | `-14° ~ +28°`，背景光暈跟隨慣性位移 | 角度收斂為 `-9° ~ +18°`，背景光暈停用位移 | 小螢幕大角度翻折容易頭暈且吃電 |
| 左側捲動進度條 | 固定在左側 28px 處的 120px 細線＋百分比 | `display: none` 隱藏 | 避免遮擋單欄內容 |
| 卡片牆與文章列表 | 兩欄網格（`repeat(2, minmax(0, 1fr))`，間距 26px） | 單欄堆疊（`grid-template-columns: 1fr`） | 確保封面與標題有足夠喘息空間 |
| Hover 效果與聚光燈 | 卡片上浮 `-5px`、黃色聚光燈跟隨游標、社交列右滑 `22px` 才出現箭頭 | 關閉聚光燈與上浮、社交列隱藏序號但**常駐顯示箭頭** | 觸控無 hover，把原本藏在 hover 的線索直接顯示 |
| 自訂游標 | 隱藏系統游標，改為自訂箭頭／黃色圓圈／文字豎線 | 完全不啟用 | 觸控不需要指標回饋 |

## 通用版

做跨端網站時，不要只用 `max-width` 切版面，要把「版面寬度（`max-width`）」和「輸入能力（`hover / pointer`）」分開判斷：凡是依賴游標持續座標的效果（游標追蹤、聚光燈、自訂游標、hover 才顯示的箭頭），在觸控端不是「直接隱藏就算了」，而是評估該收斂（角度減半）、該常顯（箭頭直接亮出）、或該換感測器（滑鼠換陀螺儀）。

### 可以換

- 斷點寬度（常見 760px / 768px / 900px）與最大欄寬（720–960px）。
- 觸控端的替代輸入（陀螺儀、捲動進度、點擊循環狀態）。
- 卡片欄數（例如桌機三欄、平板兩欄、手機一或兩欄）。

### 不能動

- 必要操作提示（箭頭、按鈕、連結狀態）在 `(hover: none)` 下必須直接可見，絕不能藏在 hover 裡。
- 3D 翻轉與視差幅度在手機端必須收斂或關閉，不能照搬桌機數值。
- 任何高耗能視覺層（自訂游標、跟隨聚光燈、動態光暈）在粗指標或 `prefers-reduced-motion` 必須徹底停用，不只設 `opacity: 0`。

## 可直接用的東西

### 雙軸媒體查詢分流範本（CSS）

```css
/* 1. 只給有滑鼠的裝置：hover 浮起與聚光燈 */
@media (hover: hover) and (pointer: fine) {
  .card:hover { transform: translateY(-5px); }
  .card:hover .card-spotlight { opacity: 1; }
}
/* 2. 無 hover 裝置：隱藏聚光燈、常顯操作箭頭 */
@media (hover: none) {
  .card-spotlight { display: none; }
  .list-row .arrow { opacity: 1; transform: none; }
}
/* 3. 窄螢幕收斂 3D 角度與隱藏輔助進度條 */
@media (max-width: 760px) {
  .progress-rail { display: none; }
  .roll-band { transform: perspective(900px) rotateX(var(--roll-angle-mobile)); }
}
```

## 適合用在哪

同時重視桌機微互動與手機體感的個人網站、產品介紹頁、互動式部落格或設計作品集。

## 所屬模式卡

- `responsive-dual-interaction-layout`　桌機／手機雙端互動分流

## 相關詞

- `pointer-fine-media-query`　細指標媒體查詢
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `device-orientation-event`　裝置方向事件
- `device-orientation-permission`　iOS 體感權限請求
- `screen-orientation-api`　螢幕方向介面
- `scroll-driven-perspective-tilt`　捲動驅動透視翻頁
- `custom-cursor`　自訂游標
- `spotlight-hover`　游標聚光燈懸停

## 縮圖

assets/2026-12-20-oiloil-responsive-dual.png
