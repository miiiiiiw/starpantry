# 捲動位置驅動的區塊變形（模式卡）

- **類別**：UI 元件與動態
- **標籤**：模式卡、捲動連動、區塊變形、文字消散、3D 透視、捲動跑道、smoothstep、原生 rAF
- **來源網址**：跨素材歸納（Attio Architecture ＋ oiloil.org ＋ Impermanence https://tcosta.com/impermanence）
- **收藏日期**：2026-12-20

## 拆解內容

這張模式卡歸納自三份不同來源、共 6 張素材卡的共同捲動手法：不把頁面當成「滑到就播一次 fade-in」的靜態長條，而是把捲動位置當成即時進度條 `progress (0 → 1)`，連續驅動區塊的幾何形變、透視角度或圖層展開，讓滑鼠滾輪本身變成操控畫面的手把。

- **Attio Architecture（3 張來源卡）**：採「加長捲動跑道 ＋ 內部 `position: sticky` 畫布」的做法——首屏點陣畫布依捲動進度把散點收束成曲線（Hero Canvas）；中段等距圖層依捲動關鍵影格逐層拉開 Z 軸間距並套彈簧微調（Isometric Layers）；尾段道路由三次樣條與透視線框隨捲動朝消失點逐點變形（Outro Road）。
- **oiloil.org（1 張來源卡）**：採更輕量的「全頁多區塊各自算相對視窗進度」——不拉長跑道、不鎖定視窗，只用 `IntersectionObserver` 挑出視窗附近的 `.roll-band`，在進場前 30% 與離場後 30% 透過 `smoothstep` 驅動 CSS 3D `perspective(900px) rotateX()` 與軸心切換（4% / 96%），中間 40% 閱讀區保持完全水平，並在手機自動減半角度。
- **Impermanence（2 張來源卡，2026-12-24 加入）**：把捲動進度用在「文字消散」而不是區塊變形——引言第一行「The words are temporary.」先畫成貼圖，交給手寫 WebGL 片段著色器用雜訊捲曲化成煙，進度 `clamp((0.5 - 中心/vh) / 0.38)` 再以 `lerp 0.14` 平滑；另一句引言把會消失的字母拆成 `span`，縱向位移用局部進度的平方 `t²` 模擬重力掉落，掉完剩下 “what matters is what we feel.”。兩者都隨捲動位置即時變化，往回捲會倒帶。

## 通用版

依區塊在視窗中的相對位置算出標準化進度 `t ∈ [0, 1]`，用平滑曲線（`smoothstep` 或樣條插值）把 `t` 映射到幾何屬性（3D `rotateX/Y`、位移、圖層間距、Canvas 頂點座標或透明度），並以 `requestAnimationFrame` 節流與 `IntersectionObserver` 限定只計算視窗附近的元素。進度與動作可雙向可逆（往上捲自然倒帶）。

### 核心參數區間

| 參數 | 輕量翻頁型（如 oiloil） | 沉浸跑道型（如 Attio） |
| --- | --- | --- |
| 捲動空間 | 原始區塊高度（不鎖畫面） | 200–450vh 跑道 ＋ `sticky` 畫布 |
| 平正閱讀安全區 | 視窗中央 30%–70% 完全靜止 | 關鍵影格之間留緩衝停頓區 |
| 變形幅度（桌機／手機） | `rotateX -14°~+28°` ／ 手機 `-9°~+18°` | 依畫布比例縮放，手機減少粒子或改靜態圖層 |
| 效能與無障礙 | `IntersectionObserver` ＋ 數值快取 ＋ `prefers-reduced-motion` 歸零 | 離屏停 rAF ＋ `prefers-reduced-motion` 跳至終態 |

### 文字消散型（Impermanence）補充參數

| 參數 | 化煙（shader） | 逐字掉落（DOM） |
| --- | --- | --- |
| 捲動進度 | 段落中心從視窗 50% 到 12% | 段落中心從視窗 50% 到 20% |
| 平滑 | `lerp 0.14` 追進度 | 直接套用，逐字隨機延遲 0–0.55 |
| 變化屬性 | 取樣位移、擴散模糊、顏色轉冷灰、淡出 | `translate(drift·t, drop·t²)`、旋轉、透明度 `1 - t^1.6` |
| 保留部分 | 引言第二行不動 | 保留詞不動，剩下的字組成新句子 |

### 可以換

- 變形載體（純 CSS 3D 卡片區塊、SVG 線框、Canvas 2D 點陣或幾何層）。
- 驅動方式（原位進出視窗變形，或加長 `sticky` 跑道分鏡變形）。
- 變形屬性（翻頁傾角、圖層拉開、透視收束、縮放與輕微淡出）。
- 文字消散型的載體（shader 貼圖化煙、DOM 逐字掉落）與消散方式（飄散、掉落、淡出）。

### 不能動

- 必須「雙向可逆」，使用者往回捲時畫面要自然倒帶，不能卡在播完的狀態。
- 主要文字閱讀區必須保持水平清晰（`0deg`、`opacity: 1`），變形只發生在進出場或專設的視覺區；文字消散型只動引言或專設的句子，不動正文，而且消散後留下的字要仍可閱讀。
- 必須限定只更新視窗內外鄰近的元素，並在 `prefers-reduced-motion: reduce` 下直接呈現平正靜態版。
- 手機端必須收斂角度或簡化運算，避免捲動掉幀與視覺暈眩。

## 可直接用的東西

### 視窗相對進度 ＋ 雙向可逆變形骨架（JS）

```js
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = t => t * t * (3 - 2 * t);

function sectionProgress(el) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  // 0 = 剛從底部進場，0.5 = 居中，1 = 即將從頂部離場
  return clamp((vh - rect.top) / (vh + rect.height));
}

// 套用：中央 0.3..0.7 平正，兩端平滑翻折
function applyTilt(el) {
  const t = sectionProgress(el);
  const enter = smoothstep(clamp((0.3 - t) / 0.3));
  const leave = smoothstep(clamp((t - 0.7) / 0.3));
  el.style.setProperty("--roll-origin-y", enter > 0 ? "4%" : leave > 0 ? "96%" : "50%");
  el.style.setProperty("--roll-angle", `${(-14 * enter + 28 * leave).toFixed(2)}deg`);
}
```

## 適合用在哪

產品架構敘事頁、個人作品集卡片流、年度回顧專題、長篇品牌著陸頁，想讓使用者透過捲動本身感受到空間層次與節奏。

## 所屬模式卡

本卡即為模式卡（來源卡共 6 張：`2026-12-17-attio-architecture-hero-canvas`、`2026-12-17-attio-architecture-outro-road`、`2026-12-17-attio-architecture-isometric-layers`、`2026-12-20-oiloil-scroll-tilt-ui`、`2026-12-24-impermanence-shader-smoke-glow-texture`、`2026-12-24-impermanence-scroll-letter-fall-ui`）。

## 相關詞

- `scroll-linked-reveal`　捲動連動顯現
- `css-3d-transforms-perspective`　CSS 3D 變形與透視
- `intersection-observer`　交叉觀察器
- `smoothstep`　平滑階梯函數
- `scroll-driven-perspective-tilt`　捲動驅動透視翻頁
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `text-to-smoke`　文字化煙
- `scroll-falling-letters`　捲動逐字掉落
- `lerp`　線性插值

## 縮圖

assets/pattern-scroll-driven-transform.png（2×2 跨素材拼貼：Attio 捲動點陣、透視跑道、等距圖層 ＋ oiloil 捲動透視翻頁）
