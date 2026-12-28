# 手寫片段著色器：首屏藍色地平線光 × 引言文字化煙 × 玻璃寶石與景深球群

- **類別**：質感與手法
- **標籤**：手寫 shader、文字化煙、地平線光、顆粒去色帶、捲動可逆、確認取自程式
- **來源網址**：https://tcosta.com/impermanence
- **收藏日期**：2026-12-24

## 拆解內容

標註：所有公式與數值為**確認**，取自 `impermanence.astro_astro_type_script_index_0_lang.D_2Podft.js`、`Article.astro_astro_type_script_index_0_lang.Bv8xTXKf.js`、`trophy.DfWW4Oen.js`。

頁面沒有用 Three.js，直接用原生 WebGL 寫片段著色器，畫一張覆蓋畫面的大三角形（頂點 `[-1,-1, 3,-1, -1,3]`）。

### 首屏藍色地平線光（確認）

- 以地平線為基準算距離 `edge = uv.y - level`，上方用指數衰減疊三層：
  - 亮線 `exp(-above * 80)`，顏色 `vec3(0.75, 0.9, 1.0) * 0.7`
  - 近處光暈 `exp(-above * 9) * (0.55 + 0.75 * uneven)`，顏色 `vec3(0.12, 0.4, 1.0) * 0.4`
  - 遠處霧 `exp(-above * 2.8) * (0.55 + 0.6 * drift)`，顏色 `vec3(0.03, 0.1, 0.34) * 0.5`
- `uneven`、`drift` 是 4 層值雜訊（每層座標乘 2.03、權重乘 0.5），時間係數 `time * 0.04`，所以光慢慢流動。
- 地平線下方 `vec3(0.1, 0.3, 0.8) * exp(edge * 70) * 0.28`，很快暗掉。
- 四周徑向暗角 `1 - 0.94 * smoothstep(0.12, 1.0, length(...))`，頂部 `1 - smoothstep(0.55, 0.98, uv.y)` 漸暗。
- 去色帶顆粒：`(hash(gl_FragCoord.xy + fract(time)) - 0.5) / 140.0`。
- 原始碼註解寫明光要「Kept quiet: it is a place for the words to be in.」，光是文字的背景，不搶字。
- 載入後 `opacity` 以 `transition: opacity .9s` 淡入；WebGL 失敗或 context lost 時改用 CSS `radial-gradient(70% 46% at 50% 92%, #2864f04d, #0000 72%)`。

### 引言文字化煙（確認）

- 對象是引言第一行「The words are temporary.」（`data-smoke`），第二行「The feeling is what stays.」保留。
- 先用 Canvas 2D 以同樣字體把文字畫成貼圖（解析度倍率上限 2，四周留邊：左右 `1.2em`、上 `3.1em`、下 `0.5em`），上傳成 WebGL 貼圖，原文字改成透明。
- 每個位置的消散時機 `turn = 0.5 * layers(q * 2.4) + 0.42 * at.x`，所以左邊先散、右邊後散，而且不均勻。
- 消散程度 `far = clamp(gone * 1.95 - turn, 0, 1)`；取樣位置往上、略往左偏，再加雜訊捲動（`curl`、`sway`），做出煙往上升又被吹向右的感覺。
- 擴散：12 個取樣點以黃金角 `2.399963` 排開，半徑 `spread = far * 0.05`，取平均當模糊。
- 變稀：用 `smoothstep(0.24, 0.7, layers(...))` 做出煙絲，再 `1 - smoothstep(0.52, 1.0, far)` 淡到消失。
- 顏色從白轉冷灰 `vec3(0.74, 0.8, 0.9)`。
- 捲動進度 `gone = clamp((0.5 - 中心/vh) / 0.38)`，每幀 `m += (gone - m) * 0.14` 平滑追上；往回捲會倒帶。
- `IntersectionObserver`（`rootMargin: 300px 0px`）只在附近時繪製，`document.hidden` 時不畫。
- WebGL 不可用時改成透明度淡出、模糊最多 10px、上移 18px。
- `prefers-reduced-motion: reduce` 時不啟動。

### 其他 shader（確認）

- 第 15 張玻璃寶石：在 shader 裡做光線追蹤，紅光與藍光折射率略有不同，邊緣出現彩邊（色散）；每像素 4 條光線做反鋸齒；字母先轉成距離場貼圖再給厚度。
- 第 19 張球群：`gl.POINTS` 畫 46,000 顆（`≤860px` 為 26,000 顆），中段清晰、兩端失焦，帶景深模糊。

## 通用版

