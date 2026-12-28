# 捲動透視翻頁變形（原生 rAF ＋ CSS 3D rotateX）

- **類別**：UI 元件與動態
- **標籤**：捲動變形、3D 透視、翻頁感、smoothstep、零套件、確認取自程式
- **來源網址**：https://www.oiloil.org
- **收藏日期**：2026-12-20

## 拆解內容

標註：確認，所有公式與數值取自 `684-2a599787e13dd047.js` 與 `9c1ceec4ce7ae3dd.css`。

整頁每一個大區塊（Hero、分頁列、每張作品／文章卡、關於我、交流、頁尾）都加上 `.roll-band`，不靠 GSAP 或 ScrollTrigger，只用原生 `scroll` ＋ `requestAnimationFrame` ＋ `IntersectionObserver`（`rootMargin: "100% 0px 100% 0px"`）就能在進出視窗時呈現柔和的紙頁翻折透視感：

- **視窗三段區間**：每個區塊計算自己在視窗中的標準化位置 `local`（0 到 1）。中間段 `0.3 ~ 0.7` 完全平正（`0deg`、`opacity: 1`），保證閱讀區絕不歪斜。
- **smoothstep 進出場權重**：下方進場 `r = smoothstep(clamp((0.3 - local) / 0.3))`；上方離場 `o = smoothstep(clamp((local - 0.7) / 0.3))`。
- **動態變形軸心**：進場時 `--roll-origin-y: 4%`（貼近上緣往下翻開），離場時 `96%`（貼近下緣往後仰退），中間為 `50%`。
- **精確角度與雙端收斂**：套用 `perspective(900px)`，桌機角度 `-(14 * r) + 28 * o`（進場 `-14°`、離場 `+28°`）；手機自動切換為 `--roll-angle-mobile`，收斂到 `-(9 * r) + 18 * o`（`-9° ~ +18°`）。同步搭配位移 `6 * r - 10 * o` px 與透明度 `1 - 0.1 * r - 0.14 * o`。
- **效能保護**：僅對視窗附近的區塊加上 `.is-scroll-active` 才開啟 `will-change: transform, opacity`，並快取前一次寫入的 CSS 變數值，沒變就不碰 DOM；`prefers-reduced-motion: reduce` 直接設 `transform: none !important; opacity: 1 !important`。
- **配套進度條與滾輪數字**：桌機左側固定 120px 垂直進度線，底部百分比用 Web Animations API（`240ms cubic-bezier(.19,1,.22,1)`）平滑更新；章節大編號用 `.reel-number`（`perspective: 700px`、`translateY(115%) rotateX(-42deg)` 翻出）。

## 通用版

把長頁面切塊，讓每個區塊在「進入視窗前 30%」與「離開視窗後 30%」才套用小角度 3D `rotateX` 傾斜與微淡出，中間 40% 的主要閱讀區保持完全水平清晰。變形公式由 `smoothstep` 驅動，軸心隨進出場自動切到上緣或下緣，並對手機減半角度避免暈眩。

### 核心參數區間

| 參數 | 原作數值（桌機／手機） | 建議調整區間 |
| --- | --- | --- |
| 透視距離（perspective） | 900px | 700–1200px（越小透視越誇張） |
| 下方進場角 | -14° ／ -9° | -8° ~ -18° |
| 上方離場角 | +28° ／ +18° | +15° ~ +32° |
| 中央平正閱讀區 | 視窗 30%–70% | 至少保留 35% 以上完全平正 |
| 軸心切換 | 進 4%／中 50%／出 96% | 進 0–10%、出 90–100% |

### 可以換

- 進出場角度大小、位移量、淡出幅度（可改成只傾不淡，或帶微幅 scale）。
- 適用對象（作品卡片、文章列表、履歷時間軸、產品特色分段）。
- 雙端斷點寬度（原作 760px）。

### 不能動

- 中央閱讀區必須保持 `0deg` 與 `opacity: 1`，不能讓使用者一直看歪掉的文字。
- 必須依進場／離場切換 `transform-origin`，否則翻頁的紙張鉸鏈感會消失。
- 必須搭配 `IntersectionObserver` 只更新視窗附近元素，並提供 `prefers-reduced-motion` 歸零。

## 可直接用的東西

### 捲動透視 CSS 與核心計算（可直接複製）

```css
.roll-band {
  --roll-y: 0px; --roll-angle: 0deg; --roll-angle-mobile: 0deg;
  --roll-opacity: 1; --roll-origin-y: 50%;
  transform: perspective(900px) translate3d(0, var(--roll-y), 0) rotateX(var(--roll-angle));
  transform-origin: 50% var(--roll-origin-y);
  opacity: var(--roll-opacity);
}
.roll-band.is-scroll-active { will-change: transform, opacity; }
@media (max-width: 760px) {
  .roll-band { transform: perspective(900px) translate3d(0, var(--roll-y), 0) rotateX(var(--roll-angle-mobile)); }
}
@media (prefers-reduced-motion: reduce) {
  .roll-band { transform: none !important; opacity: 1 !important; }
}
```

```js
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = t => t * t * (3 - 2 * t);
function updateRollBand(el, local /* 0..1 視窗相對進度 */) {
  const r = smoothstep(clamp((0.3 - local) / 0.3));
  const o = smoothstep(clamp((local - 0.7) / 0.3));
  el.style.setProperty("--roll-origin-y", r > 0 ? "4%" : o > 0 ? "96%" : "50%");
  el.style.setProperty("--roll-angle", `${(-14 * r + 28 * o).toFixed(2)}deg`);
  el.style.setProperty("--roll-angle-mobile", `${(-9 * r + 18 * o).toFixed(2)}deg`);
  el.style.setProperty("--roll-y", `${(6 * r - 10 * o).toFixed(1)}px`);
  el.style.setProperty("--roll-opacity", (1 - 0.1 * r - 0.14 * o).toFixed(3));
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：原生 scroll ＋ requestAnimationFrame ＋ IntersectionObserver，搭配 CSS 3D rotateX 與 CSS 變數；不靠 GSAP 或 ScrollTrigger（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不需外部資產或套件。
- **純 HTML + CSS + JS 低耗能遷移**：就是原生做法。只對視窗附近的區塊開 will-change，值沒變就不寫 DOM；prefers-reduced-motion 時取消變形。

## 適合用在哪

個人作品集長頁、產品卡片牆、專題敘事頁、部落格精選列表，想增加「實體翻頁手感」但不想引入大型動畫套件的專案。

## 所屬模式卡

`scroll-driven-section-transform-ui`（捲動位置驅動的區塊變形）

## 相關詞

- `scroll-linked-reveal`　捲動連動顯現
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `css-3d-transforms-perspective`　CSS 3D 變形與透視
- `intersection-observer`　交叉觀察器
- `smoothstep`　平滑階梯函數
- `scroll-driven-perspective-tilt`　捲動驅動透視翻頁
- `web-animations-api`　網頁動畫 API
- `reel-counter-flip`　滾輪數字翻轉進場

## 縮圖

assets/2026-12-20-oiloil-scroll-tilt.png
