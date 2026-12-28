# 全頁文字微動效系統：模糊顯現 × 亂碼定字 × 捲動逐字點亮 × 背景字元場

- **類別**：UI 元件與動態
- **標籤**：模糊顯現、亂碼定字、捲動逐字點亮、背景字元場、游標近距離感應、等寬字、錯開、黑底、微動效
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

這一頁的文字本身也有一套一致的微動效：段落進場從模糊變清晰、`[...]` 眉標先亂碼再逐字定字、按鈕 hover 也會亂碼還原；黑底「The problem」段落隨捲動逐字點亮，句中撐開空間浮出圓形頭像；Launch 區背景鋪滿等寬字元，會亂碼、閃動，並對靠近的滑鼠有反應。以下數值取自頁面打包程式與 CSS（確認）。

### 段落模糊顯現（ArchitectureCopyReveal）

- 容器有三種狀態：waiting（等待）、revealed（顯現）、rest（減少動態時直接顯示）。
- waiting 時，容器內的元素 `opacity: 0` 並套用 `blur(var(--reveal-blur))`。
- revealed 時過渡到清晰，時間 `--reveal-seconds: 0.7s`，曲線 `--reveal-ease: cubic-bezier(0.23, 1, 0.32, 1)`；每個子元素依 `--reveal-order` 延遲 `序號 × --reveal-stagger`，`--reveal-stagger: 0.08s`。
- `--reveal-blur: 6px`。

### 眉標亂碼定字（ArchitectureEyebrow）

- 眉標內容外面加方括號顯示，例如 `[THE STORY]`。
- waiting 時內容是空的；revealed 後每 `0.045s` 一拍。
- 亂碼字元：數字換成隨機數字，字母換成隨機大寫字母，其他符號不變。
- 前幾拍從左往右逐步顯示亂碼字元；全部出現後，每 `2` 拍（`eyebrowSettleTicks: 2`）從左邊再定下一個字，直到全部還原。
- 螢幕閱讀器讀的是完整文字（sr-only），動畫文字標成 aria-hidden。

### 按鈕與章節條的 hover 亂碼

- 吸底章節條的章節名稱與收尾的雙格按鈕，在滑鼠移入（只限滑鼠）或鍵盤 focus-visible 時觸發文字亂碼。
- 每 40 毫秒一拍：前 3 拍全部亂碼，之後依 `(拍數 − 3) / 8 × 字數` 由左往右定字；空格不變。
- 這裡的亂碼字元取自符號集 `$/^+#~|&<>\=*%`。
- 減少動態時不亂碼。

### 黑底 The problem（StoryStatement）

- 段落文字以詞為單位切成 span。未點亮的詞是 `text-primary-foreground/20`（20%），點亮後是 `text-primary-foreground`，顏色過渡 `duration-500 ease-out`（0.5 秒）。
- 點亮數量 = 捲動進度 × 詞數（無條件捨去）。第一段的捲動範圍是 `start end` → `end 70%`，結尾大字是 `start end` → `end 95%`。
- 第一段點亮到句中某個位置後，句子中間的空隙從寬 0 撐開到 `2.25em`，左邊留 `0.25em`。
- 空隙裡三張圓形頭像從 `scale-50 opacity-0` 放大淡入，每張 `0.3s`，延遲 `0.15 + 序號 × 0.06s`，曲線 `cubic-bezier(0.23, 1, 0.32, 1)`；頭像互相重疊（`-mr-[0.375em]`）。
- 減少動態時直接全部點亮。

### Launch 背景字元場（LaunchGlyphField）

- 以等寬字排出一片字元，欄距 `0.6 × 字級 × 3`，列距 `2.725 × 字級`；標了 `data-glyph-clear` 的內容周圍會留白。
- 出現機率：靠左右邊緣較高，`0.06 + 0.46 × (1 − 離邊距離比例)²`，再乘上 `1 − 0.6 × 上下深度`。
- 顏色從幾種灰階中挑（black-400、black-500、black-600）。
- 捲入畫面時（元素頂端高於畫面高度的 92%）：先空白，再亂碼 `2 + floor(3 × 隨機)` 拍，也就是 2–4 拍，然後定字；開始時間依離邊距離與隨機值錯開。
- 平時：每 2 拍處理一次隨機閃動，同時最多 `min(字數, 2)` 處在閃動，每處持續 3–6 拍。
- 滑鼠：距離 160px 內的字元變亮，接近程度 `1 − (距離/160)²`，量化到 0.05；顏色用 `color-mix(in oklab, 白色 × 接近程度, 原色)`，過渡 300 毫秒。接近的字元有 `0.7 × 接近程度` 的機率變成亂碼。觸控不算。
- 更新頻率：區塊在畫面內時每 60 毫秒一拍。
- 減少動態時不做亂碼與感應。

## 通用版

規則：

