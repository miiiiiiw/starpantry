# 手寫片段著色器的程式化畫面（模式卡）

- **類別**：質感與手法
- **標籤**：模式卡、WebGL、片段著色器、程式化紋理、雜訊、動態背景、去色帶顆粒
- **來源網址**：跨素材歸納（流體分形動態背景 ＋ Impermanence https://tcosta.com/impermanence）
- **收藏日期**：2026-12-24

## 拆解內容

這張模式卡歸納自兩份不同來源、共 2 張素材卡的共同做法：不靠 Three.js 等 3D 框架，直接用原生 WebGL 寫片段著色器，在一張蓋滿畫面的大三角形上，用雜訊疊層即時算出流動的畫面。

- **流體分形動態背景（`2026-12-10-fluid-fractal-texture`）**：用 4 層 fBm 的旋度當流速場，半拉格朗日平流加上乒乓緩衝，顏色每幀被拉回一張 domain-warped 雜訊色圖；模擬在低解析度跑再平滑放大，顯示層加高光、暗角與約 ±1/256 的抖動去色帶。
- **Impermanence（`2026-12-24-impermanence-shader-smoke-glow-texture`）**：首屏藍色地平線用指數衰減疊出亮線、近光、遠霧三層，乘上 4 層值雜訊讓亮度不均勻、以時間係數 0.04 緩慢流動，四周加暗角，最後加 `/140` 的顆粒去色帶；引言文字先用 Canvas 2D 畫成貼圖，再由片段著色器依捲動進度用雜訊捲曲化成煙。

## 通用版

建立 WebGL 環境，畫一張覆蓋整個畫布的大三角形，所有畫面都在片段著色器裡逐像素計算。用 3–5 層值雜訊（每層座標約乘 2、權重乘 0.5）產生不均勻與流動；用距離函數（指數衰減、旋度流場、域扭曲）決定形狀；時間係數壓低，讓畫面慢慢動。深色漸層在輸出前加微量隨機顆粒，避免色帶。用 `requestAnimationFrame` 驅動，離開視窗或分頁隱藏時停止；準備 WebGL 不可用時的 CSS 或靜態備援，並尊重 `prefers-reduced-motion`。

### 核心參數區間

| 參數 | 流體分形背景 | Impermanence |
| --- | --- | --- |
| 雜訊層數 | 4 層 fBm | 4 層值雜訊 |
| 時間係數 | 約 0.035 | 0.04（地平線）、煙的時間項 0.05–0.21 |
| 去色帶顆粒 | 約 ±1/256 | 1/140 |
| 解析度 | 模擬寬 112–288px 再放大，倍率上限 2 | `devicePixelRatio` 上限 2 |
| 備援 | 暫停／靜態畫面、品質分級 | CSS 放射漸層、模糊淡出 |

### 可以換

- 畫面內容（流體、光帶、煙、霧、雲）。
- 色票與明暗。
- 雜訊種類（值雜訊、梯度雜訊）與層數。
- 驅動來源（時間、游標、捲動進度）。

### 不能動

- 畫面要由程式即時計算，保留雜訊帶來的不規則，不能變成規律的重複圖樣。
- 流動要慢，太快會失去質感。
- 深色漸層要加去色帶顆粒。
- 要在不可見時停止繪製，並準備不支援 WebGL 與減少動態的備援。

## 可直接用的東西

### 原生 WebGL 全螢幕三角形骨架（概念）

```js
const gl = canvas.getContext("webgl", { antialias: false, depth: false, alpha: true });
// 頂點：一個蓋滿裁切空間的大三角形
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
function frame(t) {
  gl.uniform1f(uTime, t / 1000);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  requestAnimationFrame(frame);
}
```

### 4 層值雜訊（GLSL，兩份素材寫法相近）

```glsl
float layers(vec2 p) {
  float sum = 0.0, weight = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += weight * noise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    weight *= 0.5;
  }
  return sum;
}
```

## 適合用在哪

首頁或登入頁的動態背景、深色首屏氛圍光、文字消散轉場、專輯或活動封面頁。

## 所屬模式卡

本卡即為模式卡（來源卡共 2 張：`2026-12-10-fluid-fractal-texture`、`2026-12-24-impermanence-shader-smoke-glow-texture`）。

## 相關詞

- `webgl`　WebGL
- `fragment-shader`　片段著色器
- `value-noise`　值雜訊
- `fbm`　分形布朗運動
- `dithering`　抖動
- `vignette`　暗角
- `text-to-smoke`　文字化煙
- `exponential-falloff-glow`　指數衰減光暈

## 縮圖

assets/pattern-handwritten-fragment-shader.png（左右並排：流體分形動態背景 ＋ Impermanence 引言化煙序列）
