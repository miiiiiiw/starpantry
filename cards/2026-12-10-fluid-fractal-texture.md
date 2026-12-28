# 流體分形動態背景：旋度流場＋分形色圖

- **類別**：質感與手法
- **標籤**：WebGL、流體、分形、動態背景、低速、深色、shader、低解析再放大
- **來源網址**：https://claude.ai/artifact/UzRLokLpvpvvywRatMSFtj（claude.ai artifact「流體分形動態背景」；未取得作者資訊，不記錄）
- **收藏日期**：2026-12-10

## 拆解內容

整體是一張全螢幕 WebGL 畫布：深藍底、海青大塊，局部浮出珊瑚與亮點，像水裡慢慢暈開的墨。原始碼註解把構想寫成「一張不停被水流推動的大理石紋紙（paper marbling）」。以下數值都取自原始碼（確認）。

### 怎麼做出來

- 流場：用 fBm（分形雜訊）的旋度（curl）當流速場。有限差分 `e = 0.03`，流速 `vel = vec2(by-a, a-bx)/e*.07`，旋度場不會匯聚或發散，所以顏色只會繞著流，不會堆成一團。
- 平流：半拉格朗日——每個像素用 `texture2D(u_prev, v - vel*u_dt)` 往回取上一幀的顏色；兩張貼圖輪流讀寫（ping-pong）。
- 色圖拉回：目標色圖是 domain-warped fBm（`r = fbm(p + 3.*w + vec2(t*.6,0))`），再用三段 `mix` 上色：深藍 → 海青 → 珊瑚 → 亮點。每幀只把畫面往色圖拉一點：`u_mix = min(.035*dt*30, .2)`，30fps 時約 3.5%／幀，首幀為 1。
- 時間：`t = u_t * .035`，整個場的時間係數約 0.035，所以流得極慢。
- fBm：4 層，每層座標旋轉並乘 2.03、振幅乘 0.5；底層是 hash 加 smoothstep 插值的 value noise。
- 低解析度模擬再放大：模擬寬 112／176／288 px（省電／標準／高畫質），畫布解析度倍率 0.4／0.6／1 乘上 devicePixelRatio（上限 2）；貼圖用 LINEAR 過濾，所以放大是平滑的。
- 顯示層疊加：由亮度梯度做法線，算一點高光（`pow(...,18.)*.18`）；暗角 `c *= 1.-dot(k,k)*.7`；抖動 `(h(gl_FragCoord.xy+fract(u_t))-.5)/128.`，約 ±1/256，用來避免暗部漸層的色階斷層（原始碼註解的用途）。
- 互動：指標位置與速度以 `exp(-dot(d,d)*40.)` 的高斯範圍加進流速，速度夾在 ±3，每秒衰減 `pow(.02,dt)`。

### 品質分級

| 檔位 | 模擬寬 | 畫布倍率 | fps 上限 |
| --- | --- | --- | --- |
| 省電 | 112px | 0.4 | 24 |
| 標準 | 176px | 0.6 | 30 |
| 高畫質 | 288px | 1 | 60 |

## 通用版

規則（拿掉題材與顏色後留下的骨架）：

- 流動來自一張低頻分形雜訊（約 4 層 fBm）的旋度，流速要小，時間係數約 0.035，做到「盯著才看得出在動」。
- 顏色不自由漂流，而是每幀被輕輕拉回一張 domain-warped 雜訊色圖（約 3.5%／幀 @30fps，上限 20%）。這樣畫面不會糊成一片，也不會重複。
- 色圖只用 3 到 4 階：深底 → 主色 → 稀疏的強調色 → 低比例亮點（原作最多疊 45%）。
- 模擬在低解析度跑（原作 112 到 288px 寬），顯示時線性過濾放大，放大後才加高光、暗角與約 ±1/256 的抖動。
- 要附停止機制：分頁隱藏就停算、偏好減少動態就只畫一張靜態畫面、提供品質分級（fps 上限）。

### 可以換

- 色票：深底、主色、強調色、亮點四色都能換。
- 流速與時間係數：原作 0.035、流速倍率 0.07，可以調，但要維持「慢」的感覺。
- 雜訊尺度：原作座標乘 2.2，改小得到大塊雲、改大得到細碎紋路。
- 品質檔位的數字（模擬寬、倍率、fps 上限）。
- 強調色出現的稀疏程度（原作靠 `r*w.x*1.7` 的門檻控制）。

