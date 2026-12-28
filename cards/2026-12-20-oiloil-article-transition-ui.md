# 文章卡片封面 → 內頁共享元素轉場（View Transitions API）

- **類別**：UI 元件與動態
- **標籤**：共享元素轉場、View Transitions API、卡片展開、SPA 轉場、平滑過渡、確認取自程式
- **來源網址**：https://www.oiloil.org/#articles
- **收藏日期**：2026-12-20

## 拆解內容

標註：確認，全部機制、CSS 與互動行為取自原始碼（`684-2a599787e13dd047.js`、`187-3abde92f1385857c.js`、`9c1ceec4ce7ae3dd.css`）並以 Playwright 雙端逐格實測驗證。

點擊文章卡片進入內頁時，封面圖會直接從卡片原位平滑放大移動到內頁標題下方，體感極絲滑，做法出乎意料地精簡：

- **精確技術機制**：採用 Next.js SPA 的同文件 `document.startViewTransition(...)`（非 MPA 的 `@view-transition { navigation: auto; }`，也非手寫 FLIP）。由 `ViewTransitions` 套件攔截連結點擊、呼叫 `startViewTransition` 後再執行 `router.push`。
- **單一名稱動態／靜態配對**：全站只有封面圖命名為固定名稱 `article-cover`（標題與背景都歸預設 `root` 做交叉淡化）。列表頁所有卡片平常**沒有** `view-transition-name`；點下卡片瞬間先清掉全部 `.acard-cover` 的名稱，只給被點那張加上 `view-transition-name: article-cover`，並把 `articleSlug` 存進模組變數 `s`。內頁 HTML 則靜態寫死 `style="view-transition-name:article-cover"`。因同一時間每頁最多只有一個元素叫 `article-cover`，不管點哪篇文章都能精準配對。
- **精確 CSS 與不閃不變形秘訣**：
  - `::view-transition-group(article-cover)` 設為 `0.65s`、曲線 `cubic-bezier(.19, 1, .22, 1)`（快出慢收）；整頁 `root` 維持預設 `250ms linear`，讓封面成為唯一視覺主角。
  - `::view-transition-old(article-cover)` 與 `new` 設 `mix-blend-mode: normal`，蓋掉瀏覽器預設的 `plus-lighter`，消除交叉淡化瞬間的過曝閃爍。
  - 兩端共用同一張 1200×676 封面圖，桌機列表 `363×204`（16:9）放大約 2.08 倍到內頁 `756×427`（1.772），長寬比幾乎一致，所以不需額外裁切也不會拉伸變形。
- **雙端差異**：機制與 650ms 曲線完全一致；手機因單欄列表封面 `348×196` 與內頁 `350×198` 幾乎同寬，體感從「放大飛躍」變成「封面穩住原位、四周內容換場」。
- **返回與降級**：
  - 點頁內「← 全部文章」（指向 `/articles#article-<slug>`）會記錄 slug，回到獨立 `/articles` 列表後由 `useLayoutEffect` 把 `article-cover` 貼回對應卡片，封面會反向飛回原位；從 `/articles` 進去再按瀏覽器上一頁也由 `popstate` 正常反向滑回。
  - 不支援 `startViewTransition` 的瀏覽器自動退回一般 SPA 換頁；`prefers-reduced-motion: reduce` 將所有 `::view-transition-*` 時間強制壓成 `10ms !important`。
- **實測避坑備註（原作落差）**：若從**首頁「文章」分頁（`/#articles`）**點進內頁，再按**瀏覽器上一頁**回首頁，首頁的開屏載入動畫 `.site-loader` 會重新跳出約 0.7–1 秒，把反向滑回的視覺蓋掉（桌機與手機皆會發生）。套用此做法時，務必避免在歷史返回（`popstate`）或已有站內瀏覽紀錄（`sessionStorage`）時重播首屏 loader。

## 通用版

「單一名稱動態貼標」共享元素轉場模式：清單項目與詳情頁共用同一張圖且維持相近長寬比，平時清單都不掛 `view-transition-name`，只在點擊當下動態把固定名稱貼到「被點的那一張」，詳情頁則靜態常駐同一個名稱；返回時把名稱還給上次開啟的項目。共享元素跑 0.5–0.7 秒的強 ease-out，整頁其餘內容只跑 0.2–0.3 秒交叉淡化，並把新舊快照混合模式改為 `normal` 防止閃白。

