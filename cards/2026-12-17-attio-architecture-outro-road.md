# 地球變道路：捲動變形的透視網格收尾

- **類別**：質感與手法
- **標籤**：Canvas 2D、捲動連動、捲動跑道、球體變形、透視網格、消失點、無限流動、細虛線、黑白灰
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

頁面最底部的收尾段：一個虛線經緯球體隨捲動升起、轉正，接著每條經線與緯線逐點變形成往地平線收斂的透視「道路」，變形結束後橫線持續往前推進，最後浮出打字機標題與雙格按鈕。一樣是純 Canvas 2D，沒有 WebGL。以下取自頁面打包程式的 `ArchitectureOutro` 模組（確認）。

### 技術

- `canvas.getContext("2d")`，線條顏色讀 canvas 的 computed style（`text-strong-stroke`）。devicePixelRatio 上限 2，尺寸由 ResizeObserver 更新。
- 線條設定：`lineWidth = 1`、`setLineDash([3.33, 3.33])`、透明度 1。
- 6 個節點不是畫在 canvas 上，而是 canvas 上方的 DOM 小方塊（外框 1px、中間一塊實心），尺寸 `min(r px, max(r/2 px, r/1728·100vw))`，r 為 8、18、28。
- 畫面上還有一個給文字淨空的區塊，高度 `max(257·寬/1392, 高·0.24)`，並往下偏移高度的 3%。

### 捲動跑道

- 外層 section 高度 `--outro-runway: 290svh`（只在 `motion-safe` 時套用），內層 `sticky top-0 h-svh` 釘住整個畫面。
- 捲動進度用 `scrollYProgress`（offset `["start end", "end end"]`）乘上 `runway: 2.9`，得到以「畫面數」為單位的時間軸，範圍 0 到 2.9。

### 三段時間軸

| 時間軸 | 發生的事 |
| --- | --- |
| 0 → 1.0 | 球體升起：視差位移 `0.25·高·(1 − u)` 歸零；半徑從 `approach 0.85` 放大到 1（套 easeOut）；同時從旋轉 40° 轉回 0°。 |
| 1.05 → 1.85 | 變形：進度套 `easeInOut`，球體上每個取樣點在「球面座標」與「道路座標」之間線性內插。北極滑到地平線的消失點；畫面整體放大，`zoom 0.4`，變形結束時為 `1.4x`（縮放套 easeOut）。經線往兩側攤開成放射狀縱線，緯線展開成近寬遠窄的橫線。 |
| 1.85 之後 | 流動：在 `1.85 → 1.90` 這段 `blend 0.05` 內，靜態緯線換成循環流動的橫線；之後每 `rowSeconds 1.4` 秒往前推進一格，最多畫 40 條，超出畫面底部就停。流動時間由 requestAnimationFrame 累加，只在時間軸 ≥ 1.85 時跑；往回捲到 1.85 之前會把流動時間歸零。 |

- 取樣：每條經線沿線取 32 個樣本（`samples: 32`），`meridianEnd: -90`。
- 緯線的深度間距由三次 Hermite 樣條計算：以緯線位置序列建立節點與切線（中間節點切線取前後差的調和平均 `2ab/(a+b)`），超出最後一條後改以等比 `q` 延伸；要反查某個深度對應的位置時用 32 次二分法。流動時用同一個函式算出每條橫線在兩個時間點之間的位置，再依 blend 混合。
- 節點會跟著流動一起往前：依所在深度用同一個樣條算出縮放，越靠近前景越大。

### 節點與 CTA

- 6 個小方塊節點：第 a 個在 `1.75 + 0.03·a` → `1.9 + 0.03·a` 之間出現（錯開 0.03），透明度 0 → 1，大小 0.4 → 1。最後一個在 2.05 結束。
- 時間軸到 `reveal 2.1` 時浮現 CTA：標題以每字 `typeTickSeconds 0.016` 秒打出，雙格按鈕延遲 0.5 秒、以 0.5 秒淡入。
- 偏好減少動態：捲動進度直接當成跑道終點（2.9），流動時間固定為 0，節點直接顯示，CTA 直接顯示，畫面停在終點的靜態透視網格；section 也不會拉長成 290svh。

## 通用版

規則：

- 用一段比畫面高很多的捲動跑道（原作 290svh）加一個釘住的全畫面，把捲動距離換成一段可分段的時間軸。
- 時間軸分三段：先讓起始圖形（球體）進場並穩定 → 再把它逐點變形成目標圖形（透視道路）→ 最後無縫接上持續循環的動作（往前推進）。
- 變形的關鍵是兩端共用同一組線與取樣點，起點圖形的「極點」對應目標圖形的「消失點」，每個點各自線性內插。
- 目標圖形的深度間距用平滑曲線（三次 Hermite 樣條）決定，近處疏、遠處密；循環推進時讓每條線沿同一條深度曲線前進，所以接縫看不出來。
- 收尾元素（節點、標題、按鈕）在變形快結束時錯開出現，最後才出現主要文字。
- 偏好減少動態時直接停在終點畫面。

