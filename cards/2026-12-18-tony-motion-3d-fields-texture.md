# 互動式 3D 場域與材質變形組

- **類別**：質感與手法
- **標籤**：3D互動、線框地形、點陣流體、波浪翻轉、彈性緞帶、玻璃球
- **來源網址**：https://x.com/tony010902/status/2133825744476545280
- **收藏日期**：2026-12-18

## 拆解內容

這組收錄影片前半段 6 個以 WebGL／3D 幾何與場域力為主角的互動畫布（無原始碼，以下技術與材質細節皆標推測）：

- **#1 復古合成波 3D 線框山景視差卡（00:00–00:03）**：深紫星空與橫條切紋落日配霓虹紫 3D 線框山谷；游標移動時整片場景做即時 3D 透視傾斜與微幅視差偏移，畫布上的控制小標籤延遲尾隨。
- **#2 3D 幾何角錐波浪格網（00:03–00:09）**：滿版規則矩陣排列的立體折紙角錐，色盤由左上深紫藍漸層過渡到右下粉、紅、橘、螢光黃；游標掃過時鄰近角錐逐一繞軸翻轉，形成連鎖波紋與光面閃動。
- **#4 3D 螢光點陣流體地形（00:17–00:21）**：深藍黑底上，數千顆螢光綠黃點陣排成同心起伏地形；游標滑過時周圍點群如液體表面被排斥壓凹，並帶波浪回彈起伏。
- **#5 3D 螺旋貝殼形變體（00:21–00:24）**：乾淨淺灰底上單一紫粉啞光螺紋 3D 曲面，隨游標移動流暢扭轉、展開與平滑幾何形變。
- **#9 3D 彈性紅色無限緞帶（00:30–00:35）**：細顆粒米白紙紋底配一條亮紅啞光 3D 莫比烏斯無限緞帶；拖曳時像厚實橡皮筋彈性拉伸扭轉，放開後帶阻尼彈回原形。
- **#13 多狀態聲波玻璃球＋膠囊切換器（00:43–00:48）**：中央一顆半透明虹彩 3D 玻璃球，底部配黑色聲波膠囊切換器（`Pulse`／`Rush`／`Muted`／`Soft`）；點擊球體發散同心波紋，切換模式時球內虹彩色調、折射波動與底部聲波條頻率同步改變。

### 取樣主色（由影片畫面取樣）

- `#1a0b2e`　合成波夜空深紫（取樣）
- `#a855f7`　霓虹線框紫（取樣）
- `#84cc16`　螢光點陣地形黃綠（取樣）
- `#e11d48`　啞光彈性緞帶正紅（取樣）
- `#f3efe6`　米白微顆粒紙紋底（取樣）

## 通用版

以「大量重複微幾何（角錐／點陣／線框）」或「單一連續 3D 曲面（緞帶／玻璃球／螺殼）」作為畫面唯一主角，把游標座標映射成場域力（距離衰減的翻轉波、排斥凹陷、扭轉拉力或視角傾角），背景則刻意壓低干擾（純深黑或米白微紙紋），把全部視覺張力留給光影與動態傳導。

### 可以換

- 幾何載體（角錐、立方體、粒子點陣、緞帶、球體、線框地形）。
- 材質與色盤（霓虹漸層、單色啞光、半透明虹彩玻璃、螢光點光）。
- 驅動輸入（游標座標、拖曳向量、音訊音量或預設模式切換器）。

### 不能動

- 互動反應必須有「鄰近傳導（距離衰減）」或「彈性回位阻尼」，不能只是硬切角度或突兀跳變。
- 畫面構圖維持單一主角＋乾淨留白底，避免在 3D 畫布上疊滿雜亂文字。
- 光影明暗需隨變形即時重算，立體感才成立。

## 可直接用的東西

### 場域距離衰減公式（Three.js / Shader 通用推測骨架）

```glsl
// 在 vertex shader 中依游標距離壓出流體凹陷或波紋（推測）
uniform vec2 uPointer; // 歸一化到 [-1, 1]
uniform float uTime;
varying float vInfluence;

void main() {
  vec3 pos = position;
  float dist = distance(pos.xy, uPointer * 3.0);
  float influence = exp(-dist * dist * 1.4); // 高斯衰減，讓影響平滑傳導
  pos.z -= influence * 0.65;
  pos.z += sin(dist * 5.0 - uTime * 4.0) * influence * 0.12;
  vInfluence = influence;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

### 生圖／概念探索英文關鍵詞參考

```text
interactive 3D generative field, matte red mobius ribbon on warm off-white textured paper, soft studio lighting, smooth organic deformation, clean minimal composition
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：來源是 X 貼文影片，沒有原始碼；畫面是 3D 幾何、點陣與曲面隨游標變形，卡片將其描述為 WebGL／3D 幾何，但無法確認用的是 Three.js 或其他框架（推測）。
- **單頁 HTML（GitHub Pages）可行性**：單頁加 CDN 可行（推測）：若採用 3D 函式庫，可用 CDN 載入；也可以手寫 WebGL。需注意行動裝置效能。
- **純 HTML + CSS + JS 低耗能遷移**：點陣地形這類可用原生 Canvas 2D 畫點並依游標距離位移，成本較低；需要真實光影的曲面才考慮手寫 WebGL 或 3D 函式庫。本卡附的距離衰減公式可直接放進頂點著色器（推測骨架）。

## 適合用在哪

品牌首頁 Hero 互動背景、AI 語音／音訊助理狀態球、創意開發者作品集、科技產品視覺展示區。

## 所屬模式卡

- `pointer-proximity-attraction-ui`　游標感應與磁吸互動

## 相關詞

- `webgl`　WebGL
- `fragment-shader`　片段著色器
- `threejs-r3f`　Three.js／React Three Fiber
- `perspective-wireframe-grid`　透視線框網格
- `dot-matrix-ascii-art`　點陣／字元圖
- `glassmorphism`　玻璃擬態
- `proximity-field`　游標近距離感應場
- `synthwave-retro-grid`　合成波復古線框風
- `cloth-mesh-deformation`　網格變形與撕裂物理

## 縮圖

assets/2026-12-18-tony-motion-3d-fields.png（2×2 拼貼：合成波線框山、角錐波浪格網、螢光點陣流體、彈性紅緞帶）
