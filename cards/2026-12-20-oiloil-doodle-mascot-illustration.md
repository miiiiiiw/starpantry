# 手繪極簡線稿 × 局部單色點綴互動吉祥物畫風

- **類別**：插畫畫風
- **標籤**：手繪線稿、單色點綴、極簡塗鴉、角色分層、生圖提示詞、萬花筒可用、風格名推測
- **來源網址**：https://www.oiloil.org
- **收藏日期**：2026-12-20

## 拆解內容

標註：畫風分類為**推測**（依畫面視覺歸納，照萬花筒風格預設格式撰寫，不綁題材、不寫原作者名字）；分層結構為**確認**（取自實際圖檔 `person.png` 與 `dog-look-angle-atlas.webp`）。

### 風格預設（不綁題材）

- **線條與筆觸**：均勻細緻的炭黑手繪單線（monoline ink），帶一點點有機手抖與不完全閉合的輕鬆感，線寬幾乎一致、不強調粗細壓感，像用 0.38mm 中性筆或針管筆在白紙上隨手勾出的插畫。
- **比例與角色造型**：極簡火柴／瘦長幾何比例搭配放大圓頭與簡化五官（大圓眼鏡、點狀瞳孔、單筆微笑）；動物配角採圓潤簡化輪廓、軟萌蓬鬆毛感，保留純白胸腹留白。
- **上色與明暗**：90% 留白線稿，只在單一視覺焦點（如配角毛色或局部物件）填上低筆觸的溫暖扁平單色（奶油金黃／淺赭黃），幾乎沒有複雜漸層或硬陰影，僅在物件底部加極輕微的柔和投影（`drop-shadow(0 10px 18px #00000014)`）。
- **背景與整體氛圍**：純白或極淡方格紙背景，大量留白，輕快、幽默、帶獨立創作者筆記本的親切感。

### 互動分層畫法（可直接拿來做網頁動態角色）

- **固定身軀底圖**：主角身體與頭部留空眼白（或不含瞳孔），單張 PNG 即可，只靠 CSS 做微幅呼吸。
- **獨立眼珠層**：把瞳孔交給程式疊在眼眶座標上，就能低成本實現 360° 視線追蹤與眨眼。
- **多角度轉向配角表**：需要轉頭的配角另外產成等距網格的精靈圖（如 16×15 格），每一格只微調頭部朝向角度，身體維持同比例與同一落點。

## 通用版

「90% 黑白細線稿 ＋ 10% 單一暖色點綴」的極簡筆記本插畫系統：讓畫面所有輔助元素保持純粹炭黑手繪線，把唯一一塊平塗暖色留給視覺焦點或互動配角，既乾淨又一眼有記憶點；如果要做網頁互動，從一開始就把「靜態身體」和「可動五官／多角度頭」分開繪製。

### 可以換

- 角色與題材（任何人物、貓狗寵物、桌邊物件、產品功能小劇場）。
- 唯一點綴色（奶油黃、薄荷綠、珊瑚紅、天空藍，對齊網站的 `--hl` 強調色）。
- 畫面載體（網站 Hero、空狀態插畫、功能導覽小圖、文章配圖）。

### 不能動

- 線條必須維持均勻細炭黑手繪感，不能混入厚塗、3D 寫實光影或過多顏色。
- 畫面留白要高，上色面積控制在局部焦點，維持白底筆記本的輕盈感。
- 若做互動分層，各角度精靈圖的基準重心與線寬必須嚴格一致，否則轉頭時會抖動。

## 可直接用的東西

### 萬花筒風格生圖提示詞（英文，不綁題材）

```text
Minimalist hand-drawn ink doodle illustration on a clean pure white paper background, delicate uniform-width charcoal black fineliner monoline strokes with slight organic hand-drawn charm, playful simplified character proportions with quirky expressive posture, 90% clean uncolored black-and-white line art accented with a single warm flat pastel butter-yellow spot color fill, zero heavy shading or gradients, generous negative space, editorial indie notebook aesthetic, crisp vector-like clarity, friendly witty tone
```

（若要用這張插畫畫風卡生圖，直接把卡片路徑 `cards/2026-12-20-oiloil-doodle-mascot-illustration.md` 交給萬花筒即可。）

## 適合用在哪

獨立開發者／設計師網站、SaaS 產品空狀態與引導頁、輕鬆幽默的知識圖文配圖、需要做成互動角色的網頁吉祥物。

## 所屬模式卡

無（單一來源）

## 相關詞

- `sprite-atlas`　精靈圖集
- `pupil-look-at`　瞳孔視線追蹤
- `blink-animation`　自然眨眼動畫
- `doodle-line-art-mascot`　手繪極簡線稿吉祥物風

## 縮圖

assets/2026-12-20-oiloil-illustration.png