### 可以換

- 起點與終點的圖形（球體 → 道路可換成其他成對的圖形，只要點數能一一對應）。
- 線條樣式、顏色、節點形狀與數量。
- 跑道長度、各段時間點、推進速度（原作每格 1.4 秒）。
- 最後浮現的文字與按鈕。

### 不能動

- 變形必須是逐點內插，不能用淡出換圖，否則失去「同一個東西變過去」的感覺。
- 極點要對到消失點，縱線才會自然攤成放射狀。
- 變形結束與循環流動之間要有短短的混合段（原作 0.05），不能硬切。
- 維持細線、單色、虛線，才和整頁的藍圖感一致。
- 要保留減少動態的靜態終點。

## 可直接用的東西

### 核心參數（取自原頁程式，確認）

| 參數 | 值 |
| --- | --- |
| 捲動跑道 | 290svh（runway 2.9） |
| 球體升起 | 0 → 1.0；approach 0.85 → 1（easeOut）；turn 40°；parallax 0.25 |
| 變形 | 1.05 → 1.85，easeInOut；zoom 0.4（easeOut），結束為 1.4x |
| 線條 | 1px，dash 3.33 / gap 3.33 |
| 經線取樣 | 32 |
| 流動 | 1.85 後開始；blend 0.05；每格 1.4s |
| 節點 | 6 個；1.75 → 1.9 起，每個錯開 0.03 |
| CTA | 2.1；打字每字 0.016s；按鈕延遲 0.5s、淡入 0.5s |

### 時間軸與逐點變形（依原始碼整理的邏輯摘要）

```js
// 時間軸：捲動進度 0..1 → 0..2.9（畫面數）
const screens = scrollProgress * 2.9;

const rise  = clamp01((screens - 0)    / (1.0 - 0));      // 球體升起
const morph = easeInOut(clamp01((screens - 1.05) / (1.85 - 1.05)));
const blend = clamp01((screens - 1.85) / 0.05);          // 靜態緯線 → 流動橫線

// 球體
const radius = R * lerp(0.85, 1, easeOut(rise));
const turn   = 40 * DEG * (1 - rise);
const zoom   = 1 + 0.4 * easeOut(morph_raw);             // 結束 1.4

// 每個取樣點：球面座標 ↔ 道路座標，依 morph 線性內插
function point(meridian, sample){
  const [gx, gy] = globePoint(meridian, sample, radius, turn); // 球面
  const [rx, ry] = roadPoint(meridian, sample);                // 透視道路，北極 → 消失點
  return [centerX + zoom * lerp(gx, rx, morph),
          centerY + zoom * lerp(gy, ry, morph)];
}

// 流動：位置由三次 Hermite 樣條 Q(深度) 決定
if (blend > 0) {
  const phase = (flowSeconds / 1.4) % 1;
  for (let s = 0; s < 40; s++) {
    const depth = lerp(Q(s), Q(s + phase), blend);
    drawDashedRow(depth);   // 超出畫面底部就停
  }
}
```

CSS 骨架：

```css
.outro{position:relative}
@media (prefers-reduced-motion: no-preference){
  .outro{height:290svh}
}
.outro-stage{position:sticky;top:0;height:100svh;overflow:hidden}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：純 Canvas 2D（getContext("2d")），沒有 WebGL；節點是疊在 canvas 上方的 DOM 小方塊；尺寸由 ResizeObserver 更新，流動由 requestAnimationFrame 累加（確認，取自打包程式）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行。不需外部資產；CSS 用 sticky 舞台加 290svh 捲動跑道。
- **純 HTML + CSS + JS 低耗能遷移**：原生 Canvas 2D 畫虛線經緯線，依捲動進度逐點內插球面座標與道路座標；偏好減少動態時停在終點靜態網格。

## 適合用在哪

建議：產品頁或發表頁的收尾轉場、從「概念」過渡到「願景／下一步」的段落、長捲動敘事頁的結尾 CTA 背景。

## 所屬模式卡

`scroll-driven-section-transform-ui`　捲動位置驅動的區塊變形

## 相關詞

- `scroll-runway`　捲動跑道
- `vanishing-point-morph`　消失點逐點變形
- `cubic-hermite-spline`　三次 Hermite 樣條
- `canvas-2d`　Canvas 2D
- `perspective-wireframe-grid`　透視線框網格
- `scroll-linked-reveal`　捲動連動顯現
- `motion-visibility-apis`　prefers-reduced-motion 與 Page Visibility API

## 縮圖

assets/2026-12-17-attio-architecture-outro-road.png（收尾終點：打字機襯線標題與雙格按鈕下方，一片細虛線的透視道路網格，上面有小方塊節點）
