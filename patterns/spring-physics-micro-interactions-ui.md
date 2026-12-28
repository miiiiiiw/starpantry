# 彈簧物理微互動（模式卡）

- **類別**：UI 元件與動態
- **標籤**：模式卡、彈簧物理、過衝緩動、微互動、觸感回饋
- **來源網址**：跨素材歸納（Attio Architecture ＋ Tony 互動動效合集）
- **收藏日期**：2026-12-18

## 拆解內容

這張模式卡歸納自兩份不同來源、共 5 張素材卡的共同動效法則：捨棄呆板的線性過渡（`linear`／單調 `ease`），改以「彈簧阻尼＋適度過衝（overshoot）」驅動狀態切換，讓數位元件帶出有重量、有回彈的實體手感。

- **Attio Architecture**：hover 跟隨說明卡的彈簧追隨、等距三層架構圖的過衝展開與傾斜回正、同心圓環圖的微幅彈跳到位，讓偏冷靜的科技藍圖頁面依然保有活潑的物理節奏。
- **Tony 互動動效合集**：把彈簧物理拉得更外顯且具觸感——磁力按鈕按下內縮後彈回（#3）、放射弧形選單 4 顆子鈕交錯彈出（#8）、拍手膠囊壓扁拉伸同時炸出粒子（#10）、分段滑塊底塊滑移過衝（#18），以及抽拉黑膠與郵票浮起的阻尼回饋（#11、#14）。

## 通用版

任何互動狀態切換分成三拍：「預備／按壓蓄力（0–90ms，微幅內縮或壓扁）」→「快速衝過目標（150–260ms，帶 5–12% 過衝）」→「阻尼收斂停穩（260–480ms）」。多元素同時進場時，加上 25–50ms 的交錯延遲（stagger），讓整組動作像連鎖反應而非整塊貼圖。

### 彈簧參數區間參考

| 手感類型 | Stiffness（剛性） | Damping（阻尼） | Mass（質量） | 適合場景 |
| --- | --- | --- | --- | --- |
| 俐落工具感（接近 Attio） | 320–420 | 26–32 | 0.8–1.0 | 分段滑塊、跟隨說明卡、吸底章節條 |
| 俏皮彈跳感（接近 Tony） | 260–340 | 16–22 | 0.9–1.2 | 放射快捷選單、按讚／拍手計數鈕、彈出驚喜 |
| 沉穩擬物感 | 180–240 | 22–28 | 1.2–1.5 | 卡片浮起、黑膠抽拉、3D 彈性緞帶回位 |

### 可以換

- 元件形式（按鈕、選單、卡片、滑塊、圖表圓環、3D 物件）。
- 彈跳幅度（專業工具型把過衝壓在 3–5%，娛樂互動型可放到 10–15%）。
- 實作層（CSS `cubic-bezier` 近似、Framer Motion / Motion spring、自寫半隱式歐拉彈簧迴圈）。

### 不能動

- 同一頁面內所有微互動必須共用相近的物理氣質（不能一顆鈕很彈、隔壁滑塊卻生硬瞬移）。
- 動畫必須可中斷（使用者連點或快速滑出時，速度從當前位置自然銜接，不可從頭重播）。
- 需尊重 `prefers-reduced-motion: reduce`，在減少動態模式下退回快速淡入淡出。

## 可直接用的東西

### CSS 近似過衝曲線與減少動態保護

```css
:root {
  --spring-snappy: cubic-bezier(0.22, 1.28, 0.36, 1);  /* 俐落微過衝 */
  --spring-bouncy: cubic-bezier(0.34, 1.56, 0.64, 1);  /* 明顯俏皮彈跳 */
  --spring-settle: cubic-bezier(0.22, 1, 0.36, 1);     /* 沉穩無過衝停穩 */
}
.spring-item {
  transition: transform 380ms var(--spring-snappy), opacity 220ms ease-out;
}
@media (prefers-reduced-motion: reduce) {
  .spring-item {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

## 適合用在哪

高質感 SaaS 產品介面、設計系統微互動元件、按讚與回饋按鈕、切換器與快捷選單、擬物卡片互動。

## 所屬模式卡

本卡即為模式卡（來源卡共 5 張：`2026-12-17-attio-architecture-ui`、`2026-12-17-attio-architecture-isometric-layers`、`2026-12-17-attio-architecture-ring-diagrams`、`2026-12-18-tony-motion-pointer-physics-ui`、`2026-12-18-tony-motion-tactile-skeuomorphic-ui`）。

## 相關詞

- `spring-physics`　彈簧物理
- `overshoot-easing`　過衝緩動
- `squash-and-stretch`　壓扁與拉伸
- `particle-burst`　粒子爆裂
- `radial-menu`　放射弧形選單
- `segmented-sliding-pill`　滑動底塊分段切換器
- `tactile-ui`　觸感擬物 UI

## 縮圖

assets/pattern-spring-physics-micro-interactions.png（2×2 跨素材拼貼：Attio 等距三層與同心圓環＋Tony 放射選單與拍手爆裂）
