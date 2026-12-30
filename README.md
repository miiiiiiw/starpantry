# starpantry 摘星冊

> 個人設計與網頁動效素材收藏庫——拆解手法、抽象成可跨題材套用的「通用版」，並搭配術語詞庫與可互動的零依賴 Demo。

🌐 **線上逛素材牆**：[https://miiiiiiw.github.io/starpantry/](https://miiiiiiw.github.io/starpantry/)

---

## 這裡收了什麼

- **55 張素材卡**（48 張一般卡 ＋ 7 張模式卡），涵蓋六大類：
  - 配色、字體與排版、版面構圖、插畫畫風、質感與手法、UI 元件與動態
- **139 筆術語詞庫**：依「技術與工具 / 原理與演算法 / 視覺手法 / 風格流派」四層分類，並與卡片雙向交叉連結。
- **可互動 Demo 與即時視覺樣本**：
  - 內建零依賴原生 HTML + CSS + JS 互動 Demo，目前 36 張卡／模式卡可直接開啟（含日全蝕主題開關、玻璃海景膠囊變體與模式卡互動展示），點開卡片就能直接玩或開新分頁全螢幕體驗。
  - 配色卡提供比例色條與一鍵複製 HEX，字體卡與版面構圖卡附即時視覺樣本，程式碼區塊與卡片引用皆可一鍵複製。
- **純靜態、低耗能**：原生 HTML + CSS + Vanilla JS，無須打包工具即可直接由 GitHub Pages 服務；支援桌機多欄與手機兩欄併排瀏覽。

## 目錄結構

```text
.
├── index.html          # 靜態主頁
├── styles.css          # 樣式表（含手機兩欄與深淺細節）
├── app.js              # 篩選、搜尋、詳情彈窗與詞庫交叉跳轉
├── cards/              # 48 張素材卡 Markdown 原始檔
├── patterns/           # 7 張跨素材歸納的模式卡
├── demos/              # 零依賴原生 HTML+CSS+JS 可互動 Demo
├── assets/             # 卡片縮圖與視覺參考（WebP / PNG）
├── data/site-data.json # 前端載入用的彙整資料
├── index.json          # 素材卡索引
├── glossary.json       # 術語詞庫原始資料
└── scripts/
    └── build_site_data.py  # 由 Markdown 與 JSON 重建 data/site-data.json
```

## 本機預覽與重建資料

修改 `cards/`、`patterns/`、`index.json` 或 `glossary.json` 後，執行以下指令即可更新網站資料並在本機預覽：

```bash
python3 scripts/build_site_data.py
python3 -m http.server 8000
```

接著在瀏覽器打開 `http://localhost:8000`。

## 說明

站內收錄的外部網站與作品僅供個人設計研究、版面／動效手法拆解與學習參考，不直接複製整份原作使用。