### 可以換

- 共享載體（文章封面、作品縮圖、商品主圖、相簿照片、卡片外框）。
- 動畫長度（0.45–0.75s）與緩動曲線。
- SPA（`document.startViewTransition`）或純 HTML 多頁 MPA（`@view-transition { navigation: auto; }`，改用每篇獨立名稱如 `cover-<slug>` 或點擊動態寫入）。
- 是否連同標題一起設第二個 `view-transition-name`（注意兩端行數不同時標題易變形，僅共享圖片最穩）。

### 不能動

- 同一時間畫面上只能有一個元素擁有該 `view-transition-name`，重複會讓整個轉場直接失效。
- 列表與內頁的封面長寬比必須接近，否則過渡中會出現明顯擠壓感。
- `::view-transition-old/new` 必須設 `mix-blend-mode: normal`，避免交叉淡化發白閃爍。
- 返回清單頁時不可重播全螢幕開屏載入器，否則會蓋掉反向轉場。
- 必須檢查 `"startViewTransition" in document` 與處理 `prefers-reduced-motion: reduce`。

## 可直接用的東西

### 精簡 HTML / CSS / JS 骨架（可直接套用）

```html
<!-- 列表卡 --><a class="card" href="/articles/my-post" data-slug="my-post"><div class="card-cover"><img src="cover.webp" alt=""></div></a>
<!-- 內頁封面 --><div class="detail-cover" style="view-transition-name:article-cover"><img src="cover.webp" alt=""></div>
```

```css
::view-transition-group(article-cover) {
  animation-duration: .65s;
  animation-timing-function: cubic-bezier(.19, 1, .22, 1);
}
::view-transition-old(article-cover),
::view-transition-new(article-cover) { mix-blend-mode: normal; }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) { animation-duration: 10ms !important; }
}
```

```js
let lastSlug = null;
const canVT = e => !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && "startViewTransition" in document;
const clearNames = () => document.querySelectorAll(".card-cover").forEach(el => el.style.removeProperty("view-transition-name"));

document.addEventListener("click", e => {
  const card = e.target.closest("a.card");
  if (card && canVT(e)) {
    lastSlug = card.dataset.slug;
    clearNames();
    card.querySelector(".card-cover")?.style.setProperty("view-transition-name", "article-cover");
  }
  const back = e.target.closest("a.article-back");
  if (back && canVT(e)) lastSlug = back.dataset.slug;
});
// 列表掛載或返回後呼叫，讓封面反向飛回原本那張卡
function restoreCoverName() {
  if (!lastSlug) return;
  clearNames();
  document.querySelector(`a.card[data-slug="${lastSlug}"] .card-cover`)?.style.setProperty("view-transition-name", "article-cover");
}
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：Next.js SPA 內用同文件 document.startViewTransition()，由 ViewTransitions 套件攔截點擊後執行 router.push；搭配 view-transition-name 與 ::view-transition-* CSS（確認，取自原始碼）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行，但跨頁做法不同：多頁靜態站可用 CSS @view-transition { navigation: auto; } 做跨文件轉場；若在同一頁切換內容，則用 document.startViewTransition() 包住 DOM 更新。不支援的瀏覽器直接換頁。
- **純 HTML + CSS + JS 低耗能遷移**：瀏覽器原生 API，不需套件。本卡附的 HTML／CSS／JS 骨架可直接套用：點擊時只給被點的封面設 article-cover，並把 old／new 的 mix-blend-mode 設為 normal。

## 適合用在哪

部落格文章列表進內頁、設計作品集案例展開、電商商品卡進詳情頁、圖片牆點開檢視，任何「列表縮圖 → 詳情主圖」的導覽流程。

## 所屬模式卡

無（單一來源，待第二份共享元素轉場素材出現後合成）

## 相關詞

- `motion-visibility-apis`　偏好減少動態與頁面可見性
- `view-transitions-api`　視圖轉場 API
- `shared-element-transition`　共享元素轉場

## 縮圖

assets/2026-12-20-oiloil-article-transition.png
