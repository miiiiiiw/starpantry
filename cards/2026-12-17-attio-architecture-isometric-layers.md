# 黑底等距三層堆疊：捲動立起的分層架構（ArchitectureLayers）

- **類別**：質感與手法
- **標籤**：Canvas 2D、等距視角、分層堆疊、捲動連動、黏滯捲動、關鍵影格、點陣、光束、彈簧傾斜、漣漪、引線標籤、黑底
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

黑底核心段中間的系統架構圖：畫面釘住不動，隨著捲動，三層平板從平面依序立起來、疊成等距視角的三層堆疊，最後浮出外框。每層表面有起伏點陣或外擴同心圓，層與層之間有光束傳訊號；滑鼠移動會讓平板傾斜跟隨，點擊會激起漣漪，旁邊 8 個引線標籤可 hover、點擊或鍵盤聚焦。段落文字同時隨捲動逐字變亮。以下數值取自頁面打包程式（確認），平板與表面由純 Canvas 2D 繪製，標籤與文字是疊在上面的 DOM。

### 技術

- canvas 用 `getContext("2d")`，找不到 2D context 會丟出錯誤訊息，確認是 Canvas 2D。
- 三層名稱：`context`、`orchestration`、`ecosystem`。
- 投影：每層有一個 `iso` 值，由 0（平面）內插到 1（等距）。旋轉角是 `(Math.PI / 4) × iso`，透視量是 `0.6 × (1 − iso)`，所以立起來之後透視量歸零，是沒有近大遠小的等距投影（程式確認）。滑鼠傾斜量會加進投影的斜率。
- 外層 section 是 `dark`，釘住的舞台是 `sticky top-0 h-svh`；段落文字疊在 canvas 上方。

### 捲動關鍵影格

時間軸上有 7 個關鍵影格，範圍 0 → 4.736：

| 時間點 | 狀態（依關鍵影格資料整理） |
| --- | --- |
| 0 | Context 層在平面狀態；Orchestration、Ecosystem 兩層在畫面下方等待。 |
| 0.8 | Context 層移到定位，仍是平面。 |
| 1.825 | Context 層立成等距，引導線出現。 |
| 2.235 | 中途經過點（through）：Orchestration 層立起。 |
| 2.891 | Orchestration 層就位並啟用，層間連線開始。 |
| 3.916 | 三層都成等距並堆疊完成，Ecosystem 層啟用，兩段連線都出現。 |
| 4.736 | 外框（box）浮現，引導線淡出。 |

### 各層表面

- **Context 層**：起伏點陣，網格數 `count 40`（最多 40×40），高度 44，起伏程度 0.14。實際畫幾個點會依畫面大小縮減，最少 2。
- **Orchestration 層**：較小的起伏點陣，`count 38`，高度 11，起伏程度 0.11。
- **Ecosystem 層**：14 圈同心圓，位置依 `ringShift` 持續往外推移（循環），越外圈越淡（透明度 `0.76 × clamp(圈序)`），線寬由 0.45 過渡到 0.2。

### 層間光束與漣漪

- 光束：每道光束 0.5 秒走完（`progress = age / 0.5`），畫成一段由透明到白色的漸層線，前端有小圓點，出發點前 0.25 內會閃一個小圈。
- 自動觸發：間隔是 0.9 到 2.2 秒之間的隨機值；只從已經連上的層之間發出，出發位置在 −0.4 到 0.4 之間隨機，強度 0.45。
- 到達後會在目標層激起漣漪，並以 0.7 倍強度往上一層或下一層接力。
- 點擊平板：在點到的位置激起強度 1 的漣漪，並往上傳。點到引線標籤不算平板點擊。
- 漣漪：半徑以每秒 0.42 擴散，1.4 秒後消失，能量隨 `(1 − age/1.4)²` 衰減；滑鼠快速移動也會在所在層激起較弱的漣漪。
- 漣漪與光束各自最多保留 12 個。

### 滑鼠傾斜

- 滑鼠所在的那層用彈簧追向傾斜目標：剛性 60、阻尼 0.7（程式裡的彈簧公式 `a·(目標 − 值) − 2√a·阻尼·速度`）。
- 相鄰層追向「靠滑鼠那一側鄰層的一半」：剛性 45、阻尼 0.7。
- 觸控的 pointermove 不處理。

### 引線標籤

- 8 個：Universal context、Apps、Permissions（Context 層）、Agents、Workflows（Orchestration 層）、App SDK、MCP、API（Ecosystem 層）。
- 每個標籤由一個節點（實心小圓 8px、外圈 24px、再外一圈 32px 的脈衝圈）加一條 1px 垂直引線（高度 28px，手機 14px）和一個等寬大寫小標籤組成。
- 脈衝圈用 `animate-ping`，動畫長度 2.8 秒；減少動態時隱藏。
- 出現時從 scale 0.6、透明，用過衝曲線 `cubic-bezier(0.34, 1.56, 0.64, 1)` 彈出；同一層內每個錯開 0.12 秒。
- hover（只限滑鼠）、click、鍵盤 focus-visible 都會觸發該點的漣漪。
- 標籤樣式：等寬字 11px、全大寫、字距 1px、圓角 3px、1px 邊框。

### 段落文字

- 每個字是一個 span，預設類別是 `text-primary-foreground/30`（30%）；隨捲動進度逐字拿掉這個類別而變亮，顏色過渡 `duration-300`。
- 段落離開時整段淡出，並加上模糊，最多 6px（`blur(6 × 進度)`，四捨五入到 0.25px）。
- 標題、小標、陳述三種文字各自有進場與離場的進度區間，例如標題進場 0.12 → 0.6、離場 0.25 → 0.9。

