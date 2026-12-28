# 游標光學鏡與遮罩還原組

- **類別**：質感與手法
- **標籤**：放大鏡、像素還原、光學折射、游標遮罩、柔焦
- **來源網址**：https://x.com/tony010902/status/2133825744476545280
- **收藏日期**：2026-12-18

## 拆解內容

這組收錄影片中 3 個利用游標作為「局部視覺窺鏡」的互動手法（無原始碼，以下皆為畫面推測）：

- **#6 花卉柔焦模糊互動（00:24–00:26）**：米白畫布上的橘紅與粉紅花卉圖像，整體帶有如水彩暈開的柔焦模糊與微幅晃動，隨游標移動局部清晰或產生位移波動（推測使用 CSS filter blur 或 SVG feDisplacementMap 驅動）。
- **#7 圓形像素還原鏡（00:26–00:27）**：人像整張經過重度馬賽克像素化處理（約 24–32px 粗格），滑鼠拖曳一個帶細白亮邊的圓形遮罩滑過畫面時，圓內瞬間還原成高解析度清晰原圖，圓外維持粗像素，製造強烈的「撥霧見真」對比。
- **#12 光學折射圓形放大鏡（00:40–00:43）**：實景攝影卡片（Amalfi 海岸，左下角配白色斜體襯線標題）上拖曳半透明圓形玻璃鏡；鏡內畫面放大約 1.15–1.3×，且靠近圓周處帶有微幅凸透鏡折射扭曲、內緣細白高光與柔和外陰影（推測以 WebGL fragment shader 或 SVG `feDisplacementMap` 實作）。

### 取樣主色（由影片畫面取樣）

- `#2e6e8e`　海岸深藍海面（取樣）
- `#d49a6a`　暖陽岩壁與膚色調（取樣）
- `#1c2833`　暗部陰影基準（取樣）
- `#f8f9fa`　卡片外框淺白底（取樣）

## 通用版

同一張主視覺準備兩層疊合：底層為「處理態（重度像素化、高斯模糊或原倍率）」，頂層為「清晰態或放大折射態」，再用跟隨游標座標的圓形 `clip-path`／`mask`（或著色器半徑遮罩）只露出頂層局部；圓形邊緣加上 1px 半透明白高光環，讓使用者一眼辨識這是可移動的光學鏡。

### 可以換

- 底層與頂層的視覺落差類型（像素↔清晰、黑白↔彩色、線稿↔完稿、1×↔1.3× 放大）。
- 遮罩形狀與半徑（常見直徑 120–220px，也可換成膠囊或方框）。
- 是否搭配游標慣性緩動（lerp 0.12–0.2 讓鏡片帶微幅重量感）。

### 不能動

- 遮罩內部與外部必須存在明顯的解析度、倍率或色彩落差，否則互動感會消失。
- 鏡片邊緣必須有一條細亮框或微陰影界定輪廓，不能完全無邊界。
- 游標離開畫布時要有平滑收合或停駐狀態，避免畫面卡在半截。

## 可直接用的東西

### 雙層圖圓形遮罩還原 CSS 骨架（推測實作）

```css
.lens-stage {
  position: relative;
  overflow: hidden;
  --mx: 50%;
  --my: 50%;
  --r: 96px;
}
.lens-stage .layer-pixelated {
  width: 100%;
  display: block;
  image-rendering: pixelated; /* 放小圖再拉大即可得到硬邊馬賽克 */
}
.lens-stage .layer-clear {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  clip-path: circle(var(--r) at var(--mx) var(--my));
}
.lens-ring {
  position: absolute;
  left: var(--mx);
  top: var(--my);
  width: calc(var(--r) * 2);
  height: calc(var(--r) * 2);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.78);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18), inset 0 0 12px rgba(255, 255, 255, 0.25);
  pointer-events: none;
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：來源是 X 貼文影片，沒有原始碼；卡片推測柔焦可能用 CSS filter blur 或 SVG feDisplacementMap，折射放大鏡推測可能用 WebGL 片段著色器或 SVG feDisplacementMap（推測）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行（推測），但需要準備圖片：像素還原鏡要同一張圖的像素版與清晰版，或用 CSS 把小圖放大。
- **純 HTML + CSS + JS 低耗能遷移**：本卡附的雙層圖加圓形 clip-path 骨架是純 CSS 加少量 JS 更新 --mx、--my；邊緣折射可先省略，或之後再用 SVG 濾鏡補強（推測實作）。

## 適合用在哪

攝影作品集、商品材質細節檢視、設計前後對照（Before／After）、創意首頁 Hero 視覺彩蛋、隱私打碼／解密互動。

## 所屬模式卡

- `pointer-proximity-attraction-ui`　游標感應與磁吸互動

## 相關詞

- `pointer-follow`　跟隨游標
- `fragment-shader`　片段著色器
- `svg-displacement-filter`　SVG 位移濾鏡
- `css-clip-path-mask`　CSS 遮罩與裁切
- `pixelation-reveal`　像素化還原遮罩
- `optical-refraction`　光學玻璃折射

## 縮圖

assets/2026-12-18-tony-motion-optical-lens.png（雙拼：左側圓形像素還原鏡、右側 Amalfi 海岸光學折射放大鏡）