用一張全螢幕三角形跑片段著色器。光帶用「距離的指數衰減」疊出亮線、近光、遠霧三層，乘上多層值雜訊讓亮度不均勻、緩慢流動，四周加暗角把光收在中央，最後加微量顆粒避免深色漸層出現色帶。文字效果則先把文字畫成貼圖交給 shader，用「捲動進度＋時間」驅動消散：每個位置有自己的消散時機，取樣位置沿煙的方向偏移並被雜訊扭曲，再用多點取樣做擴散。進度反向就倒帶。

### 核心參數區間

| 參數 | 原作數值 | 建議調整區間 |
| --- | --- | --- |
| 光帶衰減係數 | 80／9／2.8 | 亮線 50–120、近光 6–14、遠霧 2–4 |
| 雜訊層數 | 4 | 3–5 |
| 時間係數 | 0.04 | 0.02–0.08（要慢） |
| 去色帶顆粒 | 1/140 | 1/255～1/100 |
| 化煙捲動區間 | 中心從 50% 到 12% 視窗高 | 視窗高的 25%–45% |
| 平滑係數 | lerp 0.14 | 0.08–0.2 |
| 擴散取樣數 | 12 | 8–16 |

### 可以換

- 光的顏色與位置（地平線可改成頂光、側光）。
- 煙的飄移方向、雜訊尺度、左右消散順序。
- 文字內容與字體。

### 不能動

- 光要克制，維持在文字後面當背景。
- 深色漸層要加顆粒，否則會看到色帶。
- 捲動效果要可逆，往回捲要能還原。
- 要準備 WebGL 不可用與 `prefers-reduced-motion` 的備援。

## 可直接用的東西

### 首屏地平線光（GLSL，摘自原始碼）

```glsl
float edge = uv.y - level;
float above = max(edge, 0.0);
float t = time * 0.04;
float uneven = layers(vec2(x * 1.4 + t, above * 2.6 - t * 1.6));
float drift = layers(vec2(x * 1.9 - t * 0.7, above * 1.2 + 3.0));
float line = exp(-above * 80.0);
float near = exp(-above * 9.0) * (0.55 + 0.75 * uneven);
float far = exp(-above * 2.8) * (0.55 + 0.6 * drift);
vec3 lit = vec3(0.75, 0.9, 1.0) * line * 0.7 + vec3(0.12, 0.4, 1.0) * near * 0.4 + vec3(0.03, 0.1, 0.34) * far * 0.5;
color += (hash(gl_FragCoord.xy + fract(time)) - 0.5) / 140.0;
```

### 文字化煙的消散時機與捲動進度（摘自原始碼）

```glsl
float turn = 0.5 * layers(q * 2.4) + 0.42 * at.x;   // 左邊先散
float far = clamp(gone * 1.95 - turn, 0.0, 1.0);
```

```js
// 捲動進度：元素中心從視窗 50% 移到 12% 之間，0 → 1
const gone = Math.min(1, Math.max(0, (0.5 - (rect.top + rect.height / 2) / innerHeight) / 0.38));
m += (gone - m) * 0.14;
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：原生 WebGL 手寫片段著色器，沒有用 Three.js；文字化煙先用 Canvas 2D 把文字畫成貼圖再上傳；另有玻璃寶石的光線追蹤著色器。頁面腳本檔名顯示為 Astro 產生（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。著色器可寫在頁內；原作已備好 WebGL 失敗時的 CSS 漸層備援，文字化煙失敗時改成淡出、模糊與上移。
- **純 HTML + CSS + JS 低耗能遷移**：原生 WebGL 加 Canvas 2D 貼圖即可；用 IntersectionObserver 只在附近繪製、document.hidden 時不畫。之後放進 React／Next.js 也只是把初始化移到掛載後。

## 適合用在哪

深色首屏的氛圍光、引言或段落的消散轉場、章節之間的動態背景、產品發表頁的視覺段落。

## 所屬模式卡

- `handwritten-fragment-shader-texture`　手寫片段著色器的程式化畫面
- `scroll-driven-section-transform-ui`　捲動位置驅動的區塊變形（文字消散型）

## 相關詞

- `webgl`　WebGL
- `fragment-shader`　片段著色器
- `value-noise`　值雜訊
- `fbm`　分形布朗運動
- `dithering`　抖動
- `vignette`　暗角
- `canvas-2d`　Canvas 2D
- `text-to-smoke`　文字化煙
- `exponential-falloff-glow`　指數衰減光暈
- `golden-angle-sampling`　黃金角取樣
- `ray-traced-glass-dispersion`　光線追蹤玻璃與色散
- `depth-of-field`　景深模糊
- `gl-points`　WebGL 點精靈
- `scroll-linked-reveal`　捲動連動顯現
- `lerp`　線性插值
- `intersection-observer`　交叉觀察器
- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `mutation-observer`　變動觀察器
- `kinetic-typography`　動能文字

## 縮圖

assets/2026-12-24-impermanence-shader-smoke-glow-texture.png（引言「The words are temporary.」隨捲動化成煙的連續畫面）