### 減少動態與效能

- 減少動態時不跑 requestAnimationFrame，改在捲動時重畫，也不接滑鼠移動與點擊。
- 舞台離開畫面時用 IntersectionObserver 停止動畫迴圈。

## 通用版

規則：

- 用釘住的全畫面，把捲動進度換成一段時間軸，在幾個關鍵影格之間內插每層的位置與「平面 → 等距」的程度。
- 分層由下往上依序出現：先讓底層進場、立起，再讓上一層立起並接上連線，最後才出現外框收束。
- 每層表面用一種簡單的重複紋理（點陣、同心圓）區分角色，並讓紋理有緩慢的起伏或外擴。
- 層與層之間定時送出一條短光束，到達時激起漣漪，讓「系統在運作」被看見。
- 滑鼠讓所在層輕微傾斜，相鄰層跟著傾斜一半，形成連動。
- 用引線加小標籤標出每層的元件，標籤本身也能觸發漣漪。

### 可以換

- 層數（原作 3 層）、層的名稱與表面紋理。
- 時間軸長度、關鍵影格的數量與時間點。
- 光束間隔、漣漪速度、傾斜幅度。
- 標籤數量與文字、配色（原作黑底白線）。

### 不能動

- 平面到等距的轉換要連續內插，不能直接換圖。
- 等距狀態要沒有透視收縮，才有工程圖的感覺。
- 維持細線、單色、點陣，和整頁的藍圖感一致。
- 光束要短、間隔要疏（原作 0.5 秒走完、0.9–2.2 秒一次），太密會變吵。
- 相鄰層的傾斜要比所在層小，連動才自然。

## 可直接用的東西

### 核心參數（取自原頁程式，確認）

| 參數 | 值 |
| --- | --- |
| 關鍵影格 | 0、0.8、1.825、2.235（中途）、2.891、3.916、4.736 |
| 等距轉換 | 旋轉 `(π/4) × iso`；透視 `0.6 × (1 − iso)` |
| Context 點陣 | count 40、height 44、level 0.14 |
| Orchestration 點陣 | count 38、height 11、level 0.11 |
| Ecosystem 同心圓 | 14 圈，持續外擴 |
| 光束 | 0.5s 走完；自動間隔隨機 0.9–2.2s；強度 0.45 |
| 漣漪 | 半徑 0.42/秒；壽命 1.4s；點擊強度 1 |
| 傾斜彈簧 | 所在層 剛性 60、阻尼 0.7；相鄰層 剛性 45、阻尼 0.7、目標為一半 |
| 標籤 | 8 個；引線 1px；脈衝 2.8s；彈出曲線 cubic-bezier(0.34, 1.56, 0.64, 1) |
| 文字 | 未亮 30%；離場模糊最多 6px |

### 彈簧傾斜與光束（依原始碼整理的邏輯摘要）

```js
// 彈簧：剛性 k、阻尼比 z
function spring(s, target, k, z, dt) {
  const a = k * (target - s.value) - 2 * Math.sqrt(k) * z * s.velocity;
  s.velocity += a * dt;
  s.value += s.velocity * dt;
}
// 所在層：spring(tilt, pointerTilt, 60, 0.7, dt)
// 相鄰層：spring(tilt, 0.5 * neighbourTowardPointer.tilt, 45, 0.7, dt)

// 光束
beam.progress = beam.age / 0.5;          // 0.5 秒走完
if (beam.progress >= 1) rippleAtTarget(beam);  // 到達後激起漣漪並接力

// 自動光束間隔
nextIn = random(0.9, 2.2);

// 漣漪
ripple.radius = 0.42 * ripple.age;
ripple.energy = ripple.strength * (1 - ripple.age / 1.4) ** 2;
```

標籤脈衝（原頁 class）：

```html
<span class="absolute -top-4 -left-4 size-8 animate-ping rounded-full border border-primary-foreground/40 [animation-duration:2.8s] motion-reduce:hidden"></span>
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：純 Canvas 2D 繪製平板與表面，標籤與文字是疊在上面的 DOM；sticky 舞台、IntersectionObserver 停止迴圈、彈簧傾斜（確認，取自打包程式）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不需外部資產或 3D 函式庫。
- **純 HTML + CSS + JS 低耗能遷移**：原生 Canvas 2D 自行做等距投影（旋轉角與透視量依 iso 內插）即可，不需要 WebGL；減少動態時改在捲動時重畫。

## 適合用在哪

建議：產品架構或技術說明頁的分層示意圖、需要用捲動逐步「組裝」系統的長篇段落、黑底章節裡的互動插圖。

## 所屬模式卡

`spring-physics-micro-interactions-ui`　彈簧物理微互動、`scroll-driven-section-transform-ui`　捲動位置驅動的區塊變形

## 相關詞

- `canvas-2d`　Canvas 2D
- `isometric-projection`　等距視角（軸測投影）
- `sticky-scroll-keyframes`　黏滯捲動關鍵影格
- `scroll-linked-reveal`　捲動連動顯現
- `scroll-runway`　捲動跑道
- `spring-physics`　彈簧物理
- `dot-matrix-ascii-art`　點陣／字元圖
- `overshoot-easing`　過衝緩動
- `motion-visibility-apis`　prefers-reduced-motion 與 Page Visibility API

## 縮圖

assets/2026-12-17-attio-architecture-isometric-layers.png（黑底段落：左側白色段落文字，右側等距堆疊的平板，上層是同心圓，下層有 APP SDK、MCP、API 引線標籤）