- 段落進場用「模糊＋透明 → 清晰」，時間約 0.7 秒、先快後慢，同一區的段落依序錯開約 0.08 秒。
- 短標籤（眉標、按鈕、導覽）用亂碼定字：先整段變成隨機字元，再由左往右逐字還原，每拍約 40–45 毫秒。
- 長段落想讓讀者跟著讀，就讓未讀的字維持低透明度（原作 20–30%），隨捲動逐字點亮，過渡約 0.5 秒。
- 句子中間可以撐開一小段空間，放入頭像或小圖示，從 0.5 倍放大淡入，多個元素錯開約 0.06 秒。
- 背景想要科技感又不搶戲時，鋪一片低對比等寬字元，靠邊緣較密；捲入時亂碼幾拍再定字，平時偶爾閃動，滑鼠靠近時變亮並短暫亂碼。
- 動畫文字對螢幕閱讀器隱藏，另外提供完整文字；減少動態時直接顯示完成狀態。

### 可以換

- 模糊量（原作 6px）、時間、錯開量。
- 亂碼字元集（字母、數字或符號）、每拍長度。
- 未點亮的透明度（原作 20% 或 30%）。
- 背景字元的密度、感應半徑（原作 160px）、配色。

### 不能動

- 亂碼一定要由左往右定字，才有「解碼完成」的感覺。
- 模糊顯現的模糊量要小（幾 px），太大就變成失焦。
- 背景字元要低對比，不能和前景文字搶。
- 逐字點亮要跟捲動連動，讀者才能控制閱讀節奏。
- 要保留減少動態的靜態版本與螢幕閱讀器文字。

## 可直接用的東西

### 核心參數（取自原頁程式與 CSS，確認）

| 效果 | 參數 | 值 |
| --- | --- | --- |
| 模糊顯現 | 模糊 | 6px |
| 模糊顯現 | 時間與曲線 | 0.7s，cubic-bezier(0.23, 1, 0.32, 1) |
| 模糊顯現 | 錯開 | 0.08s |
| 眉標亂碼 | 每拍 | 0.045s；每 2 拍定一個字 |
| hover 亂碼 | 每拍 | 40ms；前 3 拍全亂碼，之後 8 拍內定完 |
| hover 亂碼 | 字元集 | `$/^+#~|&<>\=*%` |
| 逐字點亮 | 未亮 | 20%；過渡 0.5s ease-out |
| 句中頭像 | 撐開 | 寬 2.25em；頭像 0.3s、延遲 0.15s、錯開 0.06s、由 0.5 倍放大 |
| 背景字元場 | 捲入亂碼 | 2–4 拍；每拍 60ms |
| 背景字元場 | 滑鼠感應 | 半徑 160px；亂碼機率 0.7 × 接近程度 |

### 模糊顯現 CSS（依原頁 CSS 變數整理）

```css
.copy { --reveal-blur: 6px; --reveal-seconds: 0.7s;
        --reveal-stagger: 0.08s; --reveal-ease: cubic-bezier(0.23, 1, 0.32, 1); }
.copy[data-waiting] > * { opacity: 0; filter: blur(var(--reveal-blur)); }
.copy[data-revealed] > * {
  opacity: 1; filter: none;
  transition: opacity var(--reveal-seconds) var(--reveal-ease),
              filter var(--reveal-seconds) var(--reveal-ease);
  transition-delay: calc(var(--reveal-order, 0) * var(--reveal-stagger));
}
```

### hover 亂碼定字（依原始碼整理的邏輯摘要）

```js
const GLYPHS = "$/^+#~|&<>\\=*%";
let tick = 0;
const timer = setInterval(() => {
  const settled = Math.ceil((Math.max(0, ++tick - 3) / 8) * text.length);
  if (settled >= text.length) { el.textContent = text; clearInterval(timer); return; }
  el.textContent = text.slice(0, settled) +
    [...text.slice(settled)].map(c => c === " " ? " " :
      GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join("");
}, 40);
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：DOM 拆字／拆詞成 span，加上 CSS 轉場（模糊、透明度、顏色）與 JS 計時亂碼、捲動進度點亮（確認，取自原頁程式與 CSS）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不需外部資產。
- **純 HTML + CSS + JS 低耗能遷移**：原生做法：JS 把文字切成 span 並設定 --reveal-order，CSS 負責模糊到清晰；亂碼用 setInterval 逐拍替換字元；捲動點亮依進度計算已點亮詞數。保留 sr-only 完整文字給螢幕閱讀器。

## 適合用在哪

建議：科技或產品發表頁的段落進場、章節眉標與按鈕的 hover 細節、黑底宣言段落的捲動閱讀、頁尾或 CTA 區的背景紋理。

## 所屬模式卡

`pointer-proximity-attraction-ui`　游標感應與磁吸互動

## 相關詞

- `text-scramble`　文字亂碼定字
- `blur-reveal`　模糊顯現
- `proximity-field`　游標近距離感應場
- `scroll-linked-reveal`　捲動連動顯現
- `monospace-bracket-label`　等寬方括號標籤
- `dot-matrix-ascii-art`　點陣／字元圖
- `motion-visibility-apis`　prefers-reduced-motion 與 Page Visibility API

## 縮圖

assets/2026-12-17-attio-architecture-text-motion.png（黑底 The problem 段：右上段落部分詞已點亮、部分仍是暗灰，左下是大型襯線結尾句）
