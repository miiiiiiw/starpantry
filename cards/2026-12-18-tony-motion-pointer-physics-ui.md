# 游標物理與磁吸互動組

- **類別**：UI 元件與動態
- **標籤**：磁吸按鈕、放射選單、粒子爆裂、分段滑塊、彈簧物理、微互動
- **來源網址**：https://x.com/tony010902/status/2133825744476545280
- **收藏日期**：2026-12-18

## 拆解內容

這組收錄影片中 4 個以游標位移與按壓回饋為核心的微互動元件（皆無原始碼，技術與數值為畫面推測）：

- **#3 磁力吸附＋放射力場按鈕（00:09–00:17）**：外圈是銀灰拉絲金屬環，內層為亮橘光澤圓鈕，背景鋪滿以按鈕為中心的放射狀灰短線力場。游標移近時，整顆按鈕帶彈簧阻尼朝游標偏移並吸附；按下瞬間按鈕內縮、磁鐵圖示切換為勾號，同時背景短線由中心往外推出一圈放射衝擊波。
- **#8 放射弧形快捷選單（00:27–00:30）**：靜止時是一顆極簡黑色 `+` 圓鈕配下方 `Quick` 小標籤；點擊後 `+` 旋轉 45° 變成 `×`，上方沿半圓弧依序彈出 4 顆白色圓形圖示鈕（信件、相機、圖片、圖層／連結），每顆子鈕有微幅交錯延遲與過衝回彈（推測 spring stiffness 280–360、damping 18–22）。
- **#10 拍手計數爆裂膠囊鈕（00:35–00:37）**：亮黃圓角膠囊鈕（拍手圖示＋數字 `130→131→132`）。點擊當下按鈕做垂直壓扁與水平微拉的彈性形變（squash & stretch），同時從膠囊外緣四周炸出 8–12 條橘紅／淡黃放射短線粒子，數字同步跳動遞增。
- **#18 小費彈簧分段切換（00:53–00:55）**：收據內的 `0% / 10% / 15%` 膠囊分段切換器，點擊不同選項時白色實心底塊平滑橫移並帶輕微過衝彈跳，選中數字即時加粗對比。

### 取樣主色（由影片畫面取樣）

- `#ff6b35`　磁力鈕亮橘核心（取樣）
- `#fde047`　拍手爆裂膠囊亮黃底（取樣）
- `#18181b`　放射選單黑圓鈕與圖示墨色（取樣）
- `#f4f4f5`　潔淨灰白畫布背景（取樣）

## 通用版

元件在靜止時維持簡潔、單一視覺焦點；一旦進入 hover 或點擊，同時觸發兩層回饋：「本體形變（位移磁吸、壓扁回彈、底塊滑移）」加上「外圍場域回饋（背景短線波紋、放射粒子爆裂、子鈕沿弧展開）」，兩者共用同一套彈簧阻尼節奏，讓手感像有重量與彈性的實體零件。

### 可以換

- 元件外型（圓鈕、膠囊、圓角方塊）、配色、圖示與數值文案。
- 子鈕數量（建議 3–5 顆）與展開弧角（90°–180°）。
- 外圍粒子形狀（短線、圓點、小星芒）與力場密度。

### 不能動

- 按壓瞬間必須先內縮／壓扁，再帶過衝回彈，不能直接線性切換狀態。
- 外圍回饋（衝擊波、粒子、子鈕）必須從觸發點放射擴散，方向感與本體互動一致。
- 靜止態保持留白與單一焦點，不把所有狀態提前攤開在畫面上。

## 可直接用的東西

### 磁吸按鈕位移與彈簧回彈骨架（推測實作）

```css
.magnetic-btn {
  --tx: 0px;
  --ty: 0px;
  transform: translate3d(var(--tx), var(--ty), 0) scale(1);
  transition: transform 420ms cubic-bezier(0.22, 1.4, 0.36, 1); /* 推測過衝回彈 */
  will-change: transform;
}
.magnetic-btn:active {
  transform: translate3d(var(--tx), var(--ty), 0) scale(0.92, 0.88); /* 壓扁回饋 */
  transition-duration: 90ms;
}
```

```js
// 游標進入感應區時把偏移限制在 ±14px 內（推測）
el.addEventListener("pointermove", (e) => {
  const r = el.getBoundingClientRect();
  const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 14;
  const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 14;
  el.style.setProperty("--tx", dx.toFixed(1) + "px");
  el.style.setProperty("--ty", dy.toFixed(1) + "px");
});
el.addEventListener("pointerleave", () => {
  el.style.setProperty("--tx", "0px");
  el.style.setProperty("--ty", "0px");
});
```

## 技術棧與單頁 HTML 落地性

- **原作技術棧**：來源是 X 貼文影片，沒有原始碼，無法確認使用的框架或函式庫；只看得出磁吸位移、壓扁回彈、放射粒子與底塊滑移等視覺結果（推測）。
- **單頁 HTML（GitHub Pages）可行性**：直接可行（推測）。這類 DOM 微互動不需要伺服器或特殊權限。
- **純 HTML + CSS + JS 低耗能遷移**：本卡附的骨架就是原生 CSS 變數 ＋ pointermove ＋ 過衝 cubic-bezier；放射選單與粒子可用 DOM 元素加 CSS transform 與錯開延遲，不必引入動畫套件（推測實作）。

## 適合用在哪

主行動呼籲按鈕（CTA）、作品集或產品頁的互動亮點、按讚／拍手／收藏計數器、浮動快捷工具鈕、表單與結帳頁的分段比例切換。

## 所屬模式卡

- `pointer-proximity-attraction-ui`　游標感應與磁吸互動
- `spring-physics-micro-interactions-ui`　彈簧物理微互動

## 相關詞

- `spring-physics`　彈簧物理
- `pointer-follow`　跟隨游標
- `proximity-field`　游標近距離感應場
- `overshoot-easing`　過衝緩動
- `magnetic-button-physics`　磁力吸附互動
- `radial-menu`　放射弧形選單
- `particle-burst`　粒子爆裂
- `squash-and-stretch`　壓扁與拉伸
- `segmented-sliding-pill`　滑動底塊分段切換器

## 縮圖

assets/2026-12-18-tony-motion-pointer-physics.png（2×2 拼貼：磁力力場鈕、放射選單、拍手爆裂膠囊、小費滑塊）
