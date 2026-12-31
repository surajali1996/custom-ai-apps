(function () {
  "use strict";

  const LANGUAGES = [
    { code: "en", label: "English" },
    { code: "bn", label: "বাংলা" },
    { code: "hi", label: "हिन्दी" },
    { code: "ta", label: "தமிழ்" },
  ];

  const UI_I18N = {
    en: {
      availableEntries: "Available Entries",
      counterLedger: "Counter Ledger",
      reviewsHeading: "Reviews & Comments",
      reviewsHint: "React or share how useful this app is before others download it.",
      discussionsLabel: "Open on GitHub Discussions",
      comingSoonShelf: "Coming Soon",
      emptyTitle: "Arriving Soon",
      emptyBody: "New custom apps are being prepared for this counter. Check the Guestbook to request one.",
      releaseSoon: "Release Coming Soon",
      downloadApk: "Download APK",
      reviewsBtn: "Reviews & Comments",
      openGuestbook: "Open Guestbook",
      translateLink: "Translate with Google Translate",
      installHeading: "How to install",
    },
    bn: {
      availableEntries: "তালিকাভুক্ত অ্যাপ",
      counterLedger: "কাউন্টার খাতা",
      reviewsHeading: "রিভিউ ও কমেন্ট",
      reviewsHint: "অ্যাপটি কতটা কাজের তা রিঅ্যাকশন ও কমেন্টে জানান।",
      discussionsLabel: "GitHub Discussions-এ খুলুন",
      comingSoonShelf: "শীঘ্রই আসছে",
      emptyTitle: "শীঘ্রই আসছে",
      emptyBody: "এই কাউন্টারের জন্য নতুন কাস্টম অ্যাপ তৈরি হচ্ছে। কোনো অ্যাপ চাইলে গেস্টবুকে লিখে জানান।",
      releaseSoon: "ডাউনলোড শীঘ্রই আসছে",
      downloadApk: "APK ডাউনলোড করুন",
      reviewsBtn: "রিভিউ ও কমেন্ট",
      openGuestbook: "গেস্টবুক খুলুন",
      translateLink: "Google Translate-এ পড়ুন",
      installHeading: "ইনস্টল পদ্ধতি",
    },
    hi: {
      availableEntries: "उपलब्ध ऐप्स",
      counterLedger: "काउंटर खाता",
      reviewsHeading: "समीक्षाएँ और टिप्पणियाँ",
      reviewsHint: "रिएक्शन दें या कमेंट में बताएं यह ऐप कितना उपयोगी है।",
      discussionsLabel: "GitHub Discussions पर खोलें",
      comingSoonShelf: "जल्द आ रहा है",
      emptyTitle: "जल्द आ रहा है",
      emptyBody: "इस काउंटर के लिए नए कस्टम ऐप्स तैयार किए जा रहे हैं। गेस्टबुक में अपना सुझाव लिखें।",
      releaseSoon: "डाउनलोड जल्द आ रहा है",
      downloadApk: "APK डाउनलोड करें",
      reviewsBtn: "समीक्षाएँ और टिप्पणियाँ",
      openGuestbook: "गेस्टबुक खोलें",
      translateLink: "Google Translate में पढ़ें",
      installHeading: "इंस्टॉल कैसे करें",
    },
    ta: {
      availableEntries: "உள்ள செயலிகள்",
      counterLedger: "கவுண்டர் குறிப்பேடு",
      reviewsHeading: "மதிப்புரைகள் & கருத்துகள்",
      reviewsHint: "இந்த செயலி எவ்வளவு பயனுள்ளது என்பதைப் பகிரவும்.",
      discussionsLabel: "GitHub Discussions இல் திறக்கவும்",
      comingSoonShelf: "விரைவில் வருகிறது",
      emptyTitle: "விரைவில் வருகிறது",
      emptyBody: "இந்தப் பிரிவிற்கான புதிய செயலிகள் தயாராகி வருகின்றன. விருந்தினர் புத்தகத்தில் கோரிக்கை வைக்கலாம்.",
      releaseSoon: "பதிவிறக்கம் விரைவில்",
      downloadApk: "APK பதிவிறக்கவும்",
      reviewsBtn: "மதிப்புரைகள் & கருத்துகள்",
      openGuestbook: "விருந்தினர் புத்தகத்தைத் திறக்கவும்",
      translateLink: "Google Translate இல் படிக்கவும்",
      installHeading: "நிறுவும் முறை",
    },
  };

  const CATEGORY_ICONS = {
    "Social Media": "M21 11.5a8.4 8.4 0 0 1-12.1 7.5L3 20l1.1-5.4A8.4 8.4 0 1 1 21 11.5Z",
    Education: "M12 3 2 8l10 5 10-5-10-5Zm-6 7.5V16c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-5.5",
    Games: "M6 12h4m-2-2v4m7-2h.01M18 10h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4c-1.5 0-2.5-.8-3.4-1.7a2.2 2.2 0 0 0-3.2 0C9.5 17.2 8.5 18 7 18a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z",
    "AI Tools": "M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2 2.1 2.1m0-11.4-2.1 2.1m-7.2 7.2-2.1 2.1",
    Trading: "M4 17l5-5 4 4 7-8m0 0h-5m5 0v5",
    Productivity: "M9 11l3 3 8-8M4 12a8 8 0 0 0 13.7 5.7",
    Utilities: "M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6 2.8 2.8 5.6-5.6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.8-2.8 2.3-2.3Z",
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem("aca-lang");
      if (saved && LANGUAGES.some((l) => l.code === saved)) return saved;
    } catch {}
    const bl = (navigator.language || "en").toLowerCase();
    if (bl.startsWith("bn")) return "bn";
    if (bl.startsWith("hi")) return "hi";
    if (bl.startsWith("ta")) return "ta";
    return "en";
  }

  const state = {
    catalog: {
      siteName: "AI Custom App",
      repoUrl: "https://github.com/surajali1996/custom-ai-apps",
      giscus: {
        repo: "surajali1996/custom-ai-apps",
        repoId: "R_kgDOWo55nQ",
        category: "General",
        categoryId: "DIC_kwDOWo55nc4DO1Yw",
      },
      categories: [],
      apps: [],
    },
    lang: detectLang(),
    activeCategoryId: null,
    activeAppId: null,
    isEntering: false,
    toastTimer: null,
  };

  const els = {
    sceneFront: document.getElementById("scene-front"),
    sceneInside: document.getElementById("scene-inside"),
    sceneCategory: document.getElementById("scene-category"),
    shopfrontFrame: document.getElementById("shopfront-frame"),
    doorwayPortal: document.getElementById("doorway-portal"),
    doorLeft: document.getElementById("door-left"),
    doorRight: document.getElementById("door-right"),
    openShopBtn: document.getElementById("open-shop-btn"),
    exitShopBtn: document.getElementById("exit-shop-btn"),
    insideHomeBtn: document.getElementById("inside-home-btn"),
    categoryHomeBtn: document.getElementById("category-home-btn"),
    backToShelvesBtn: document.getElementById("back-to-shelves-btn"),
    fasciaTitle: document.getElementById("fascia-title"),
    shelfWall: document.getElementById("shelf-wall"),
    deptSignTitle: document.getElementById("dept-sign-title"),
    deptSignSub: document.getElementById("dept-sign-sub"),
    pageIndexLabel: document.getElementById("page-index-label"),
    pageCountLabel: document.getElementById("page-count-label"),
    ledgerListHeading: document.getElementById("ledger-list-heading"),
    ledgerList: document.getElementById("ledger-list"),
    ledgerDetailPage: document.getElementById("ledger-detail-page"),
    reviewsSlip: document.getElementById("category-reviews-slip"),
    slipHeading: document.getElementById("slip-reviews-heading"),
    slipHint: document.getElementById("slip-reviews-hint"),
    slipDiscLink: document.getElementById("slip-discussions-link"),
    categoryGiscusMount: document.getElementById("category-giscus-mount"),
    globalLangSelect: document.getElementById("global-lang-select"),
    catLangSelect: document.getElementById("cat-lang-select"),
    topbarReviewsBtn: document.getElementById("topbar-reviews-btn"),
    openGeneralReviewsBtn: document.getElementById("open-general-reviews-btn"),
    guestbookModal: document.getElementById("guestbook-modal"),
    guestbookGiscusMount: document.getElementById("guestbook-giscus-mount"),
    ownerToolsBtn: document.getElementById("owner-tools-btn"),
    ownerModal: document.getElementById("owner-modal"),
    toolDriveUrl: document.getElementById("tool-drive-url"),
    toolConvertedUrl: document.getElementById("tool-converted-url"),
    toolName: document.getElementById("tool-name"),
    toolVersion: document.getElementById("tool-version"),
    toolCategory: document.getElementById("tool-category"),
    toolSize: document.getElementById("tool-size"),
    toolSummary: document.getElementById("tool-summary"),
    toolDescBn: document.getElementById("tool-desc-bn"),
    toolDescHi: document.getElementById("tool-desc-hi"),
    toolDescTa: document.getElementById("tool-desc-ta"),
    toolJsonOutput: document.getElementById("tool-json-output"),
    toolCopyBtn: document.getElementById("tool-copy-json-btn"),
    footerCopy: document.getElementById("footer-copy"),
    footerRepoLink: document.getElementById("footer-repo-link"),
    discussionsLink: document.getElementById("discussions-link"),
    toolEditLink: document.getElementById("tool-edit-github-link"),
    toast: document.getElementById("toast"),
  };

  function safeUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    try {
      const parsed = new URL(raw.trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function createIcon(pathD, size = 24) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathD);
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.7");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function showToast(msg) {
    clearTimeout(state.toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    state.toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label || "Copied");
    }
  }

  function setLanguage(lang) {
    if (!LANGUAGES.some((l) => l.code === lang)) return;
    state.lang = lang;
    els.globalLangSelect.value = lang;
    els.catLangSelect.value = lang;
    try {
      localStorage.setItem("aca-lang", lang);
    } catch {}
    renderShelves();
    if (!els.sceneCategory.hidden && state.activeCategoryId) {
      renderCategoryCounter(state.activeCategoryId, state.activeAppId, !els.reviewsSlip.hidden);
    }
  }

  function getLocalized(app, baseKey, i18nKey, lang) {
    const map = app[i18nKey];
    if (map && typeof map === "object" && typeof map[lang] === "string" && map[lang].trim()) {
      return { text: map[lang], translated: true };
    }
    return { text: app[baseKey] || "", translated: lang === "en" };
  }

  function getLocalizedNotes(app, lang) {
    const map = app.changelog_i18n;
    if (map && typeof map === "object" && Array.isArray(map[lang]) && map[lang].length) {
      return map[lang];
    }
    return Array.isArray(app.changelog) ? app.changelog : [];
  }

  function mountGiscus(container, term) {
    if (!container) return;
    container.innerHTML = "";
    const cfg = state.catalog.giscus || {};
    const giscusLang = ["en", "hi", "ta"].includes(state.lang) ? state.lang : "en";

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", cfg.repo || "surajali1996/custom-ai-apps");
    script.setAttribute("data-repo-id", cfg.repoId || "R_kgDOWo55nQ");
    script.setAttribute("data-category", cfg.category || "General");
    script.setAttribute("data-category-id", cfg.categoryId || "DIC_kwDOWo55nc4DO1Yw");
    script.setAttribute("data-mapping", "specific");
    script.setAttribute("data-term", term);
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", "dark_dimmed");
    script.setAttribute("data-lang", giscusLang);
    container.appendChild(script);
  }

  /* Scene Switching */
  function showScene(target) {
    els.sceneFront.hidden = target !== "front";
    els.sceneInside.hidden = target !== "inside";
    els.sceneCategory.hidden = target !== "category";
    window.scrollTo({ top: 0, behavior: "instant" });

    if (target !== "category") {
      els.reviewsSlip.hidden = true;
      els.categoryGiscusMount.innerHTML = "";
    }
    if (target === "front") {
      state.isEntering = false;
      els.doorwayPortal.classList.remove("is-open");
      els.shopfrontFrame.classList.remove("is-entering");
    }
  }

  function enterShop() {
    if (state.isEntering) return;
    state.isEntering = true;
    els.doorwayPortal.classList.add("is-open");
    setTimeout(() => {
      els.shopfrontFrame.classList.add("is-entering");
    }, 380);
    setTimeout(() => {
      showScene("inside");
      state.isEntering = false;
    }, 820);
  }

  /* Scene 2: Wall-Mounted Shelves */
  function renderShelves() {
    els.shelfWall.innerHTML = "";
    const cats = state.catalog.categories || [];
    const ui = UI_I18N[state.lang] || UI_I18N.en;

    // Split into architectural wooden wall ledges (4 top, remaining bottom)
    const rows = [cats.slice(0, 4), cats.slice(4)].filter((r) => r.length > 0);

    for (const rowCats of rows) {
      const rowEl = document.createElement("div");
      rowEl.className = "shelf-row";

      const itemsEl = document.createElement("div");
      itemsEl.className = "shelf-items" + (rowCats.length === 3 ? " shelf-items-3" : "");

      for (const cat of rowCats) {
        const catApps = state.catalog.apps.filter((a) => a.category === cat.id);
        const leadApp = catApps[0] || null;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shelf-booth";
        btn.id = "shelf-" + cat.id.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        btn.setAttribute("aria-label", `Open ${cat.label} shelf`);

        const objWrap = document.createElement("div");
        objWrap.className = "shelf-display-object";

        if (leadApp && leadApp.icon) {
          const img = document.createElement("img");
          img.src = leadApp.icon;
          img.alt = leadApp.name;
          img.className = "shelf-product-img";
          objWrap.appendChild(img);
        } else {
          const box = document.createElement("div");
          box.className = "shelf-reserved-box";
          box.appendChild(createIcon(CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.Utilities, 28));
          const lbl = document.createElement("span");
          lbl.className = "shelf-reserved-label";
          lbl.textContent = ui.comingSoonShelf;
          box.appendChild(lbl);
          objWrap.appendChild(box);
        }

        const plaque = document.createElement("div");
        plaque.className = "shelf-plaque";
        const name = document.createElement("span");
        name.className = "plaque-name";
        name.textContent = cat.label || cat.id;
        const meta = document.createElement("span");
        meta.className = "plaque-meta";
        meta.textContent =
          catApps.length > 0
            ? `${catApps.length} ${catApps.length === 1 ? "App" : "Apps"}`
            : cat.shelfNote || cat.subtitle || "";
        plaque.append(name, meta);

        btn.append(objWrap, plaque);
        btn.addEventListener("click", () => {
          openCategory(cat.id);
        });

        itemsEl.appendChild(btn);
      }

      const ledge = document.createElement("div");
      ledge.className = "shelf-ledge";
      ledge.setAttribute("aria-hidden", "true");

      rowEl.append(itemsEl, ledge);
      els.shelfWall.appendChild(rowEl);
    }
  }

  /* Scene 3: Category Counter & Open Hardcover Ledger Notebook (খাতা) */
  function openCategory(catId) {
    state.activeCategoryId = catId;
    const catApps = state.catalog.apps.filter((a) => a.category === catId);
    state.activeAppId = catApps[0]?.id || null;
    renderCategoryCounter(catId, state.activeAppId, false);
    showScene("category");
  }

  function renderCategoryCounter(catId, selectedAppId, keepReviewsOpen) {
    const cat = state.catalog.categories.find((c) => c.id === catId) || {
      id: catId,
      label: catId,
      subtitle: "",
    };
    const catApps = state.catalog.apps.filter((a) => a.category === catId);
    const ui = UI_I18N[state.lang] || UI_I18N.en;

    els.deptSignTitle.textContent = cat.label || cat.id;
    els.deptSignSub.textContent = cat.subtitle || "";
    els.pageIndexLabel.textContent = ui.counterLedger;
    els.ledgerListHeading.textContent = ui.availableEntries;
    els.pageCountLabel.textContent = String(catApps.length).padStart(2, "0");

    els.ledgerList.innerHTML = "";
    if (catApps.length === 0) {
      const li = document.createElement("li");
      li.className = "ledger-empty-note";
      li.setAttribute("lang", state.lang);
      const shortMap = {
        en: "No entries logged in this counter yet.",
        bn: "এই খাতায় এখনো কোনো অ্যাপ যুক্ত করা হয়নি।",
        hi: "इस खाते में अभी कोई ऐप दर्ज नहीं है।",
        ta: "இந்த குறிப்பேட்டில் இன்னும் செயலிகள் எதுவும் இல்லை.",
      };
      li.textContent = shortMap[state.lang] || shortMap.en;
      els.ledgerList.appendChild(li);
      renderEmptySpecPage(cat);
      els.reviewsSlip.hidden = true;
      els.categoryGiscusMount.innerHTML = "";
      return;
    }

    const activeApp = catApps.find((a) => a.id === selectedAppId) || catApps[0];
    state.activeAppId = activeApp.id;

    catApps.forEach((app, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ledger-item-btn" + (app.id === activeApp.id ? " is-active" : "");

      const num = document.createElement("span");
      num.className = "ledger-num";
      num.textContent = String(idx + 1).padStart(2, "0") + ".";

      const copy = document.createElement("span");
      copy.className = "ledger-entry-copy";
      const nm = document.createElement("span");
      nm.className = "ledger-entry-name";
      nm.textContent = app.name;
      const ver = document.createElement("span");
      ver.className = "ledger-entry-ver";
      ver.textContent = `v${app.version || "1.0.0"} · ${app.platform || "Android APK"}`;
      copy.append(nm, ver);

      btn.append(num, copy);
      btn.addEventListener("click", () => {
        renderCategoryCounter(catId, app.id, false);
      });
      li.appendChild(btn);
      els.ledgerList.appendChild(li);
    });

    renderAppSpecPage(activeApp);
    if (keepReviewsOpen) {
      openAppReviewsSlip(activeApp);
    } else {
      els.reviewsSlip.hidden = true;
      els.categoryGiscusMount.innerHTML = "";
    }
  }

  function renderEmptySpecPage(cat) {
    const ui = UI_I18N[state.lang] || UI_I18N.en;
    els.ledgerDetailPage.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "spec-empty";

    const icon = createIcon(CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.Utilities, 40);
    icon.style.color = "#8d6d36";

    const h3 = document.createElement("h3");
    h3.setAttribute("lang", state.lang);
    h3.textContent = ui.emptyTitle;

    const p = document.createElement("p");
    p.setAttribute("lang", state.lang);
    p.textContent = ui.emptyBody;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-paper-outline";
    btn.textContent = ui.openGuestbook;
    btn.addEventListener("click", openGuestbookModal);

    wrap.append(icon, h3, p, btn);
    els.ledgerDetailPage.appendChild(wrap);
  }

  function renderAppSpecPage(app) {
    const lang = state.lang;
    const ui = UI_I18N[lang] || UI_I18N.en;
    const dlHref = safeUrl(app.downloadUrl);

    els.ledgerDetailPage.innerHTML = "";

    const pageHead = document.createElement("div");
    pageHead.className = "page-header";
    const s1 = document.createElement("span");
    s1.textContent = app.category || "Custom";
    const s2 = document.createElement("span");
    s2.textContent = app.updated || "";
    pageHead.append(s1, s2);
    els.ledgerDetailPage.appendChild(pageHead);

    const head = document.createElement("div");
    head.className = "spec-head";
    if (app.icon) {
      const img = document.createElement("img");
      img.src = app.icon;
      img.alt = app.name;
      img.className = "spec-icon";
      head.appendChild(img);
    }
    const titleWrap = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.className = "spec-title";
    h3.textContent = app.name;
    const meta = document.createElement("p");
    meta.className = "spec-meta-line";
    meta.textContent = [`v${app.version || "1.0.0"}`, app.size, app.platform].filter(Boolean).join(" · ");
    titleWrap.append(h3, meta);
    head.appendChild(titleWrap);
    els.ledgerDetailPage.appendChild(head);

    // Language switcher right on the notebook page
    const langRow = document.createElement("div");
    langRow.className = "paper-lang-row";
    langRow.setAttribute("role", "group");
    langRow.setAttribute("aria-label", "Choose description language");
    for (const item of LANGUAGES) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "paper-lang-btn" + (lang === item.code ? " is-active" : "");
      b.id = "notebook-lang-" + item.code;
      b.textContent = item.label;
      b.addEventListener("click", () => setLanguage(item.code));
      langRow.appendChild(b);
    }
    els.ledgerDetailPage.appendChild(langRow);

    const locDesc = getLocalized(app, "description", "description_i18n", lang);
    const p = document.createElement("p");
    p.className = "spec-description";
    p.id = "notebook-description";
    p.setAttribute("lang", lang);
    p.textContent = locDesc.text;
    els.ledgerDetailPage.appendChild(p);

    if (!locDesc.translated && locDesc.text) {
      const tr = document.createElement("a");
      tr.className = "paper-translate-link";
      tr.target = "_blank";
      tr.rel = "noopener noreferrer";
      tr.href =
        "https://translate.google.com/?sl=auto&tl=" +
        encodeURIComponent(lang) +
        "&text=" +
        encodeURIComponent(locDesc.text) +
        "&op=translate";
      tr.textContent = ui.translateLink;
      els.ledgerDetailPage.appendChild(tr);
    }

    const notes = getLocalizedNotes(app, lang);
    if (notes.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "spec-notes";
      ul.setAttribute("lang", lang);
      for (const note of notes) {
        const li = document.createElement("li");
        li.textContent = note;
        ul.appendChild(li);
      }
      els.ledgerDetailPage.appendChild(ul);
    }

    if (app.sha256) {
      const hashBox = document.createElement("div");
      hashBox.className = "spec-hash";
      const code = document.createElement("code");
      code.textContent = "SHA-256: " + app.sha256;
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", () => copyText(app.sha256, "SHA-256 copied"));
      hashBox.append(code, copyBtn);
      els.ledgerDetailPage.appendChild(hashBox);
    }

    const actions = document.createElement("div");
    actions.className = "spec-actions";
    if (dlHref) {
      const dl = document.createElement("a");
      dl.className = "btn-download";
      dl.href = dlHref;
      dl.target = "_blank";
      dl.rel = "noopener noreferrer";
      dl.append(
        createIcon("M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", 16),
        document.createTextNode(ui.downloadApk)
      );
      actions.appendChild(dl);
    } else {
      const soon = document.createElement("span");
      soon.className = "btn-soon";
      soon.textContent = ui.releaseSoon;
      actions.appendChild(soon);
    }

    const revBtn = document.createElement("button");
    revBtn.type = "button";
    revBtn.className = "btn-paper-outline";
    revBtn.id = "notebook-reviews-btn";
    revBtn.append(
      createIcon("M21 11.5a8.4 8.4 0 0 1-12.1 7.5L3 20l1.1-5.4A8.4 8.4 0 1 1 21 11.5Z", 15),
      document.createTextNode(ui.reviewsBtn)
    );
    revBtn.addEventListener("click", () => {
      openAppReviewsSlip(app);
      els.reviewsSlip.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    actions.appendChild(revBtn);

    els.ledgerDetailPage.appendChild(actions);
  }

  function openAppReviewsSlip(app) {
    const ui = UI_I18N[state.lang] || UI_I18N.en;
    els.slipHeading.textContent = `${app.name} — ${ui.reviewsHeading}`;
    els.slipHint.textContent = ui.reviewsHint;
    els.slipDiscLink.textContent = ui.discussionsLabel;
    els.reviewsSlip.hidden = false;
    mountGiscus(els.categoryGiscusMount, "app:" + (app.id || "custom-app"));
  }

  function openGuestbookModal() {
    mountGiscus(els.guestbookGiscusMount, "site:general-feedback");
    els.guestbookModal.showModal();
  }

  /* Quiet Owner Tools: Google Drive Direct Link Converter */
  function convertDriveLink(raw) {
    const cleaned = (raw || "").trim();
    if (!cleaned) return { url: "", host: "Google Drive", error: "" };

    const patterns = [
      /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i,
      /drive\.google\.com\/open\?.*?[&?]id=([a-zA-Z0-9_-]+)/i,
      /drive\.google\.com\/uc\?.*?[&?]id=([a-zA-Z0-9_-]+)/i,
    ];
    for (const p of patterns) {
      const m = cleaned.match(p);
      if (m && m[1]) {
        return {
          url: "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(m[1]),
          host: "Google Drive",
          error: "",
        };
      }
    }
    const valid = safeUrl(cleaned);
    if (!valid) {
      return { url: "", host: "Direct Link", error: "Paste a valid Google Drive file link or https:// URL." };
    }
    return {
      url: valid,
      host: /github\.com/i.test(valid) ? "GitHub Releases" : "Direct HTTPS",
      error: "",
    };
  }

  function updateOwnerOutput() {
    const res = convertDriveLink(els.toolDriveUrl.value);
    if (els.toolDriveUrl.value.trim()) {
      els.toolConvertedUrl.hidden = false;
      els.toolConvertedUrl.className = "converter-output" + (res.error ? " is-error" : "");
      els.toolConvertedUrl.textContent = res.error || `Direct URL (${res.host}): ${res.url}`;
    } else {
      els.toolConvertedUrl.hidden = true;
    }

    const name = els.toolName.value.trim() || "New App";
    const cat = els.toolCategory.value || "Games";
    const enDesc = els.toolSummary.value.trim() || `Custom ${cat} app.`;
    const descMap = { en: enDesc };
    if (els.toolDescBn.value.trim()) descMap.bn = els.toolDescBn.value.trim();
    if (els.toolDescHi.value.trim()) descMap.hi = els.toolDescHi.value.trim();
    if (els.toolDescTa.value.trim()) descMap.ta = els.toolDescTa.value.trim();

    const entry = {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "new-app",
      name,
      version: els.toolVersion.value.trim() || "1.0.0",
      platform: "Android APK",
      category: cat,
      size: els.toolSize.value.trim() || "Release build",
      updated: new Date().toISOString().slice(0, 10),
      summary: enDesc,
      summary_i18n: descMap,
      description: enDesc,
      description_i18n: descMap,
      host: res.host,
      downloadUrl: res.url,
      sha256: "",
      requirements: "Android 8.0 or later",
      changelog: ["Initial release"],
    };

    els.toolJsonOutput.textContent = JSON.stringify(entry, null, 2);
  }

  function bindEvents() {
    [els.openShopBtn, els.doorLeft, els.doorRight].forEach((el) => {
      el.addEventListener("click", enterShop);
    });

    els.exitShopBtn.addEventListener("click", () => showScene("front"));
    els.insideHomeBtn.addEventListener("click", () => showScene("front"));
    els.categoryHomeBtn.addEventListener("click", () => showScene("front"));
    els.backToShelvesBtn.addEventListener("click", () => showScene("inside"));

    els.globalLangSelect.value = state.lang;
    els.catLangSelect.value = state.lang;
    els.globalLangSelect.addEventListener("change", (e) => setLanguage(e.target.value));
    els.catLangSelect.addEventListener("change", (e) => setLanguage(e.target.value));

    els.topbarReviewsBtn.addEventListener("click", openGuestbookModal);
    els.openGeneralReviewsBtn.addEventListener("click", openGuestbookModal);

    els.ownerToolsBtn.addEventListener("click", () => {
      updateOwnerOutput();
      els.ownerModal.showModal();
    });

    for (const input of [
      els.toolDriveUrl,
      els.toolName,
      els.toolVersion,
      els.toolCategory,
      els.toolSize,
      els.toolSummary,
      els.toolDescBn,
      els.toolDescHi,
      els.toolDescTa,
    ]) {
      input.addEventListener("input", updateOwnerOutput);
      input.addEventListener("change", updateOwnerOutput);
    }

    els.toolCopyBtn.addEventListener("click", () =>
      copyText(els.toolJsonOutput.textContent, "apps.json entry copied")
    );

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-close-modal"));
        if (target) target.close();
      });
    });

    els.guestbookModal.addEventListener("close", () => {
      els.guestbookGiscusMount.innerHTML = "";
    });

    [els.guestbookModal, els.ownerModal].forEach((m) => {
      m.addEventListener("click", (e) => {
        if (e.target === m) m.close();
      });
    });
  }

  async function init() {
    bindEvents();
    try {
      const res = await fetch("apps.json", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      state.catalog = {
        ...state.catalog,
        ...data,
        categories: Array.isArray(data.categories) ? data.categories : [],
        apps: Array.isArray(data.apps) ? data.apps : [],
      };
    } catch {
      showToast("Could not load catalog");
    }

    const name = state.catalog.siteName || "AI Custom App";
    els.fasciaTitle.textContent = name;
    els.insideHomeBtn.textContent = name;
    els.categoryHomeBtn.textContent = name;
    document.title = name + " — Digital App Boutique";
    els.footerCopy.textContent = "© " + new Date().getFullYear() + " " + name;

    const repoUrl = safeUrl(state.catalog.repoUrl);
    if (repoUrl) {
      const clean = repoUrl.replace(/\/$/, "");
      els.footerRepoLink.href = clean;
      els.discussionsLink.href = clean + "/discussions";
      els.slipDiscLink.href = clean + "/discussions";
      els.toolEditLink.href = clean + "/edit/main/apps.json";
    }

    els.toolCategory.innerHTML = "";
    for (const c of state.catalog.categories) {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.label || c.id;
      els.toolCategory.appendChild(opt);
    }

    renderShelves();
    updateOwnerOutput();
  }

  init();
})();
