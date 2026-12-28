# 極簡黑白灰 × 低飽和霧面轉場

- **類別**：配色
- **標籤**：黑白灰、極簡配色、低飽和漸層、雙主題、確認取自程式
- **來源網址**：https://attio.com/architecture（Attio「The architecture for agentic revenue」頁面；品牌頁，不記錄設計師資訊）
- **收藏日期**：2026-12-17

## 拆解內容

標註：確認，色碼取自頁面 CSS 變數與 HTML 內嵌樣式（不是從圖上取樣）。

內文區幾乎只用黑、白、灰，靠細線和文字深淺分層；彩度集中在章節封面的柔霧漸層。頁面本身是亮色主題，黑底段落用 `.dark` 類別局部切換深色變數。

### 亮色主題

- `#fff`　主背景（`--color-white-100`）
- `#fafafb`　次背景（`--color-white-200`，章節條底色）
- `#1c1d1f`　主文字（`--color-black-100`）
- `#23252a`　次要文字（`--color-black-300`）
- `#505967`　說明文字（`--color-black-600`）
- `#e4e7ec`　細框線（`--color-white-500`）
- `#edeff3`　更淡的線（`--color-white-400`）
- `#cad0d9`　較深的線（`--color-white-800`）

### 暗色段落（`.dark`）

- `#101010`　暗色主背景（`--color-black-50`）
- `#000`　純黑（`--color-black-0`，特定彩蛋狀態才換用）
- `#23252a`　暗色次背景（`--color-black-300`）
- `#2e3238`　暗色細框線（`--color-black-400`）
- `#fff`　暗色主文字
- `#edeff3`　暗色次要文字（`--color-white-400`）
- `#b5bdc9`　暗色較淡文字（`--color-white-900`，章節條編號）

### 強調色

- `#266df0`　品牌藍（`--color-blue-500`），頁面上很少出現
- `#266df04d`　聚焦外框色（`--internal-color-focus-ring`，藍色 30% 透明度）

### 章節封面柔霧漸層

- Story 封面：底色 `#e0d9cc`，8 個色塊 `#e8e1d4`、`#e6dccb`、`#d7d7d0`、`#aaa8ac`、`#e7c09f`、`#e2c6b9`、`#b9a582`、`#e2c19f`（暖米、灰紫、蜜桃）。
- Architecture 封面：底色 `#e4ebe4`，色塊 `#f2f1df`、`#f1f3e7`、`#b9dadd`、`#c3dddc`、`#f1dcc9`、`#b7d6de`、`#dae0ec`、`#cde2d9`（冷薄荷、淡藍，夾一點暖色）。
- 第三組漸層：底色 `#e3d6c8`，色塊 `#e6cdc9`、`#ecdccd`、`#98a085`、`#7d9c8d`、`#c2ad8c`、`#dfb4a0`、`#94a995`、`#bab59b`、`#b8c0ab`。

### 比例與明暗關係

- 比例：黑白灰佔絕大部分，漸層只出現在章節封面，品牌藍幾乎只在聚焦狀態（比例為截圖目視，推測）。
- 明暗：亮色與暗色各自是一套灰階；暗色段落的底不是純黑，而是 `#101010`。
- 漸層都是低飽和、高明度，襯線黑字放上去仍清楚。

## 通用版

規則：

- 內文區約 95% 維持純黑白灰：一個近白底、一個近黑字、兩到三階灰字、一階淺灰細線。
- 準備一套對應的暗色灰階，用在整段反轉的核心段落。
- 彩度只留給章節封面：一組 7 到 9 個低飽和、高明度的柔霧色塊疊在一個相近的底色上。
- 品牌強調色只在互動狀態（例如聚焦）出現。

### 可以換

- 漸層的整組色相：暖米可換冷薄荷，只要維持低飽和、高明度。
- 灰階的冷暖傾向。
- 強調色的色相。

### 不能動

- 內文區不能大量用彩色，否則章節封面的轉場就不特別。
- 漸層必須低飽和，黑字才讀得清楚。
- 細線要比底色只深一點點，太深會變成分隔框而不是骨架。

## 可直接用的東西

### CSS 變數（取自原頁 CSS，確認）

```css
:root{
  --bg:#fff; --bg-2:#fafafb;
  --ink:#1c1d1f; --ink-2:#23252a; --ink-3:#505967;
  --line:#e4e7ec; --line-weak:#edeff3; --line-strong:#cad0d9;
  --accent:#266df0; --focus-ring:#266df04d;
}
.dark{
  --bg:#101010; --bg-2:#23252a;
  --ink:#fff; --ink-2:#edeff3; --ink-3:#b5bdc9;
  --line:#2e3238;
}
```

### 章節封面漸層色（取自原頁 HTML，確認）

```css
.cover-warm{background:#e0d9cc}   /* 色塊 #e8e1d4 #e6dccb #d7d7d0 #aaa8ac #e7c09f #e2c6b9 #b9a582 #e2c19f */
.cover-cool{background:#e4ebe4}   /* 色塊 #f2f1df #f1f3e7 #b9dadd #c3dddc #f1dcc9 #b7d6de #dae0ec #cde2d9 */
```

漸層的疊法見質感卡「CSS 漂移柔霧漸層 × 點線工程圖解」。

## 適合用在哪

建議：技術產品的理念頁、極簡品牌官網、需要章節感的長文頁、作品集。

## 所屬模式卡

目前沒有。

## 相關詞

- `mesh-gradient`　網格漸層／柔霧漸層
- `css-radial-gradient-drift`　CSS 徑向漸層漂移

## 縮圖

assets/2026-12-17-attio-architecture-color.png（Architecture 章節封面：冷薄荷與淡藍柔霧漸層，底部章節條標示 ARCHITECTURE [02]）
