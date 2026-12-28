# 長按水彩暈染「Field notes」：從按壓點以雜訊濕邊把照片擴散成繪畫版

- **類別**：質感與手法
- **標籤**：長按暈染、水彩、濕邊、紙張質感、雙版本圖像、確認取自程式
- **來源網址**：https://filip.fyi/p/val-dorcia
- **收藏日期**：2026-12-25

## 拆解內容

標註：著色器算式與長按指示樣式為**確認**，取自 `Scene-DDCPQg3z.js`、`photosApp-DFKUV-0p.js` 與 `photos-CnMw6uOI.css`；畫面外觀標「推測」的是看截圖判斷。

在單張模式長按照片，照片會從按下的位置開始變成一張水彩般的繪畫，最後整張變成畫在米色紙上的版本，上方標「FIELD NOTES · Nº 01」。

### 繪畫版貼圖（確認）

- 程式註解：「the long press's painting (index.tsx "Field notes"): the painted version」。每張照片預先準備一張繪畫版貼圖（`preparePainting`），著色器用 `uPaint`、`uPaintP`（擴散進度 0…1）、`uPaintAt`（按壓位置）控制。

### 擴散算式（確認，片段著色器）

- 註解：「Field notes: the print turns into its painting in one pass, spreading from where it was pressed with a soft wet edge.」
- 邊緣雜訊：`n1 = vnoise(pp * 0.006) * 0.6 + vnoise(pp * 0.017) * 0.3 + vnoise(pp * 0.045) * 0.1`（三層值雜訊，pp 是以照片像素計的座標）。
- 距離：`d = length(pp - uPaintAt * uPaintSize) + (n1 - 0.5) * 300.0`，讓圓形前沿變得不規則。
- 擴散半徑：`reach = uPaintP * (length(uPaintSize) + 340.0)`。
- 羽化：`paintIn = clamp((reach - d) / 120.0, 0.0, 1.0)`，再做 `paintIn * paintIn * (3.0 - 2.0 * paintIn)`。
- 濕邊：「pigment gathers at the wet edge: a faint darker rim just inside it」：`rim = exp(-pow((d - reach + 50.0) / 30.0, 2.0)) * step(uPaintP, 0.999)`，繪畫色乘上 `(1.0 - rim * 0.14)`，前沿內側暗 14%。
- 濕邊的雜訊、範圍、羽化與暗邊都以照片原始尺寸計算（`uPaintSize`），照片縮小時濕邊形狀不變。

### 深淺色切換時的提示（確認）

- 註解：「a band behind the wave's front where the other picture shows through … a tease of what the long press holds」：切換主題的波前經過照片時，會短暫露出另一個版本，`tease = exp(-eS * eS / (2.0 * 160.0 * 160.0)) * uWaveRun`。

### 長按指示（確認）

- 預設種類是 Blob（`Ps = [Eyes, Blob, Peek]`，預設索引 1）：48×48px 的指示，裡面是一顆會晃動的實心圓（`border-radius` 在幾組不規則值之間變化），圓裡有兩隻眼睛。
- 進場時間 `--hold: calc(var(--dur-slow) * 1.85)`，即 0.555 秒，從 `scale 0.4`、透明開始。
- 完成時放大到 1.7 倍並淡出；Blob 完成時先壓扁成 `scale 1.2 0.8`。

### 畫面（推測，看 `gl_hold400.png`、`gl_hold3900.png`）

- 繪畫版是米色紙底，影像邊緣像乾筆刷過一樣不規則，四周留白。
- 圖說改成日期時間（例如「19 May 2026 at 16:22」）與拍攝參數，下方出現「Back to the photograph」；放開後繪畫保留。

## 通用版

同一張圖準備兩個版本：原圖與另一種媒材版本（水彩、素描、版畫）。長按時，從按壓點長出一個圓形前沿，把原圖換成另一版本；前沿用 2–3 層不同尺度的雜訊擾動，變成不規則邊緣；前沿內側加一圈略深的濕邊，進度完成後濕邊消失。可以在其他轉場中短暫露出另一版本，暗示「這裡可以長按」。

### 可以換

- 另一版本的媒材與紙色。
- 擴散速度、雜訊尺度（擾動幅度）、羽化寬度。
- 長按指示的造型。
- 觸發方式（長按、按鈕、捲動）。

### 不能動

- 前沿從按壓點出發。
- 邊緣不規則，並帶內側濕邊。
- 完成後保留結果，不會自動退回。

## 可直接用的東西

```glsl
// pp：照片像素座標；at：按壓位置（同座標）；p：進度 0…1
float n1 = vnoise(pp * 0.006) * 0.6 + vnoise(pp * 0.017) * 0.3 + vnoise(pp * 0.045) * 0.1;
float d = length(pp - at) + (n1 - 0.5) * 300.0;
float reach = p * (length(paintSize) + 340.0);
float paintIn = clamp((reach - d) / 120.0, 0.0, 1.0);
paintIn = paintIn * paintIn * (3.0 - 2.0 * paintIn);
float rim = exp(-pow((d - reach + 50.0) / 30.0, 2.0)) * step(p, 0.999);
vec3 col = mix(photo, painting * (1.0 - rim * 0.14), paintIn);
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：片段著色器，以 uPaint、uPaintP、uPaintAt 控制從按壓點擴散；每張照片預先準備一張繪畫版貼圖；長按指示是 CSS 元件（確認，取自 Scene、photosApp 與 CSS）。
- **單頁 HTML（GitHub Pages）可行性**：需外部資產或權限取捨：每張照片都要另備一張繪畫版圖；著色器本身可放在單頁裡。
- **純 HTML + CSS + JS 低耗能遷移**：可用原生 WebGL 畫一個貼兩張圖的矩形，不必引入 3D 函式庫；較簡化的版本可用兩層圖片加重疊的 CSS mask 圓形擴散，但做不出雜訊濕邊。

## 適合用在哪

作品集的隱藏彩蛋、插畫與攝影的雙版本展示、互動型品牌頁、展覽導覽。

## 所屬模式卡

無

## 相關詞

- `long-press`　長按互動
- `wet-edge`　濕邊
- `value-noise`　值雜訊
- `smoothstep`　平滑階梯函數
- `paper-like-interface`　紙感介面

## 縮圖

assets/2026-12-25-val-dorcia-field-notes-paint-texture.png（長按後的 Field notes 繪畫版：米色紙底、不規則筆刷邊緣與右側說明）
