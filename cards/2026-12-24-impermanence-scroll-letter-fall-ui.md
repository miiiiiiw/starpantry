# 捲動驅動逐字重力掉落：多餘的字掉光後，剩下的字拼成新句子

- **類別**：UI 元件與動態
- **標籤**：捲動掉落文字、逐字動畫、重力加速、可逆捲動、純 DOM、確認取自程式
- **來源網址**：https://tcosta.com/impermanence
- **收藏日期**：2026-12-24

## 拆解內容

標註：公式與數值為**確認**，取自 `Article.astro_astro_type_script_index_0_lang.Bv8xTXKf.js` 與 `page.html`。

文章後段的大字引言「Maybe what matters isn’t what we manage to preserve, but what we make people feel.」會隨捲動掉字。完全沒用 Canvas 或 WebGL，只用 DOM 加上 CSS `transform` 與 `opacity`。

### 標記與拆字（確認）

- HTML 把要掉的部分包成 `<span data-falls>`：`Maybe `、`n’t`、`what we manage to preserve, but `、`make people `。
- 保留不動的是 `what matters is`、`what we `、`feel.`，掉完剛好讀成 **“what matters is what we feel.”**
- 程式先用 `/\S+\s*/g` 把 `data-falls` 內容拆成詞，每個詞包一層 `display:inline-block; white-space:pre` 的 `span`，維持原本換行；再把詞裡每個非空白字母包成一個 `span`。
- 畫面上看起來的引言另有一份 `.sr-only` 原文給螢幕閱讀器，動態部分標 `aria-hidden="true"`。

### 每個字母的隨機參數（確認）

- 啟動延遲 `wait = Math.random() * 0.55`
- 橫向飄移 `drift = (Math.random() - 0.5) * 46`（±23px）
- 旋轉 `turn = (Math.random() - 0.5) * 110`（±55°）
- 掉落距離 `drop = 110 + Math.random() * 120`（110–230px）

### 捲動進度（確認）

- `p = clamp((0.5 - (段落中心 / 視窗高)) / 0.3)`：段落中心位於視窗 50% 時為 0，升到 20% 時為 1。
- 每個字母 `t = clamp((p - wait) / 0.45)`。
- `transform: translate(drift * t, drop * t * t) rotate(turn * t)`：縱向用 `t²`，模擬重力加速；橫向與旋轉線性。
- `opacity = 1 - t^1.6`。
- `t` 為 0 時清掉 transform。

### 事件與無障礙（確認）

- `scroll` 事件（passive）直接更新，只在進度改變時寫入樣式；沒有用 `requestAnimationFrame`。
- `IntersectionObserver` 記錄段落是否在視窗內，不在時不更新。
- 往回捲時進度變小，字母沿原路飛回。
- `prefers-reduced-motion: reduce` 時不拆字，直接顯示完整句子。

## 通用版

把一句話拆成「保留詞」和「會掉的字母」。會掉的字母各自隨機一個啟動延遲、橫飄方向、旋轉角度與掉落距離。用元素在視窗中的位置算出 0→1 的捲動進度，每個字母再依自己的延遲算出局部進度 `t`；縱向位移用 `t²` 做出越掉越快的重力感，橫向與旋轉用線性，透明度隨 `t` 淡出。往回捲時全部回到原位。保留詞完全不動，掉完後剩下的字要能讀成一句新的完整句子。

### 核心參數區間

| 參數 | 原作數值 | 建議調整區間 |
| --- | --- | --- |
| 捲動區間 | 段落中心從視窗 50% 到 20% | 視窗高的 25%–40% |
| 啟動延遲 | 0–0.55 | 0–0.6 |
| 單字完成所需進度 | 0.45 | 0.35–0.6 |
| 掉落距離 | 110–230px | 80–260px |
| 橫飄 | ±23px | ±10–40px |
| 旋轉 | ±55° | ±20–90° |
| 透明度曲線 | `1 - t^1.6` | 指數 1–2 |

### 可以換

- 句子內容、字體、字級、顏色。
- 掉落距離、角度、延遲範圍。
- 掉落方向（也可改成往上飄散）。

### 不能動

- 縱向位移必須是加速曲線（`t²`），等速掉落會像整排字平移。
- 每個字母要有不同延遲，不能同時掉。
- 保留詞完全不動，而且剩下的字要能讀成完整句子。
- 必須可逆；`prefers-reduced-motion` 時顯示完整原文。

## 可直接用的東西

### 捲動逐字掉落（JS，依原作邏輯整理的通用寫法）

```js
const clamp = (v) => Math.min(1, Math.max(0, v));
const p = document.querySelector(".pull");
const letters = [];
p.querySelectorAll("[data-falls]").forEach((part) => {
  const text = part.textContent;
  part.textContent = "";
  for (const word of text.match(/\S+\s*/g) || []) {
    const w = document.createElement("span");
    w.style.cssText = "display:inline-block;white-space:pre;vertical-align:top";
    for (const ch of word) {
      if (/\s/.test(ch)) { w.append(ch); continue; }
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.cssText = "display:inline-block;will-change:transform,opacity";
      w.append(s);
      letters.push({ el: s, wait: Math.random() * .55, drift: (Math.random() - .5) * 46,
                     turn: (Math.random() - .5) * 110, drop: 110 + Math.random() * 120 });
    }
    part.append(w);
  }
});
function update() {
  const r = p.getBoundingClientRect();
  const prog = clamp((0.5 - (r.top + r.height / 2) / innerHeight) / 0.3);
  for (const e of letters) {
    const t = clamp((prog - e.wait) / 0.45);
    e.el.style.transform = t ? `translate(${(e.drift * t).toFixed(1)}px, ${(e.drop * t * t).toFixed(1)}px) rotate(${(e.turn * t).toFixed(1)}deg)` : "";
    e.el.style.opacity = String(1 - t ** 1.6);
  }
}
addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
update();
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：DOM 加 CSS transform 與 opacity，完全沒用 Canvas 或 WebGL；passive scroll 事件直接更新，IntersectionObserver 判斷段落是否在視窗內（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不需外部資產。
- **純 HTML + CSS + JS 低耗能遷移**：原生做法：JS 拆字成 span、給每個字母隨機參數，依捲動進度寫入 transform 與 opacity，只在進度改變時更新。

## 適合用在哪

引言、段落轉折、結尾金句、品牌宣言；適合文字本身就在講「留下什麼」的內容。

## 所屬模式卡

- `scroll-driven-section-transform-ui`　捲動位置驅動的區塊變形（文字消散型）

## 相關詞

- `scroll-falling-letters`　捲動逐字掉落
- `scroll-linked-reveal`　捲動連動顯現
- `gravity-drag-integration`　重力與阻力積分
- `kinetic-typography`　動能文字
- `intersection-observer`　交叉觀察器
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `interactive-essay`　互動長文／滾動敘事

## 縮圖

assets/2026-12-24-impermanence-scroll-letter-fall-ui.png（引言隨捲動逐字掉落、最後留下 “what matters is what we feel.” 的連續畫面）
