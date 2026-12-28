(() => {
  const CATEGORIES = ["全部", "配色", "字體與排版", "版面構圖", "插畫畫風", "質感與手法", "UI 元件與動態"];
  const LAYERS = [
    { key: "all", label: "全部" },
    { key: "tech", label: "技術與工具" },
    { key: "principle", label: "原理與演算法" },
    { key: "technique", label: "視覺手法" },
    { key: "style", label: "風格流派" }
  ];
  const LAYER_LABELS = {
    tech: "技術與工具",
    principle: "原理與演算法",
    technique: "視覺手法",
    style: "風格流派"
  };
  const COLOR_FAMILIES = ["深黑", "淺白", "中性灰", "藍", "綠青", "暖黃棕", "紅橘", "紫粉"];

  let siteData = null;
  let entryMap = new Map();
  let termMap = new Map();

  const state = {
    tab: "library",
    query: "",
    category: "全部",
    layer: "all",
    kind: "all", // all | pattern | card
    colorFamily: "",
    tag: "",
    demoOnly: false
  };

  // DOM refs
  const brandMeta = document.getElementById("brandMeta");
  const tabBtns = [...document.querySelectorAll(".tab-btn")];
  const searchInput = document.getElementById("searchInput");
  const filterToggleBtn = document.getElementById("filterToggleBtn");
  const filterBadge = document.getElementById("filterBadge");
  const primaryPills = document.getElementById("primaryPills");
  const secondaryFilters = document.getElementById("secondaryFilters");
  const kindChips = document.getElementById("kindChips");
  const colorChips = document.getElementById("colorChips");
  const tagChips = document.getElementById("tagChips");
  const demoOnlyBtn = document.getElementById("demoOnlyBtn");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const quickClearBtn = document.getElementById("quickClearBtn");
  const resultCount = document.getElementById("resultCount");
  const libraryView = document.getElementById("libraryView");
  const glossaryView = document.getElementById("glossaryView");
  const cardGrid = document.getElementById("cardGrid");
  const libraryEmpty = document.getElementById("libraryEmpty");
  const glossaryGrid = document.getElementById("glossaryGrid");
  const glossaryEmpty = document.getElementById("glossaryEmpty");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTopMeta = document.getElementById("modalTopMeta");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2000);
  }

  async function copyText(text, label = "已複製") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInline(text) {
    let s = esc(text);
    // Links [text](url)
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    // Inline code
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Bold
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return s;
  }

  // Clean Markdown renderer with fenced code blocks + copy button + tables + lists
  function renderMarkdown(md) {
    if (!md) return "";
    const lines = md.split(/\r?\n/);
    let html = "";
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Fenced code block
      if (line.trim().startsWith("```")) {
        const lang = line.trim().slice(3).trim() || "code";
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing fence
        const rawCode = codeLines.join("\n");
        const codeId = "cb_" + Math.random().toString(36).slice(2, 9);
        html += `<div class="code-block"><div class="code-head"><span>${esc(lang)}</span><button type="button" class="code-copy" data-copy-target="${codeId}">複製</button></div><pre><code id="${codeId}">${esc(rawCode)}</code></pre></div>`;
        continue;
      }

      // Table
      if (line.trim().startsWith("|") && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1].trim())) {
        const parseRow = (r) => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        html += "<table><thead><tr>" + headers.map(h => `<th>${renderInline(h)}</th>`).join("") + "</tr></thead><tbody>";
        html += rows.map(r => "<tr>" + r.map(c => `<td>${renderInline(c)}</td>`).join("") + "</tr>").join("");
        html += "</tbody></table>";
        continue;
      }

      // Subheading ### or ####
      if (/^#{3,4}\s+/.test(line)) {
        html += `<h4>${renderInline(line.replace(/^#{3,4}\s+/, ""))}</h4>`;
        i++;
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+/.test(line)) {
        html += "<ul>";
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          html += `<li>${renderInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`;
          i++;
        }
        html += "</ul>";
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        html += "<ol>";
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          html += `<li>${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`;
          i++;
        }
        html += "</ol>";
        continue;
      }

      if (!line.trim()) {
        i++;
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith("```") &&
        !/^#{3,4}\s+/.test(lines[i]) &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !lines[i].trim().startsWith("|")
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      html += `<p>${renderInline(pLines.join(" "))}</p>`;
    }
    return html;
  }

  function activeSecondaryCount() {
    let n = 0;
    if (state.kind !== "all") n++;
    if (state.colorFamily) n++;
    if (state.tag) n++;
    if (state.demoOnly) n++;
    return n;
  }

  function updateFilterBadge() {
    const n = activeSecondaryCount();
    filterBadge.textContent = String(n);
    filterBadge.classList.toggle("hidden", n === 0);
    filterToggleBtn.classList.toggle("has-active", n > 0);
    const hasAny = n > 0 || state.query.trim() !== "" || (state.tab === "library" ? state.category !== "全部" : state.layer !== "all");
    quickClearBtn.classList.toggle("hidden", !hasAny);
  }

  function renderPrimaryPills() {
    if (state.tab === "library") {
      primaryPills.innerHTML = CATEGORIES.map(cat =>
        `<button type="button" class="pill ${state.category === cat ? "active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>`
      ).join("");
    } else {
      primaryPills.innerHTML = LAYERS.map(l =>
        `<button type="button" class="pill ${state.layer === l.key ? "active" : ""}" data-layer="${esc(l.key)}">${esc(l.label)}</button>`
      ).join("");
    }
  }

  function renderSecondaryChips() {
    const kinds = [
      { k: "all", l: "全部" },
      { k: "pattern", l: "模式卡" },
      { k: "card", l: "一般卡" }
    ];
    kindChips.innerHTML = kinds.map(x =>
      `<button type="button" class="chip ${state.kind === x.k ? "active" : ""}" data-kind="${x.k}">${x.l}</button>`
    ).join("");

    colorChips.innerHTML = COLOR_FAMILIES.map(cf =>
      `<button type="button" class="chip ${state.colorFamily === cf ? "active" : ""}" data-color="${esc(cf)}">${esc(cf)}</button>`
    ).join("");

    demoOnlyBtn.classList.toggle("active", state.demoOnly);

    // Top 18 tags by frequency
    const tagCount = new Map();
    for (const e of siteData.entries) {
      for (const t of e.tags || []) {
        if (t === "模式卡") continue;
        tagCount.set(t, (tagCount.get(t) || 0) + 1);
      }
    }
    const topTags = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 18).map(x => x[0]);
    tagChips.innerHTML = topTags.map(t =>
      `<button type="button" class="chip ${state.tag === t ? "active" : ""}" data-tag="${esc(t)}">#${esc(t)}</button>`
    ).join("");
  }

  function getFilteredEntries() {
    const q = state.query.trim().toLowerCase();
    return siteData.entries.filter(e => {
      if (state.category !== "全部" && e.category !== state.category) return false;
      if (state.kind !== "all" && e.kind !== state.kind) return false;
      if (state.demoOnly && !e.demoUrl) return false;
      if (state.colorFamily && !(e.color_families || []).includes(state.colorFamily)) return false;
      if (state.tag && !(e.tags || []).includes(state.tag)) return false;
      if (q) {
        const hay = [
          e.id, e.title, e.category, e.summary,
          ...(e.tags || []),
          ...(e.main_colors || []),
          ...(e.terms || [])
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getFilteredTerms() {
    const q = state.query.trim().toLowerCase();
    return siteData.terms.filter(t => {
      if (state.layer !== "all" && t.layer !== state.layer) return false;
      if (q) {
        const hay = [
          t.id, t.zh, t.en, t.plain, t.looks_like,
          ...(t.aliases || []),
          ...((t.usage && t.usage.search) || [])
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderLibrary() {
    const list = getFilteredEntries();
    resultCount.textContent = `顯示 ${list.length} / ${siteData.meta.totalEntries} 張素材卡（含 ${siteData.meta.patternCount} 張模式卡、${siteData.meta.demoCount} 個可互動 Demo）`;
    libraryEmpty.classList.toggle("hidden", list.length > 0);

    cardGrid.innerHTML = list.map(e => {
      const dots = (e.main_colors || []).slice(0, 3)
        .map(c => `<span class="color-dot" style="background:${esc(c)}" title="${esc(c)}"></span>`)
        .join("");
      const colorStrip = e.category === "配色" && e.main_colors && e.main_colors.length
        ? `<div class="card-color-strip">${e.main_colors.map(c => `<span style="background:${esc(c)}"></span>`).join("")}</div>`
        : "";
      const badges = [
        e.kind === "pattern" ? '<span class="badge badge-pattern">模式卡</span>' : "",
        e.demoUrl ? '<span class="badge badge-demo">✦ 可互動 Demo</span>' : ""
      ].filter(Boolean).join("");

      return `
        <button type="button" class="card" data-card-id="${esc(e.id)}">
          <div class="card-media">
            <img src="${esc(e.thumb)}" alt="${esc(e.title)}" loading="lazy" decoding="async">
            ${badges ? `<div class="card-badges">${badges}</div>` : ""}
            ${colorStrip}
          </div>
          <div class="card-body">
            <h2 class="card-title">${esc(e.title)}</h2>
            <div class="card-foot">
              <span class="cat-pill">${esc(e.category)}</span>
              <span class="color-dots">${dots}</span>
            </div>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderGlossary() {
    const list = getFilteredTerms();
    resultCount.textContent = `顯示 ${list.length} / ${siteData.meta.termCount} 筆術語`;
    glossaryEmpty.classList.toggle("hidden", list.length > 0);

    glossaryGrid.innerHTML = list.map(t => `
      <button type="button" class="term-card" data-term-id="${esc(t.id)}">
        <div class="term-head">
          <div>
            <div class="term-zh">${esc(t.zh)}</div>
            ${t.en && t.en !== t.zh ? `<div class="term-en">${esc(t.en)}</div>` : ""}
          </div>
          <span class="layer-pill layer-${esc(t.layer)}">${esc(LAYER_LABELS[t.layer] || t.layer)}</span>
        </div>
        <p class="term-plain">${esc(t.plain)}</p>
        <div class="term-foot">
          <span class="status-badge">${esc(t.status || "確認")} · ${(t.cards || []).length} 張相關卡</span>
        </div>
      </button>
    `).join("");
  }

  function renderAll() {
    filterToggleBtn.classList.toggle("hidden", state.tab !== "library");
    if (state.tab !== "library") {
      secondaryFilters.classList.add("hidden");
      filterToggleBtn.setAttribute("aria-expanded", "false");
    }
    libraryView.classList.toggle("hidden", state.tab !== "library");
    glossaryView.classList.toggle("hidden", state.tab !== "glossary");
    renderPrimaryPills();
    updateFilterBadge();
    if (state.tab === "library") renderLibrary();
    else renderGlossary();
  }

  // Visual / Interactive Stage builder for Card Modal
  function buildStageHtml(e) {
    // 1. Interactive Demo stage
    if (e.demoUrl) {
      return `
        <div class="stage-box" id="demoStageBox">
          <div class="demo-toolbar">
            <div class="demo-toolbar-left">
              <span class="badge badge-demo">✦ 可互動 Demo</span>
              <span>直接在卡片內操作體驗</span>
            </div>
            <div class="demo-toolbar-actions">
              <button type="button" class="tool-btn" id="reloadDemoBtn">↻ 重整 Demo</button>
              <button type="button" class="tool-btn" id="toggleRefBtn">看原圖參考</button>
              <a class="tool-btn" href="${esc(e.demoUrl)}" target="_blank" rel="noopener">↗ 開新分頁全螢幕玩</a>
            </div>
          </div>
          <iframe class="demo-frame" id="demoIframe" src="${esc(e.demoUrl)}" title="${esc(e.title)} 互動 Demo" loading="lazy"></iframe>
          <div class="ref-img-wrap hidden" id="demoRefWrap">
            <img src="${esc(e.thumb)}" alt="${esc(e.title)}" data-zoom="${esc(e.thumb)}">
            <span class="zoom-hint">點擊放大</span>
          </div>
        </div>
      `;
    }

    // 2. Color card stage: live palette bar + copyable HEX swatches + light/dark contrast + reference image
    if (e.category === "配色") {
      const cols = e.main_colors || [];
      const bg0 = cols[0] || "#18181b";
      const fg0 = cols[cols.length - 1] || "#ffffff";
      const acc = cols[1] || cols[0] || "#2563eb";
      return `
        <div class="stage-box">
          <div class="visual-split">
            <div>
              <div class="palette-bar">
                ${cols.map((c, idx) => `<div style="flex:${idx === 0 ? 3 : idx === 1 ? 2 : 1};background:${esc(c)}" title="${esc(c)}"></div>`).join("")}
              </div>
              <div class="palette-swatches">
                ${cols.map(c => `<button type="button" class="swatch-btn" data-copy-hex="${esc(c)}"><span class="swatch-chip" style="background:${esc(c)}"></span>${esc(c)}</button>`).join("")}
              </div>
              <div class="contrast-preview">
                <div class="contrast-tile" style="background:${esc(bg0)};color:${esc(fg0)}">
                  <strong>主色底對比</strong>
                  <span>點擊上方色票可直接複製 HEX</span>
                </div>
                <div class="contrast-tile" style="background:#ffffff;color:${esc(bg0)};border-left:4px solid ${esc(acc)}">
                  <strong>淺底搭配強調色</strong>
                  <span>主次層級預覽</span>
                </div>
              </div>
            </div>
            <div class="ref-img-wrap">
              <img src="${esc(e.thumb)}" alt="${esc(e.title)}" data-zoom="${esc(e.thumb)}">
              <span class="zoom-hint">點擊放大</span>
            </div>
          </div>
        </div>
      `;
    }

    // 3. Typography card stage: live typographic specimen + reference image
    if (e.category === "字體與排版") {
      return `
        <div class="stage-box">
          <div class="visual-split">
            <div class="type-specimen">
              <div class="ts-display">Aa 設計層級 Display 01</div>
              <div class="ts-heading">中英混排標題與副標節奏 · Typography Scale</div>
              <div class="ts-body">內文保持適度行高（1.6–1.75）與 30–36 字寬度，讓英文展示字體與繁體中文在同一個版面裡各安其位。</div>
              <div class="ts-mono">01 / MONO METADATA · 12px · tabular-nums · #18181B</div>
            </div>
            <div class="ref-img-wrap">
              <img src="${esc(e.thumb)}" alt="${esc(e.title)}" data-zoom="${esc(e.thumb)}">
              <span class="zoom-hint">點擊放大</span>
            </div>
          </div>
        </div>
      `;
    }

    // 4. Layout card stage: clean wireframe diagram + reference image
    if (e.category === "版面構圖") {
      return `
        <div class="stage-box">
          <div class="visual-split">
            <div class="wireframe-box" aria-label="版面構圖線框示意">
              <div class="wf-nav"></div>
              <div class="wf-hero">
                <div class="wf-line short"></div>
                <div class="wf-line med"></div>
              </div>
              <div class="wf-cols">
                <div class="wf-col"></div>
                <div class="wf-col"></div>
                <div class="wf-col"></div>
              </div>
            </div>
            <div class="ref-img-wrap">
              <img src="${esc(e.thumb)}" alt="${esc(e.title)}" data-zoom="${esc(e.thumb)}">
              <span class="zoom-hint">點擊放大</span>
            </div>
          </div>
        </div>
      `;
    }

    // 5. Default crisp reference image with lightbox zoom
    return `
      <div class="stage-box">
        <div class="ref-img-wrap">
          <img src="${esc(e.thumb)}" alt="${esc(e.title)}" data-zoom="${esc(e.thumb)}">
          <span class="zoom-hint">點擊放大原圖</span>
        </div>
      </div>
    `;
  }

  function openCardModal(cardId, pushHash = true) {
    const e = entryMap.get(cardId);
    if (!e) return;

    if (pushHash) history.replaceState(null, "", "#card=" + encodeURIComponent(cardId));

    modalTopMeta.innerHTML = [
      e.kind === "pattern" ? '<span class="badge badge-pattern">模式卡</span>' : '<span class="cat-pill">一般卡</span>',
      `<span class="cat-pill">${esc(e.category)}</span>`,
      e.date ? `<span>${esc(e.date)}</span>` : ""
    ].join("");

    const isHttpSource = /^https?:\/\//.test(e.source || "");
    const refSnippet = `[${e.title}] (${e.mdPath}) — id: ${e.id}`;

    const sectionsHtml = (e.sections || [])
      .filter(s => s.key !== "terms" && s.markdown)
      .map(s => {
        const cls = s.key === "universal" ? "sec-universal" : s.key === "tech" ? "sec-tech" : "";
        const icon = s.key === "universal" ? "✦ " : s.key === "tech" ? "⚙ " : "";
        return `
          <section class="md-section ${cls}">
            <h3>${icon}${esc(s.title)}</h3>
            <div class="md-content">${renderMarkdown(s.markdown)}</div>
          </section>
        `;
      }).join("");

    // Cross-links
    let crossHtml = "";
    if (e.pattern && entryMap.has(e.pattern)) {
      const p = entryMap.get(e.pattern);
      crossHtml += `<div><div class="link-group-label">所屬模式卡</div><div class="chip-row"><button type="button" class="link-chip" data-jump-card="${esc(p.id)}">◈ ${esc(p.title)}</button></div></div>`;
    }
    if (e.sources && e.sources.length) {
      const validSrc = e.sources.map(id => entryMap.get(id)).filter(Boolean);
      if (validSrc.length) {
        crossHtml += `<div><div class="link-group-label">歸納來源卡（${validSrc.length}）</div><div class="chip-row">${validSrc.map(s => `<button type="button" class="link-chip" data-jump-card="${esc(s.id)}">${esc(s.title)}</button>`).join("")}</div></div>`;
      }
    }
    if (e.terms && e.terms.length) {
      const validTerms = e.terms.map(id => termMap.get(id)).filter(Boolean);
      if (validTerms.length) {
        crossHtml += `<div><div class="link-group-label">相關術語（${validTerms.length}）</div><div class="chip-row">${validTerms.map(t => `<button type="button" class="link-chip" data-jump-term="${esc(t.id)}">${esc(t.zh)}${t.en && t.en !== t.zh ? " · " + esc(t.en) : ""}</button>`).join("")}</div></div>`;
      }
    }

    const tagsHtml = (e.tags || []).length
      ? `<div class="chip-row">${e.tags.map(t => `<span class="cat-pill">#${esc(t)}</span>`).join("")}</div>`
      : "";

    modalBody.innerHTML = `
      <h2 class="detail-title" id="modalTitle">${esc(e.title)}</h2>
      ${buildStageHtml(e)}
      <div class="action-bar">
        <button type="button" class="action-btn primary" id="copyRefBtn">📋 複製引用</button>
        ${isHttpSource ? `<a class="action-btn" href="${esc(e.source)}" target="_blank" rel="noopener">↗ 原始來源</a>` : ""}
      </div>
      ${tagsHtml}
      <div class="md-sections">${sectionsHtml}</div>
      ${crossHtml ? `<div class="cross-links">${crossHtml}</div>` : ""}
    `;

    // Bind modal interactions
    const copyRefBtn = document.getElementById("copyRefBtn");
    if (copyRefBtn) copyRefBtn.addEventListener("click", () => copyText(refSnippet, "已複製卡片引用資訊"));

    const reloadBtn = document.getElementById("reloadDemoBtn");
    const toggleRefBtn = document.getElementById("toggleRefBtn");
    const demoIframe = document.getElementById("demoIframe");
    const demoRefWrap = document.getElementById("demoRefWrap");
    if (reloadBtn && demoIframe) {
      reloadBtn.addEventListener("click", () => { demoIframe.src = demoIframe.src; });
    }
    if (toggleRefBtn && demoIframe && demoRefWrap) {
      let showingRef = false;
      toggleRefBtn.addEventListener("click", () => {
        showingRef = !showingRef;
        demoIframe.classList.toggle("hidden", showingRef);
        demoRefWrap.classList.toggle("hidden", !showingRef);
        toggleRefBtn.textContent = showingRef ? "回互動 Demo" : "看原圖參考";
      });
    }

    modalBackdrop.classList.remove("hidden");
    modalBody.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function openTermModal(termId, pushHash = true) {
    const t = termMap.get(termId);
    if (!t) return;

    if (pushHash) history.replaceState(null, "", "#term=" + encodeURIComponent(termId));

    modalTopMeta.innerHTML = `
      <span class="layer-pill layer-${esc(t.layer)}">${esc(LAYER_LABELS[t.layer] || t.layer)}</span>
      <span class="cat-pill">${esc(t.status || "確認")}</span>
      ${t.added ? `<span>${esc(t.added)}</span>` : ""}
    `;

    const usage = t.usage || {};
    const searchKw = (usage.search || []).map(k => `<button type="button" class="link-chip" data-copy-kw="${esc(k)}">🔍 ${esc(k)}</button>`).join("");
    const relTerms = (t.related || []).map(id => termMap.get(id)).filter(Boolean);
    const relCards = (t.cards || []).map(id => entryMap.get(id)).filter(Boolean);

    modalBody.innerHTML = `
      <div>
        <h2 class="detail-title" id="modalTitle">${esc(t.zh)}</h2>
        ${t.en && t.en !== t.zh ? `<div class="term-en" style="margin-top:4px;font-size:14px;">${esc(t.en)}</div>` : ""}
        ${(t.aliases || []).length ? `<div style="margin-top:6px;font-size:12px;color:var(--muted);">別名：${esc(t.aliases.join("、"))}</div>` : ""}
      </div>

      <section class="md-section sec-universal">
        <h3>一句白話</h3>
        <div class="md-content"><p>${esc(t.plain)}</p></div>
      </section>

      ${t.looks_like ? `
        <section class="md-section">
          <h3>看起來是什麼效果</h3>
          <div class="md-content"><p>${esc(t.looks_like)}</p></div>
        </section>
      ` : ""}

      <section class="md-section sec-tech">
        <h3>怎麼用</h3>
        <div class="md-content">
          ${searchKw ? `<h4>搜尋關鍵字（點擊複製）</h4><div class="chip-row" style="margin-bottom:10px;">${searchKw}</div>` : ""}
          ${usage.ask_ai ? `<h4>跟 AI 怎麼說</h4><p>${esc(usage.ask_ai)}</p><button type="button" class="tool-btn" id="copyAskAiBtn" style="margin-bottom:10px;">📋 複製提問句</button>` : ""}
          ${usage.tools ? `<h4>入門工具或函式庫</h4><p>${esc(usage.tools)}</p>` : ""}
        </div>
      </section>

      <div class="cross-links">
        ${relCards.length ? `<div><div class="link-group-label">用到這個詞的素材卡（${relCards.length}）</div><div class="chip-row">${relCards.map(c => `<button type="button" class="link-chip" data-jump-card="${esc(c.id)}">${esc(c.title)}</button>`).join("")}</div></div>` : ""}
        ${relTerms.length ? `<div><div class="link-group-label">相關詞</div><div class="chip-row">${relTerms.map(rt => `<button type="button" class="link-chip" data-jump-term="${esc(rt.id)}">${esc(rt.zh)}</button>`).join("")}</div></div>` : ""}
      </div>
    `;

    const askBtn = document.getElementById("copyAskAiBtn");
    if (askBtn) askBtn.addEventListener("click", () => copyText(usage.ask_ai, "已複製 AI 提問句"));

    modalBackdrop.classList.remove("hidden");
    modalBody.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.add("hidden");
    modalBody.innerHTML = "";
    document.body.style.overflow = "";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  function resetFilters() {
    state.query = "";
    state.category = "全部";
    state.layer = "all";
    state.kind = "all";
    state.colorFamily = "";
    state.tag = "";
    state.demoOnly = false;
    searchInput.value = "";
    renderSecondaryChips();
    renderAll();
  }

  // Global event delegation
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      tabBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderAll();
    });
  });

  document.getElementById("brandHome").addEventListener("click", (ev) => {
    ev.preventDefault();
    state.tab = "library";
    tabBtns.forEach(b => b.classList.toggle("active", b.dataset.tab === "library"));
    resetFilters();
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderAll();
  });

  filterToggleBtn.addEventListener("click", () => {
    const open = secondaryFilters.classList.toggle("hidden");
    filterToggleBtn.setAttribute("aria-expanded", String(!open));
  });

  primaryPills.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".pill");
    if (!btn) return;
    if (btn.dataset.cat) state.category = btn.dataset.cat;
    if (btn.dataset.layer) state.layer = btn.dataset.layer;
    renderAll();
  });

  kindChips.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".chip");
    if (!btn) return;
    state.kind = btn.dataset.kind;
    renderSecondaryChips();
    renderAll();
  });

  colorChips.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".chip");
    if (!btn) return;
    state.colorFamily = state.colorFamily === btn.dataset.color ? "" : btn.dataset.color;
    renderSecondaryChips();
    renderAll();
  });

  tagChips.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".chip");
    if (!btn) return;
    state.tag = state.tag === btn.dataset.tag ? "" : btn.dataset.tag;
    renderSecondaryChips();
    renderAll();
  });

  demoOnlyBtn.addEventListener("click", () => {
    state.demoOnly = !state.demoOnly;
    renderSecondaryChips();
    renderAll();
  });

  resetFiltersBtn.addEventListener("click", resetFilters);
  emptyResetBtn.addEventListener("click", resetFilters);
  quickClearBtn.addEventListener("click", resetFilters);

  cardGrid.addEventListener("click", (ev) => {
    const card = ev.target.closest("[data-card-id]");
    if (card) openCardModal(card.dataset.cardId);
  });

  glossaryGrid.addEventListener("click", (ev) => {
    const tc = ev.target.closest("[data-term-id]");
    if (tc) openTermModal(tc.dataset.termId);
  });

  modalBody.addEventListener("click", (ev) => {
    const copyBtn = ev.target.closest("[data-copy-target]");
    if (copyBtn) {
      const el = document.getElementById(copyBtn.dataset.copyTarget);
      if (el) copyText(el.textContent, "已複製程式碼");
      return;
    }
    const hexBtn = ev.target.closest("[data-copy-hex]");
    if (hexBtn) {
      copyText(hexBtn.dataset.copyHex, "已複製色碼 " + hexBtn.dataset.copyHex);
      return;
    }
    const kwBtn = ev.target.closest("[data-copy-kw]");
    if (kwBtn) {
      copyText(kwBtn.dataset.copyKw, "已複製關鍵字");
      return;
    }
    const jumpCard = ev.target.closest("[data-jump-card]");
    if (jumpCard) {
      openCardModal(jumpCard.dataset.jumpCard);
      return;
    }
    const jumpTerm = ev.target.closest("[data-jump-term]");
    if (jumpTerm) {
      openTermModal(jumpTerm.dataset.jumpTerm);
      return;
    }
    const zoomImg = ev.target.closest("[data-zoom]");
    if (zoomImg) {
      openLightbox(zoomImg.dataset.zoom);
    }
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (ev) => {
    if (ev.target === modalBackdrop) closeModal();
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (ev) => {
    if (ev.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (!lightbox.classList.contains("hidden")) closeLightbox();
      else if (!modalBackdrop.classList.contains("hidden")) closeModal();
    }
  });

  function handleHash() {
    const h = location.hash || "";
    if (h.startsWith("#card=")) {
      const id = decodeURIComponent(h.slice(6));
      if (entryMap.has(id)) openCardModal(id, false);
    } else if (h.startsWith("#term=")) {
      const id = decodeURIComponent(h.slice(6));
      if (termMap.has(id)) openTermModal(id, false);
    }
  }
  window.addEventListener("hashchange", handleHash);

  async function init() {
    try {
      const res = await fetch("data/site-data.json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      siteData = await res.json();
      entryMap = new Map(siteData.entries.map(e => [e.id, e]));
      termMap = new Map(siteData.terms.map(t => [t.id, t]));
      brandMeta.textContent = `${siteData.meta.totalEntries} 張卡 · ${siteData.meta.termCount} 筆詞`;
      renderSecondaryChips();
      renderAll();
      handleHash();
    } catch (err) {
      brandMeta.textContent = "資料載入失敗";
      cardGrid.innerHTML = `<div class="empty-state"><p>無法載入素材資料：${esc(err.message)}</p></div>`;
    }
  }

  init();
})();
