# 互動機制解說圖：左邊即時示意，右邊程式碼註解式公式與即時數值

- **類別**：UI 元件與動態
- **標籤**：互動解說圖、程式碼註解、即時數值、自動示範、SVG、確認取自程式
- **來源網址**：https://tcosta.com/impermanence
- **收藏日期**：2026-12-24

## 拆解內容

標註：公式、數值與互動邏輯為**確認**，取自 `page.html` 的 SVG 與 `impermanence.astro_astro_type_script_index_0_lang.D_2Podft.js`。

文章中段有幾張說明遊戲機制的 SVG 圖，左邊是即時跑的示意，右邊是像程式碼註解一樣的公式與即時數值。沒人碰時自動示範，游標移上去就交給讀者操作。

### 02 控球角度（確認）

- 右側等寬文字：`engine.ts · the ball leaves the paddle`、`offset = (ball.x − paddle.x) / half`、`angle = offset × 58° + drift`，下面是即時值 `offset`、`angle`，底部提示 `move across the paddle`。
- 游標在 SVG 上移動時，把 x 座標換算成 `-1～1`：`clamp((x - 330) / 100, -1, 1)`。
- 角度 `e * 58`，球的位置 `330 + e * 100`，出射線長 300。
- 沒人操作時自動示範：`sin(t / 1100)` 來回擺動；游標移入就改由游標控制，移出後恢復自動。
- `prefers-reduced-motion` 時停在固定值 `-0.43`。

### 03 偏向修正（確認）

- `engine.ts · nudge`、`bend = min(4° × empty bounces, 14°)`，附說明 `toward the nearest letter it can reach`、`with few letters left: 6°, up to 19°`、`after any hit: nothing at all`。

### 08 負面道具吸引（確認）

- `engine.ts · a power-down falls`、`lean = (paddle.x − drop.x) × 0.35`、`never more than 20 px a second`、`while it falls at 105`，下方即時計數 `caught`、`dodged`。
- 圖說：道具以每秒 105px 落下，並朝板子偏移。

### 視覺樣式（確認）

- 等寬註解 15px，`#b9b7b5`；標籤 16px `--label`；數值 600 16px 白色，`tabular-nums`。
- 正向數值用薄荷綠 `#4ebe96`，警示用玫瑰紅 `#e8607a`。
- 軌跡用白色漸層，從不透明 26% 漸淡到 0。

## 通用版

一張解說圖分成兩區：示意區負責「看見機制」，公式區負責「讀懂機制」。輸入同時驅動示意與數值，三者（公式、示意、數值）永遠同步。公式用等寬字寫成程式碼註解的樣子，讓讀者感覺像在看實作。閒置時用緩慢的週期函數自動示範；使用者操作時立刻接手，離開後恢復自動。

### 核心參數區間

| 參數 | 原作數值 | 建議調整區間 |
| --- | --- | --- |
| 自動示範週期 | `sin(t / 1100)`，約 6.9 秒一輪 | 4–10 秒 |
| 公式字級 | 等寬 15px | 12–16px |
| 數值字級 | 600 16px | 14–18px |
| 版面 | 左示意、右公式 | 手機可改上下排列 |

### 可以換

- 機制內容與公式、配色、示意形式。
- 自動示範的曲線（正弦、來回掃描）。
- 左右或上下排列。

### 不能動

- 公式、示意、數值三者必須同步。
- 閒置時要自動示範，不能停在空白狀態。
- 數值要用等寬數字，變動時不跳動。
- 必要資訊不能只藏在 hover 裡。

## 可直接用的東西

### 自動示範與游標接手（JS，依原作邏輯整理）

```js
let hovering = false;
svg.addEventListener("pointermove", (ev) => {
  hovering = true;
  const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
  const x = vb.x + ((ev.clientX - box.left) / box.width) * vb.width;
  render(Math.max(-1, Math.min(1, (x - 330) / 100)));
});
svg.addEventListener("pointerleave", () => { hovering = false; });
function loop(t) {
  if (!hovering) render(Math.sin(t / 1100)); // 閒置時自動示範
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：頁面內嵌 SVG 示意圖，加上原生 JS 更新屬性與即時數值；沒人碰時自動示範，游標移上去交給讀者（確認，取自 page.html 的 SVG 與腳本）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。SVG 內嵌，不需外部資產。
- **純 HTML + CSS + JS 低耗能遷移**：原生 SVG 加 JS：用時間或游標座標算出狀態，更新 SVG 屬性與旁邊的數值文字；離開時回到自動示範。

## 適合用在哪

產品原理說明、教學文章、數據故事、遊戲或工具的機制介紹。

## 所屬模式卡

無（單一來源）

## 相關詞

- `interactive-explainer`　互動解說圖
- `code-comment-annotation`　程式碼註解式圖註
- `tabular-nums`　等寬數字
- `monospace-bracket-label`　等寬方括號標籤
- `pointer-follow`　跟隨游標
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `mutation-observer`　變動觀察器

## 縮圖

assets/2026-12-24-impermanence-interactive-explainer-ui.png（02 控球角度：左側出射角度示意，右側 engine.ts 公式與即時數值）