### 不能動

- 流動要極慢。調快就從「暈開的墨」變成「翻騰的水」，質感整個不同。
- 一定要「低解析度計算再平滑放大」。直接用全解析度算，效能撐不住，也失去柔焦感。
- 顏色必須持續被拉回色圖。只平流不拉回，畫面會越來越糊。
- 暗部漸層一定要加抖動，否則深色背景會看到色階斷層。

## 可直接用的東西

### 旋度流場＋平流（GLSL，摘自原始碼）

```glsl
vec2 p=vec2(v.x*u_asp,v.y)*2.2;float t=u_t*.035;
vec2 qq=p+vec2(t,-t*.7);float e=.03;
float a=fbm(qq),bx=fbm(qq+vec2(e,0)),by=fbm(qq+vec2(0,e));
vec2 vel=vec2(by-a,a-bx)/e*.07;vel.x/=u_asp;
vec3 adv=texture2D(u_prev,v-vel*u_dt).rgb;
```

### domain-warped 色圖與拉回（GLSL，摘自原始碼）

```glsl
vec2 w=vec2(fbm(p*.8+t*1.3),fbm(p*.8+vec2(5.2,1.3)-t));
float r=fbm(p+3.*w+vec2(t*.6,0));
vec3 col=mix(vec3(.043,.063,.15),vec3(.12,.44,.55),smoothstep(.25,.62,r));
col=mix(col,vec3(.95,.63,.48),smoothstep(.5,.78,r*w.x*1.7));
col=mix(col,vec3(.91,.95,.95),smoothstep(.72,.95,r)*.45);
gl_FragColor=vec4(mix(adv,col,u_mix),1.);
```

### fBm（GLSL，摘自原始碼）

```glsl
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=R*p*2.03+11.7;a*=.5;}return s;}
```

### 顯示層：高光、暗角、抖動（GLSL，摘自原始碼）

```glsl
vec3 N=normalize(vec3(-gx*6.,-gy*6.,1.));
c+=pow(max(dot(N,normalize(vec3(-.4,.5,.8))),0.),18.)*.18;
vec2 k=v-.5;c*=1.-dot(k,k)*.7;
c+=(h(gl_FragCoord.xy+fract(u_t))-.5)/128.;
```

完整原始碼存於 assets/2026-12-10-fluid-fractal-source.txt。

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：全螢幕原生 WebGL ＋ 手寫 GLSL 片段著色器（fBm 旋度流場、半拉格朗日平流、乒乓緩衝），沒有用 Three.js 等 3D 函式庫（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。原始碼本身就是 canvas 加 script，GLSL 寫在頁內，不需要外部資產或建置流程；只需處理不支援 WebGL 的情況（控制列會顯示「不支援 WebGL」）。
- **純 HTML + CSS + JS 低耗能遷移**：就是原生做法。用原生 WebGL 建立 context、編譯著色器、requestAnimationFrame 迴圈；保留低解析度模擬再放大、分頁隱藏停止、偏好減少動態只畫靜態畫面，耗能最低。之後搬進 React／Next.js 時，把這段初始化放進元件掛載後執行即可。

## 適合用在哪

建議：全螢幕首頁或登入頁的背景、專輯或活動封面頁、冥想與睡眠類 app 的底、簡報封面。要放文字時，文字區要有足夠對比（見配色卡）。

## 所屬模式卡

- `handwritten-fragment-shader-texture`　手寫片段著色器的程式化畫面

## 相關詞

- `webgl`　WebGL
- `fragment-shader`　片段著色器
- `ping-pong-framebuffer`　乒乓緩衝
- `fbm`　分形布朗運動（fBm）
- `value-noise`　值雜訊
- `curl-noise`　旋度雜訊
- `domain-warping`　域扭曲
- `semi-lagrangian-advection`　半拉格朗日平流
- `dithering`　抖動
- `vignette`　暗角
- `upsampling`　低解析模擬再放大
- `marbling`　墨流（推測）

## 縮圖

assets/2026-12-10-fluid-fractal-hero.png（高畫質檔位的畫面；截圖含瀏覽器頂部列）
