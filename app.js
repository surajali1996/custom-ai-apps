(function () {
  "use strict";

  const DEFAULT_CATEGORIES = [
    { id: "Education", label: "Education", subtitle: "Study, quiz & learning apps", accent: "#2d9d78" },
    { id: "AI Tools", label: "AI Tools", subtitle: "Assistants & smart utilities", accent: "#3b8ea5" },
    { id: "Trading", label: "Trading", subtitle: "Terminals & market tools", accent: "#c98a2e" },
    { id: "Productivity", label: "Productivity", subtitle: "Notes, workflows & focus", accent: "#5f8d68" },
    { id: "Utilities", label: "Utilities", subtitle: "Daily helpers & tools", accent: "#6b8299" },
    { id: "Entertainment", label: "Entertainment", subtitle: "Media & interactive apps", accent: "#b86b52" },
  ];

  const CATEGORY_ICONS = {
    All: "M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z",
    Education: "M12 3 2 8l10 5 10-5-10-5Zm-6 7.5V16c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-5.5",
    "AI Tools": "M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2 2.1 2.1m0-11.4-2.1 2.1m-7.2 7.2-2.1 2.1",
    Trading: "M4 17l5-5 4 4 7-8m0 0h-5m5 0v5",
    Productivity: "M9 11l3 3 8-8M4 12a8 8 0 0 0 13.7 5.7",
    Utilities: "M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6 2.8 2.8 5.6-5.6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.8-2.8 2.3-2.3Z",
    Entertainment: "M8 5v14l11-7L8 5Z",
  };

  const state = {
    catalog: {
      siteName: "My Custom AI App",
      tagline: "",
      repoUrl: "https://github.com/surajali1996/custom-ai-apps",
      categories: DEFAULT_CATEGORIES,
      apps: [],
    },
    query: "",
    activeCategory: "All",
    toastTimer: null,
  };

  const els = {
    brandName: document.getElementById("site-brand-name"),
    tagline: document.getElementById("site-tagline"),
    footerCopy: document.getElementById("footer-copy"),
    repoNavLink: document.getElementById("repo-nav-link"),
    footerRepoLink: document.getElementById("footer-repo-link"),
    footerEditLink: document.getElementById("footer-edit-link"),
    toolEditLink: document.getElementById("tool-edit-github-link"),
    statTotal: document.getElementById("stat-total-apps"),
    statCats: document.getElementById("stat-total-categories"),
    statReady: document.getElementById("stat-ready-apps"),
    heroStage: document.getElementById("hero-stage"),
    heroEducationBtn: document.getElementById("hero-education-btn"),
    categoryDeck: document.getElementById("category-deck"),
    activeCategoryLabel: document.getElementById("active-category-label"),
    searchInput: document.getElementById("search-input"),
    appGrid: document.getElementById("app-grid"),
    themeToggle: document.getElementById("theme-toggle-btn"),
    iconMoon: document.getElementById("theme-icon-moon"),
    iconSun: document.getElementById("theme-icon-sun"),
    detailModal: document.getElementById("detail-modal"),
    detailTitle: document.getElementById("detail-title"),
    detailSubtitle: document.getElementById("detail-subtitle"),
    detailBody: document.getElementById("detail-body"),
    detailFooter: document.getElementById("detail-footer"),
    toolModal: document.getElementById("tool-modal"),
    openToolBtn: document.getElementById("open-tool-btn"),
    footerToolBtn: document.getElementById("footer-tool-btn"),
    toolDriveUrl: document.getElementById("tool-drive-url"),
    toolConvertedUrl: document.getElementById("tool-converted-url"),
    toolName: document.getElementById("tool-name"),
    toolVersion: document.getElementById("tool-version"),
    toolCategory: document.getElementById("tool-category"),
    toolSize: document.getElementById("tool-size"),
    toolSummary: document.getElementById("tool-summary"),
    toolSha256: document.getElementById("tool-sha256"),
    toolJsonOutput: document.getElementById("tool-json-output"),
    toolCopyBtn: document.getElementById("tool-copy-json-btn"),
    toast: document.getElementById("toast"),
  };

  function safeHttpsUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
      return "";
    } catch {
      return "";
    }
  }

  function safeColor(raw, fallback = "#38b593") {
    return typeof raw === "string" && /^#[0-9a-f]{3,8}$/i.test(raw) ? raw : fallback;
  }

  function convertDriveLink(raw) {
    const cleaned = (raw || "").trim();
    if (!cleaned) {
      return { url: "", host: "Google Drive", error: "" };
    }

    const patterns = [
      /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i,
      /drive\.google\.com\/open\?.*?[&?]id=([a-zA-Z0-9_-]+)/i,
      /drive\.google\.com\/uc\?.*?[&?]id=([a-zA-Z0-9_-]+)/i,
      /docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/([a-zA-Z0-9_-]+)/i,
    ];

    for (const pattern of patterns) {
      const match = cleaned.match(pattern);
      if (match && match[1]) {
        return {
          url: "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(match[1]),
          host: "Google Drive",
          error: "",
        };
      }
    }

    if (/drive\.google\.com/i.test(cleaned)) {
      return {
        url: "",
        host: "Google Drive",
        error: "Could not find a Drive file ID. Share the file itself (not a folder) and copy its link.",
      };
    }

    const valid = safeHttpsUrl(cleaned);
    if (!valid) {
      return {
        url: "",
        host: "Direct Link",
        error: "Enter a valid https:// URL or Google Drive share link.",
      };
    }

    const host = /github\.com/i.test(valid) ? "GitHub Releases" : "Direct HTTPS";
    return { url: valid, host, error: "" };
  }

  function showToast(message) {
    clearTimeout(state.toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    state.toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied to clipboard");
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      showToast(label || "Copied to clipboard");
    }
  }

  function syncThemeIcons() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    els.iconSun.style.display = isLight ? "none" : "block";
    els.iconMoon.style.display = isLight ? "block" : "none";
  }

  function toggleTheme() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      try {
        localStorage.setItem("mcai-theme", "dark");
      } catch {}
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      try {
        localStorage.setItem("mcai-theme", "light");
      } catch {}
    }
    syncThemeIcons();
  }

  function createSvgIcon(pathD, size = 16) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathD);
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function getMonogram(app) {
    if (app.monogram && typeof app.monogram === "string") {
      return app.monogram.slice(0, 2).toUpperCase();
    }
    const parts = (app.name || "AI").trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  }

  function getCategoryAccent(categoryId) {
    const found = state.catalog.categories.find((c) => c.id === categoryId);
    return safeColor(found?.accent, "#38b593");
  }

  function getAllCategoryItems() {
    const base = Array.isArray(state.catalog.categories) && state.catalog.categories.length
      ? [...state.catalog.categories]
      : [...DEFAULT_CATEGORIES];

    const known = new Set(base.map((c) => c.id));
    for (const app of state.catalog.apps) {
      if (app.category && !known.has(app.category)) {
        known.add(app.category);
        base.push({
          id: app.category,
          label: app.category,
          subtitle: "Custom apps",
          accent: safeColor(app.accent, "#38b593"),
        });
      }
    }

    return [
      { id: "All", label: "All Apps", subtitle: "Everything uploaded", accent: "#38b593" },
      ...base,
    ];
  }

  function selectCategory(categoryId, shouldScroll = false) {
    state.activeCategory = categoryId;
    els.activeCategoryLabel.textContent =
      categoryId === "All" ? "All Apps" : categoryId;
    renderCategoryDeck();
    renderGrid();
    if (shouldScroll) {
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderCategoryDeck() {
    els.categoryDeck.innerHTML = "";
    const items = getAllCategoryItems();

    for (const cat of items) {
      const count =
        cat.id === "All"
          ? state.catalog.apps.length
          : state.catalog.apps.filter((a) => a.category === cat.id).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-tile" + (state.activeCategory === cat.id ? " is-active" : "");
      btn.id = "cat-tile-" + cat.id.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      btn.setAttribute("aria-pressed", String(state.activeCategory === cat.id));

      const top = document.createElement("div");
      top.className = "category-tile-top";

      const icon = document.createElement("span");
      icon.className = "category-icon";
      icon.style.setProperty("--cat-color", safeColor(cat.accent, "#38b593"));
      icon.appendChild(createSvgIcon(CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.Utilities, 17));

      const badge = document.createElement("span");
      badge.className = "category-count";
      badge.textContent = String(count);

      top.append(icon, badge);

      const copy = document.createElement("div");
      const name = document.createElement("span");
      name.className = "category-name";
      name.textContent = cat.label || cat.id;
      const sub = document.createElement("span");
      sub.className = "category-sub";
      sub.textContent = cat.subtitle || "";
      copy.append(name, sub);

      btn.append(top, copy);
      btn.addEventListener("click", () => selectCategory(cat.id, false));
      els.categoryDeck.appendChild(btn);
    }
  }

  function populateCategorySelect() {
    const items = getAllCategoryItems().filter((c) => c.id !== "All");
    els.toolCategory.innerHTML = "";
    for (const cat of items) {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.label || cat.id;
      els.toolCategory.appendChild(opt);
    }
  }

  function renderStats() {
    const apps = state.catalog.apps;
    const ready = apps.filter((a) => Boolean(safeHttpsUrl(a.downloadUrl))).length;
    const catCount = getAllCategoryItems().length - 1;
    els.statTotal.textContent = String(apps.length);
    els.statCats.textContent = String(catCount);
    els.statReady.textContent = String(ready);
  }

  function getFilteredApps() {
    const q = state.query.trim().toLowerCase();
    return state.catalog.apps.filter((app) => {
      const matchCat =
        state.activeCategory === "All" || app.category === state.activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [
        app.name,
        app.version,
        app.category,
        app.platform,
        app.summary,
        app.host,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function attachCardTilt(card) {
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * 8;
      const ry = (x - 0.5) * 9;
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      card.style.transform = `translateY(-4px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }

  function attachHeroParallax() {
    const stage = els.heroStage;
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!stage || !canHover || reduced) return;

    const hero = stage.closest(".hero");
    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stage.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
    });

    hero.addEventListener("pointerleave", () => {
      stage.style.transform = "";
    });
  }

  function buildAppCard(app) {
    const card = document.createElement("article");
    card.className = "app-card";
    card.id = "app-card-" + (app.id || "item");

    const head = document.createElement("div");
    head.className = "card-head";

    const identity = document.createElement("div");
    identity.className = "app-identity";

    const badge = document.createElement("div");
    badge.className = "app-monogram";
    badge.textContent = getMonogram(app);
    badge.style.setProperty("--app-color", safeColor(app.accent, getCategoryAccent(app.category)));

    const titleWrap = document.createElement("div");
    titleWrap.className = "app-title-wrap";
    const title = document.createElement("h3");
    title.className = "app-title";
    title.textContent = app.name || "Untitled App";
    const platform = document.createElement("div");
    platform.className = "app-platform";
    platform.textContent = [app.category || "Custom", app.platform || "Android APK"].join(" · ");
    titleWrap.append(title, platform);
    identity.append(badge, titleWrap);

    const downloadHref = safeHttpsUrl(app.downloadUrl);
    const status = document.createElement("span");
    status.className = "status-tag " + (downloadHref ? "is-ready" : "is-pending");
    status.textContent = downloadHref ? "Ready" : "Link pending";

    head.append(identity, status);

    const summary = document.createElement("p");
    summary.className = "app-summary";
    summary.textContent = app.summary || "";

    const meta = document.createElement("div");
    meta.className = "app-meta";
    for (const item of ["v" + (app.version || "1.0.0"), app.size || "", app.updated || ""].filter(Boolean)) {
      const span = document.createElement("span");
      span.textContent = item;
      meta.appendChild(span);
    }

    const actions = document.createElement("div");
    actions.className = "card-actions";

    if (downloadHref) {
      const dl = document.createElement("a");
      dl.className = "btn btn-primary btn-sm";
      dl.href = downloadHref;
      dl.target = "_blank";
      dl.rel = "noopener noreferrer";
      dl.append(
        createSvgIcon("M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", 15),
        document.createTextNode("Download")
      );
      actions.appendChild(dl);
    } else {
      const addLinkBtn = document.createElement("button");
      addLinkBtn.type = "button";
      addLinkBtn.className = "btn btn-pending btn-sm";
      addLinkBtn.append(
        createSvgIcon("M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07", 14),
        document.createTextNode("Add Link")
      );
      addLinkBtn.addEventListener("click", () => openToolModal(app));
      actions.appendChild(addLinkBtn);
    }

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "btn btn-secondary btn-sm";
    detailBtn.textContent = "Details";
    detailBtn.addEventListener("click", () => openDetailModal(app));
    actions.appendChild(detailBtn);

    card.append(head, summary, meta, actions);
    attachCardTilt(card);
    return card;
  }

  function buildAddSlotCard(preselectedCat) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "add-card";
    btn.id = "add-app-slot-card";

    const top = document.createElement("div");
    const iconWrap = document.createElement("div");
    iconWrap.className = "add-card-icon";
    iconWrap.appendChild(createSvgIcon("M12 5v14M5 12h14", 20));
    const heading = document.createElement("h3");
    heading.textContent =
      preselectedCat && preselectedCat !== "All"
        ? `Add ${preselectedCat} app`
        : "Add a new custom app";
    const desc = document.createElement("p");
    desc.textContent =
      "Paste a Google Drive share link or GitHub Release URL to generate the ready-to-paste apps.json entry.";
    top.append(iconWrap, heading, desc);

    btn.appendChild(top);
    btn.addEventListener("click", () =>
      openToolModal(null, preselectedCat && preselectedCat !== "All" ? preselectedCat : "Education")
    );
    return btn;
  }

  function renderGrid() {
    els.appGrid.innerHTML = "";
    const filtered = getFilteredApps();

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";

      const icon = document.createElement("div");
      icon.className = "empty-icon";
      icon.appendChild(
        createSvgIcon(CATEGORY_ICONS[state.activeCategory] || CATEGORY_ICONS.Utilities, 24)
      );

      const h3 = document.createElement("h3");
      const p = document.createElement("p");

      if (state.query.trim()) {
        h3.textContent = "No matching apps found";
        p.textContent = `Nothing matched "${state.query.trim()}" in ${state.activeCategory === "All" ? "all categories" : state.activeCategory}.`;
      } else {
        h3.textContent = `No ${state.activeCategory} apps uploaded yet`;
        p.textContent = `Upload your ${state.activeCategory} APK to Google Drive, then use the Add Link tool to generate its entry in apps.json.`;
      }

      const actions = document.createElement("div");
      actions.className = "empty-actions";

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-primary btn-sm";
      addBtn.textContent =
        state.activeCategory === "All"
          ? "Add First App"
          : `Add ${state.activeCategory} App`;
      addBtn.addEventListener("click", () =>
        openToolModal(null, state.activeCategory === "All" ? "Education" : state.activeCategory)
      );

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn btn-secondary btn-sm";
      resetBtn.textContent = "Show All Apps";
      resetBtn.addEventListener("click", () => {
        state.query = "";
        els.searchInput.value = "";
        selectCategory("All", false);
      });

      actions.append(addBtn, resetBtn);
      empty.append(icon, h3, p, actions);
      els.appGrid.appendChild(empty);
      return;
    }

    for (const app of filtered) {
      els.appGrid.appendChild(buildAppCard(app));
    }

    if (!state.query.trim()) {
      els.appGrid.appendChild(buildAddSlotCard(state.activeCategory));
    }
  }

  function openDetailModal(app) {
    const downloadHref = safeHttpsUrl(app.downloadUrl);
    els.detailTitle.textContent = app.name || "App Details";
    els.detailSubtitle.textContent = [
      "Version " + (app.version || "1.0.0"),
      app.category || "Custom",
      app.platform || "Android APK",
    ].join(" · ");

    els.detailBody.innerHTML = "";

    const desc = document.createElement("p");
    desc.className = "detail-description";
    desc.textContent = app.description || app.summary || "";
    els.detailBody.appendChild(desc);

    const grid = document.createElement("div");
    grid.className = "detail-grid";
    for (const [k, v] of [
      ["File size", app.size || "Not listed"],
      ["Updated", app.updated || "Not listed"],
      ["Host", downloadHref ? app.host || "Direct link" : "Link pending"],
      ["Requirements", app.requirements || "Android 8.0 or later"],
    ]) {
      const box = document.createElement("div");
      box.className = "detail-kv";
      const label = document.createElement("div");
      label.className = "detail-label";
      label.textContent = k;
      const val = document.createElement("div");
      val.className = "detail-value";
      val.textContent = v;
      box.append(label, val);
      grid.appendChild(box);
    }
    els.detailBody.appendChild(grid);

    if (app.sha256) {
      const sec = document.createElement("div");
      sec.className = "detail-section";
      const h4 = document.createElement("h4");
      h4.textContent = "SHA-256 Checksum";
      const hashBox = document.createElement("div");
      hashBox.className = "hash-box";
      const code = document.createElement("code");
      code.textContent = app.sha256;
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-secondary btn-sm";
      copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", () => copyText(app.sha256, "SHA-256 copied"));
      hashBox.append(code, copyBtn);
      sec.append(h4, hashBox);
      els.detailBody.appendChild(sec);
    }

    if (Array.isArray(app.changelog) && app.changelog.length > 0) {
      const sec = document.createElement("div");
      sec.className = "detail-section";
      const h4 = document.createElement("h4");
      h4.textContent = "Release notes";
      const ul = document.createElement("ul");
      ul.className = "clean-list";
      for (const note of app.changelog) {
        const li = document.createElement("li");
        li.textContent = note;
        ul.appendChild(li);
      }
      sec.append(h4, ul);
      els.detailBody.appendChild(sec);
    }

    const installSec = document.createElement("div");
    installSec.className = "detail-section";
    const ih4 = document.createElement("h4");
    ih4.textContent = "How to install (Android APK)";
    const iol = document.createElement("ol");
    iol.className = "clean-list";
    for (const step of [
      "Tap Download to save the APK file to your phone.",
      "Open the file from your Downloads folder.",
      "Allow your browser or file manager to install unknown apps if prompted, then tap Install.",
    ]) {
      const li = document.createElement("li");
      li.textContent = step;
      iol.appendChild(li);
    }
    installSec.append(ih4, iol);
    els.detailBody.appendChild(installSec);

    els.detailFooter.innerHTML = "";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-secondary btn-sm";
    closeBtn.textContent = "Close";
    closeBtn.addEventListener("click", () => els.detailModal.close());
    els.detailFooter.appendChild(closeBtn);

    if (downloadHref) {
      const dl = document.createElement("a");
      dl.className = "btn btn-primary btn-sm";
      dl.href = downloadHref;
      dl.target = "_blank";
      dl.rel = "noopener noreferrer";
      dl.append(
        createSvgIcon("M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", 15),
        document.createTextNode("Download APK")
      );
      els.detailFooter.appendChild(dl);
    } else {
      const linkBtn = document.createElement("button");
      linkBtn.type = "button";
      linkBtn.className = "btn btn-primary btn-sm";
      linkBtn.textContent = "Generate Link Entry";
      linkBtn.addEventListener("click", () => {
        els.detailModal.close();
        openToolModal(app);
      });
      els.detailFooter.appendChild(linkBtn);
    }

    els.detailModal.showModal();
  }

  function updateToolOutput() {
    const result = convertDriveLink(els.toolDriveUrl.value);
    if (els.toolDriveUrl.value.trim()) {
      els.toolConvertedUrl.hidden = false;
      if (result.error) {
        els.toolConvertedUrl.className = "converter-output is-error";
        els.toolConvertedUrl.textContent = result.error;
      } else {
        els.toolConvertedUrl.className = "converter-output";
        els.toolConvertedUrl.textContent = `Direct URL (${result.host}): ${result.url}`;
      }
    } else {
      els.toolConvertedUrl.hidden = true;
    }

    const name = els.toolName.value.trim() || "New Custom App";
    const category = els.toolCategory.value || "Education";
    const id = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const today = new Date().toISOString().slice(0, 10);

    const entry = {
      id: id || "new-app",
      name,
      version: els.toolVersion.value.trim() || "1.0.0",
      platform: "Android APK",
      category,
      size: els.toolSize.value.trim() || "0 MB",
      updated: today,
      summary:
        els.toolSummary.value.trim() ||
        `Custom ${category} build hosted on ${result.host}.`,
      description:
        els.toolSummary.value.trim() ||
        `Custom ${category} build hosted on ${result.host}.`,
      host: result.host,
      downloadUrl: result.url,
      sha256: els.toolSha256.value.trim(),
      accent: getCategoryAccent(category),
      monogram: getMonogram({ name }),
      requirements: "Android 8.0 or later",
      changelog: ["Initial release"],
    };

    els.toolJsonOutput.textContent = JSON.stringify(entry, null, 2);
  }

  function openToolModal(prefill, defaultCategory = "Education") {
    if (prefill) {
      els.toolDriveUrl.value = prefill.downloadUrl || "";
      els.toolName.value = prefill.name || "";
      els.toolVersion.value = prefill.version || "1.0.0";
      els.toolCategory.value = prefill.category || defaultCategory;
      els.toolSize.value = prefill.size || "";
      els.toolSummary.value = prefill.summary || "";
      els.toolSha256.value = prefill.sha256 || "";
    } else {
      els.toolDriveUrl.value = "";
      els.toolName.value = "";
      els.toolVersion.value = "1.0.0";
      els.toolCategory.value = defaultCategory;
      els.toolSize.value = "";
      els.toolSummary.value = "";
      els.toolSha256.value = "";
    }
    updateToolOutput();
    els.toolModal.showModal();
    setTimeout(() => els.toolDriveUrl.focus(), 40);
  }

  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);

    els.heroEducationBtn.addEventListener("click", () => {
      selectCategory("Education", true);
    });

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderGrid();
    });

    els.openToolBtn.addEventListener("click", () =>
      openToolModal(null, state.activeCategory === "All" ? "Education" : state.activeCategory)
    );
    els.footerToolBtn.addEventListener("click", () =>
      openToolModal(null, state.activeCategory === "All" ? "Education" : state.activeCategory)
    );

    for (const input of [
      els.toolDriveUrl,
      els.toolName,
      els.toolVersion,
      els.toolCategory,
      els.toolSize,
      els.toolSummary,
      els.toolSha256,
    ]) {
      input.addEventListener("input", updateToolOutput);
      input.addEventListener("change", updateToolOutput);
    }

    els.toolCopyBtn.addEventListener("click", () => {
      copyText(els.toolJsonOutput.textContent, "apps.json entry copied");
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-close-modal"));
        if (target) target.close();
      });
    });

    for (const modal of [els.detailModal, els.toolModal]) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.close();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (
        e.key === "/" &&
        document.activeElement !== els.searchInput &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) &&
        !els.detailModal.open &&
        !els.toolModal.open
      ) {
        e.preventDefault();
        els.searchInput.focus();
      }
    });
  }

  async function init() {
    syncThemeIcons();
    attachHeroParallax();
    bindEvents();

    try {
      const response = await fetch("apps.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Failed to load apps.json");
      const data = await response.json();
      state.catalog = {
        ...state.catalog,
        ...data,
        categories: Array.isArray(data.categories) && data.categories.length
          ? data.categories
          : DEFAULT_CATEGORIES,
        apps: Array.isArray(data.apps) ? data.apps : [],
      };
    } catch {
      showToast("Could not load apps.json");
    }

    const name = state.catalog.siteName || "My Custom AI App";
    els.brandName.textContent = name;
    document.title = name + " — Custom App Downloads";
    if (state.catalog.tagline) {
      els.tagline.textContent = state.catalog.tagline;
    }
    els.footerCopy.textContent = "© " + new Date().getFullYear() + " " + name;

    const repoUrl = safeHttpsUrl(state.catalog.repoUrl);
    if (repoUrl) {
      els.repoNavLink.href = repoUrl;
      els.footerRepoLink.href = repoUrl;
      const editUrl = repoUrl.replace(/\/$/, "") + "/edit/main/apps.json";
      els.footerEditLink.href = editUrl;
      els.toolEditLink.href = editUrl;
    }

    populateCategorySelect();
    renderStats();
    renderCategoryDeck();
    renderGrid();
    updateToolOutput();
  }

  init();
})();
