# 擬物觸感與物理拆封組

- **類別**：UI 元件與動態
- **標籤**：擬物觸感、分層視差、撕開互動、抽拉卡片、路徑動畫
- **來源網址**：https://x.com/tony010902/status/2133825744476545280
- **收藏日期**：2026-12-18

## 拆解內容

這組收錄影片中 4 個借用真實物件手感與拆封動作的互動元件（無原始碼，以下技術與實作方式皆標推測）：

- **#11 分層 3D 視差復古郵票（00:37–00:40）**：深墨綠底齒孔復古郵票，hover 時整張郵票略微浮起、邊緣投射立體陰影，內部的遠山、紅日、飛鳥與黑色圓形郵戳沿不同 Z 軸高度（`translateZ`）以不同速率位移，像立體紙雕般展開景深。
- **#14 黑膠抽拉音樂卡 Loose Forms（00:48–00:50）**：白底圓角卡片上放黑白專輯封面與右下小頭像群；滑鼠按住或 hover 拖曳時，黑色唱片從封面右側平滑抽出，帶出唱片紋理與中央編號 `01` 標籤。
- **#16 航線動畫登機證 HND Tokyo（00:51–00:52）**：俐落白底虛線撕孔登機證版型，頂部 `HND` 與出發日期資訊旁，一架極簡黑色小飛機沿弧形虛線航道平滑飛向右側（推測 SVG `offset-path` 或 `stroke-dashoffset` 驅動）。
- **#25 可撕開 3D 鋁箔零食袋 MIMO（01:03–01:07）**：壓軸亮點。紫黃亮面皺褶鋁箔盲袋配左上黃色雙向箭頭拉條與「Rip it open!」標語；按住向右拖拉時，袋頂沿游標路徑即時撕出鋸齒裂口、袋身鋁箔同步產生 3D 起皺變形，完全撕開後 3D 兔子角色、彩色甜甜圈與彩紙帶重力碰撞從袋口彈出（推測以 WebGL／Three.js 網格頂點變形＋2D／3D 物理引擎完成）。

### 取樣主色（由影片畫面取樣）

- `#2d5244`　復古郵票深墨綠底（取樣）
- `#e63928`　郵票紅日強調色（取樣）
- `#7c3aed`　MIMO 鋁箔袋亮紫（取樣）
- `#facc15`　鋁箔袋拉條與標題亮黃（取樣）
- `#f8f9fb`　登機證與黑膠卡潔白底（取樣）

## 通用版

把原本平面的「查看詳情、切換狀態、開啟獎勵或進度提示」，轉譯成對應實體物件的熟悉手勢：郵票做 hover Z 軸分層景深、唱片做橫向抽出、登機證做沿虛線路徑移動、禮包做橫拉撕裂＋驚喜彈出。重點在於「材質線索（齒孔、皺褶光澤、投射陰影）」與「手勢物理」互相呼應，讓操作本身就帶來愉悅感。

### 可以換

- 實體物件隱喻（信封、膠捲、卡帶、刮刮樂、撕頁月曆、扭蛋、盲盒）。
- 視覺風格（復古紙感、極簡黑白攝影、高飽和潮玩 3D）。
- 觸發手勢（hover 傾斜、橫拉抽屜、按住滑動解鎖）。

### 不能動

- 材質細節（例如齒孔邊緣、唱片圓弧光澤、撕裂鋸齒與皺褶陰影）必須對齊手勢方向與物理狀態，不能只有平面滑動卻號稱擬物。
- 操作門檻必須一眼看懂（明確拉條、手勢游標、方向箭頭提示）。
- 拆封或展開結束時要有明確的「釋放回饋」（彈出物、回彈停駐或狀態定格）。

## 可直接用的東西

### 郵票多層 Z 軸視差 CSS 骨架（推測實作）

```css
.stamp-scene {
  perspective: 900px;
}
.stamp-card {
  transform-style: preserve-3d;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease;
}
.stamp-card:hover {
  transform: rotateX(var(--rx, 6deg)) rotateY(var(--ry, -8deg)) translateY(-6px);
  box-shadow: 0 22px 40px rgba(0, 0, 0, 0.24);
}
.stamp-layer-bg    { transform: translateZ(0px); }
.stamp-layer-sun   { transform: translateZ(18px); }
.stamp-layer-mount { transform: translateZ(34px); }
.stamp-layer-mark  { transform: translateZ(52px); } /* 郵戳浮在最上層 */
```

### 登機證弧線路徑飛行 CSS（推測實作）

```css
.plane {
  offset-path: path("M 0 28 Q 70 -8 140 16");
  offset-rotate: auto;
  animation: fly 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes fly {
  0%   { offset-distance: 0%;   opacity: 0; }
  15%  { opacity: 1; }
  85%  { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：來源是 X 貼文影片，沒有原始碼，無法確認框架；郵票分層、黑膠抽出、登機證航線看起來可用 CSS 3D 與路徑動畫，鋁箔零食袋的 3D 起皺與彈出物推測可能用到 WebGL／3D 網格（推測）。
- **單頁 HTML（GitHub Pages）可行性**：郵票、黑膠、登機證直接可行（推測）；零食袋若要完整 3D 撕裂與物理彈出，需外部資產或較重的繪圖做法，取捨是先做平面版（推測）。
- **純 HTML + CSS + JS 低耗能遷移**：本卡附的郵票 preserve-3d 分層與登機證 offset-path 骨架都是純 CSS；黑膠抽出可用 transform: translateX 跟隨拖曳。零食袋可先用 clip-path 鋸齒裂口加 CSS 陰影模擬，3D 網格留到之後再做（推測實作）。

## 適合用在哪

抽獎／盲盒／優惠券領取頁、音樂或 Podcast 播放器卡片、旅遊行程與票券 App、品牌週年或新品發表的互動彩蛋。

## 所屬模式卡

- `spring-physics-micro-interactions-ui`　彈簧物理微互動

## 相關詞

- `spring-physics`　彈簧物理
- `layered-3d-parallax`　多層 Z 軸視差
- `cloth-mesh-deformation`　網格變形與撕裂物理
- `tactile-ui`　觸感擬物 UI
- `perforated-ticket-edge`　齒孔／鋸齒紙邊
- `threejs-r3f`　Three.js／React Three Fiber

## 縮圖

assets/2026-12-18-tony-motion-tactile-skeuomorphic.png（2×2 拼貼：分層視差郵票、黑膠抽拉卡、HND 登機證、MIMO 可撕開鋁箔零食袋）
