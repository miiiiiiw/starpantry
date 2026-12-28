# 弧形接縫換張＋雙眼自訂游標＋像素軌跡

- **類別**：UI 元件與動態
- **標籤**：弧形接縫、換張過場、自訂游標、像素軌跡、動態模糊、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：時間、緩動、著色器算式與游標 CSS 為**確認**，取自 `photosApp-DFKUV-0p.js`、`Scene-DDCPQg3z.js` 與 `photos-CnMw6uOI.css`；標「推測」的是看截圖判斷。

### 換張（確認）

- 滾輪、拖曳、左右方向鍵都能換張；方向鍵長按重複時，間隔小於 800ms 的會被忽略。
- 預設 `stepStyle = 3`；著色器註解把弧形接縫稱為「the curved seam (Flick …)」。
- 時間：`stepStyle > 0` 時 0.85 秒（`Yt = 0.85`），否則 0.8 秒；進度 tween 用 `ease: none`，再由曲線函數重新映射。
- 位移曲線：GSAP CustomEase `step-blend`，參數 `0.2,0.1,0.25,1`。
- 弧形接縫：`seamX = uSeam + uSeamCurve * (1.0 - v * v)`，`v` 是縱向位置，接縫中間比兩端凸出。
- 接縫附近的彎曲：`k = exp(-pow((vScreen.x - uSeam) / 40.0, 2.0)) * uSeamAmt`，在接縫左右約 40px 內側向位移並做色彩分離；弧形換張時彎曲與色彩分離跟著弧線走。
- 上層照片的切邊在 1px 內柔化。
- 畫面（推測，看 `desk_step_crop.png`）：換張中接縫呈弧形，舊照片帶模糊。

### 自訂游標（確認，CSS 與 DOM）

- `.v3-pointer` 是跟隨游標的小元件，內有兩隻眼睛（`.v3-pointer-eyes`）、箭頭與編號，例如下一張「02」、往回「48」。
- 字級 12px，`font-variant-numeric: tabular-nums`。
- 往前與往回是兩個面：`data-dir="on"` 時往回面 `opacity: 0; translate: 10px`，`data-dir="back"` 時往前面 `translate: -10px`，過渡 0.22 秒。
- 長按時游標隱藏（`.v3-pointer[data-hold] { opacity: 0 }`）。

### 像素軌跡（確認，著色器）

- 簡介頁人像：「the pixel trail: how strongly the recent pointer passes reach this square … a square drops to a coarse block once that passes its own threshold, so the trail's edge crumbles」。
- 以 12px 方格計算，`reach = max(reach, exp(-dot(q, q) / 2600.0) * t.z)`，每格門檻 `0.18 + hash * 0.6`，所以邊緣碎裂。
- 「the strongest reach pixelates in 24 px blocks, the rest in 12」；被選中的塊「prints in the page's lime: its shadows near-black, its lights acid」。
- 主照片上的游標軌跡有 Random、Off、Prism、Soft、Comet、Tight 幾種，預設索引 2 即 Prism；主照片軌跡的實際外觀未在截圖中確認。

## 通用版

兩張影像之間的切換，不用直線推走，而是用一條會彎的接縫推進：接縫位置加上 `curve * (1 - v²)`，中間凸出。變形只集中在接縫附近約 40px，做側向彎曲與輕微色彩分離，其餘畫面保持穩定。時間約 0.85 秒，用前段慢、後段快再收的自訂曲線。游標本身兼任導覽提示：顯示方向箭頭與下一張編號，方向改變時兩個面互換。指標經過特定圖像時，留下會碎裂邊緣的粗像素軌跡，並用強調色重新上色。

### 可以換

- 弧度大小與彎曲方向。
- 時間（0.6–1.0 秒）與緩動曲線。
- 游標造型與顯示的資訊。
- 軌跡的格子大小與上色。

### 不能動

- 接縫要彎，才有底片或紙張被拉過的感覺。
- 彎曲與色彩分離只在接縫附近。
- 連續操作時動畫要能接續，不能卡住。

## 可直接用的東西

```glsl
// 弧形接縫：v 為縱向座標 -1…1
float seamX = uSeam + uSeamCurve * (1.0 - v * v);
// 接縫附近的側向彎曲
float k = exp(-pow((vScreen.x - uSeam) / 40.0, 2.0)) * uSeamAmt;
```

```js
// GSAP CustomEase：換張位移曲線，時間 0.85 秒
const stepBlend = CustomEase.create("step-blend", "0.2,0.1,0.25,1");
```

```css
.pointer-face { font-size: 12px; font-variant-numeric: tabular-nums;
  transition: opacity .22s cubic-bezier(.22, 1, .36, 1), translate .22s cubic-bezier(.22, 1, .36, 1); }
.pointer[data-dir="on"] .pointer-back { opacity: 0; translate: 10px; }
.pointer[data-dir="back"] .pointer-on { opacity: 0; translate: -10px; }
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：換張弧形接縫與像素軌跡由片段著色器繪製；位移曲線用 GSAP CustomEase step-blend（0.2,0.1,0.25,1），時間 0.85 秒；自訂游標是 CSS 與 DOM（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：單頁加 CDN 可行：GSAP 可從 CDN 載入；也可以不用 GSAP，改用自訂曲線函數。照片本身是外部圖片資產。
- **純 HTML + CSS + JS 低耗能遷移**：進度用 requestAnimationFrame 從 0 推到 1，再用 cubic-bezier 對應的曲線函數重新映射，就能取代 GSAP CustomEase；接縫效果用手寫 WebGL 片段著色器。游標跟隨與方向切換用 DOM 加 CSS transition。

## 適合用在哪

作品輪播、影像型幻燈片、作品集導覽、相簿瀏覽。

## 所屬模式卡

無

## 相關詞

- `curved-seam-transition`　弧形接縫轉場
- `custom-cursor`　自訂游標
- `pointer-follow`　跟隨游標
- `pixel-trail`　像素軌跡
- `motion-blur`　運動模糊
- `gsap`　GSAP
- `tabular-nums`　等寬數字
- `halftone`　半色調網點

## 縮圖

assets/2026-12-25-val-dorcia-curved-step-cursor-ui.png（換張過程連續畫面：弧形接縫與模糊的舊照片）
