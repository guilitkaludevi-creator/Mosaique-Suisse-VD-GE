/* ==========================================================================
   Mosaïque Suisse · VD & GE — Contrôleur SPA complet (app.js)
   16 pages, 0 paywall, 100 % localStorage, compatible file:// et GitHub Pages.
   ========================================================================== */
(() => {
  "use strict";

  const {
    SOURCES, NAV, ROADMAP_9M, FR_CH_BRIDGE, MAP_NODES, MAP_EDGES, MAP_DESCRIPTIONS,
    ESTABLISHMENTS, ACTORS, FINANCING, HEALTH_POLICY,
    RESTAURATION_DATA, JOBS, SUPPORT_JOBS, SUPPORT_MATRIX,
    MEETINGS, FORMEL_INFORMEL,
    QUALITY_TOOLS, ADVERSE_EVENTS, REX_GUIDE, INSPECTION_GUIDE, DOCUMENTS, SOFTWARES, RH_DATA,
    GLOSSARY_TERMS, DIRECTORY_DOMAINS, DIRECTORY_ESTABLISHMENTS, COURS_2541, EXERCICES_2541, COURS_EMS_MANDEMENT
  } = window.SUISSE_DATA;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const stage = $("#page-stage");
  const sidebar = $("#sidebar");
  const dialog = $("#app-dialog");
  const dialogContent = $("#dialog-content");
  const dialogKicker = $("#dialog-kicker");
  const toastEl = $("#toast");
  const mobileMenuQuery = matchMedia("(max-width: 900px)");

  const STORE = {
    theme: "mosaique-ch-theme",
    favorites: "mosaique-ch-favorites",
    roadmap: "mosaique-ch-roadmap-checks",
    docChecks: "mosaique-ch-doc-checks",
    dirStatus: "mosaique-ch-dir-status",
    exoDone: "mosaique-ch-exo-done",
    exoNotes: "mosaique-ch-exo-notes",
    emsExoDone: "mosaique-ch-ems-exo-done",
    emsExoNotes: "mosaique-ch-ems-exo-notes"
  };
  const TARGET_DATE = new Date("2027-09-20T09:00:00+02:00");

  function readJSON(k, fb) {
    try { return JSON.parse(localStorage.getItem(k) || "null") ?? fb; }
    catch { return fb; }
  }
  function writeJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch { showToast("Impossible d'enregistrer localement."); return false; }
  }
  function esc(v = "") {
    return String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function rich(v = "") {
    return esc(v).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function icon(name, size = 18) {
    const p = {
      home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/>',
      building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4M8 7h1m6 0h1M8 11h1m6 0h1"/>',
      briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11 0v2h4v-2"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
      network: '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="m10.5 7.5-4 9m7-9 4 9M8 19h8"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      people: '<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/>',
      search: '<circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
      moon: '<path d="M20.6 15.3A8.5 8.5 0 0 1 8.7 3.4 8.5 8.5 0 1 0 20.6 15.3Z"/>',
      close: '<path d="m18 6-12 12M6 6l12 12"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
      arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
      "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
      "chevron-down": '<path d="m6 9 6 6 6-6"/>',
      external: '<path d="M14 3h7v7m0-7L10 14"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
      star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 6h8m-8 4h8"/>',
      heart: '<path d="M20.8 8.7c0 4.4-8.8 10.1-8.8 10.1S3.2 13.1 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z"/>',
      spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>',
      reset: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
      shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
      chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8 9h8m-8 4h8m-8 4h5"/>',
      layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
      rotate: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.9-2L20 12M4 12l2.5 5a7 7 0 0 0 11.9-2"/>',
      zoomin: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4m-5-8v6m-3-3h6"/>',
      headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z"/>',
      move: '<path d="M12 3v18m-4-4 4 4 4-4M8 7l4-4 4 4M3 12h18m-4-4 4 4-4 4M7 8l-4 4 4 4"/>'
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p[name] || p.info}</svg>`;
  }
  function hydrateIcons(root = document) {
    $$("[data-icon]", root).forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  }
  function sourceLinks(ids = []) {
    const list = (ids || []).map(id => SOURCES[id]).filter(Boolean);
    if (!list.length) return "";
    return `<div class="source-links" aria-label="Sources officielles">${list.map(s => `<a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${icon("external", 13)}<span>${esc(s.label)}</span></a>`).join("")}</div>`;
  }
  function cantonBadge(canton = "CH") {
    const cls = /Vaud/i.test(canton) && !/GE/i.test(canton) ? "is-vd"
      : /Genève/i.test(canton) && !/VD/i.test(canton) ? "is-ge" : "is-both";
    const lbl = cls === "is-vd" ? "VD" : cls === "is-ge" ? "GE" : canton === "VD & GE" ? "VD & GE" : "CH";
    return `<span class="canton-pill ${cls}">${esc(lbl)}</span>`;
  }
  function tagColor(text = "") {
    if (/Sanitaire|Finance|Gouvernance|IT|Logistique|Soins/i.test(text)) return "sky";
    if (/Grand âge|Restauration|Droits|Dialogue/i.test(text)) return "gold";
    if (/Handicap|Qualité|Intendance|Participation/i.test(text)) return "mint";
    if (/RH|Technique|Formation|Clinique/i.test(text)) return "violet";
    return "coral";
  }
  function formalityBadge(f = "") {
    const cls = f === "Formel" ? "is-formal" : f === "Semi-formel" ? "is-semi" : "is-informal";
    return `<span class="formality-pill ${cls}">${esc(f)}</span>`;
  }

  const state = {
    page: "accueil",
    favorites: readJSON(STORE.favorites, []),
    roadmap: readJSON(STORE.roadmap, {}),
    docChecks: readJSON(STORE.docChecks, {}),
    dirStatus: readJSON(STORE.dirStatus, {}),
    // Filters & queries
    estQuery: "", estCanton: "Tout", estFamily: "Tout", estPage: 1,
    dirQuery: "", dirCanton: "Tout", dirDomain: "Tout", dirFitOnly: false, dirTrackFilter: "Tout", dirView: "cards", dirPage: 1,
    actQuery: "", actCanton: "Tout", actType: "Tout", actPage: 1,
    jobQuery: "", jobSector: "Tout",
    supQuery: "", supFamily: "Tout",
    meetQuery: "", meetKind: "Tout", meetFormality: "Tout", meetTab: "instances",
    subtextCtx: "Tout", subtextRevealed: new Set(),
    glQuery: "", glCat: "Tout", glLetter: "Tout", glTab: "glossaire", glPage: 1,
    restTab: "modeles", iddsiLevel: 4,
    qualTab: "referentiels", cirsLevel: 3, docCat: "Tout", docQuery: "", swQuery: "",
    rhTab: "co",
    c2541Tab: "diagnostic",
    crisisOpen: new Set(),
    exoCat: "Tout", exoOpenSolutions: new Set(), exoInputs: {}, exoResults: {},
    exoDone: readJSON(STORE.exoDone, {}),
    exoNotes: readJSON(STORE.exoNotes, {}),
    budVoted: 1250000, budSpent: 720000, budCommitted: 260000, budMonth: 8,
    quizAnswers: {},
    emsTab: "diagnostic",
    emsCrisisOpen: new Set(),
    emsQuizAnswers: {},
    emsExoCat: "Tout", emsExoOpenSolutions: new Set(), emsExoInputs: {}, emsExoResults: {},
    emsExoDone: readJSON(STORE.emsExoDone, {}),
    emsExoNotes: readJSON(STORE.emsExoNotes, {}),
    // Calculators
    simBrut: 110000, simCanton: "GE", simIns: "LAMal", simFx: 1.07,
    foodBeds: 80, foodCost: 11.5, foodStaffMeals: 20, foodTexturePct: 30,
    etpCanton: "GE", etpBeds: 80, etpRatio: 0.9, etpPct: 80,
    // Flashcards
    fcDeck: "etablissements", fcQuery: "", fcStudy: false, fcTodo: false, fcIdx: 0, fcFlip: new Set(), fcSeed: 0,
    // Map 3D
    mapFilter: "Tout",
    mapSelected: "direction",
    mapPositions: Object.fromEntries(MAP_NODES.map(n => [n.id, { x: (n.x - 500) * 0.85, y: (300 - n.y) * 0.85, z: n.z || 0 }])),
    mapRot: { x: 10, y: 352, z: 0 },
    mapZoom: 1,
    mapPersp: 1050,
    toastTimer: 0
  };

  window.SUISSE_FLASHCARDS?.configure({
    esc, icon,
    onChange: () => { syncTopbarCountdown(); }
  });
  window.SUISSE_AUDIO?.configure({
    esc, icon,
    onToast: showToast,
    onRenderPage: () => { if (state.page === "audio") renderPage("audio", { pushHash: false }); }
  });

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  function daysRemaining() {
    const diff = TARGET_DATE.getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 86400000));
  }

  function masteryStats() {
    const allTasks = ROADMAP_9M.flatMap(m => m.tasks);
    const doneTasks = allTasks.filter(t => state.roadmap[t.id]).length;
    const roadPct = allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0;
    const fc = window.SUISSE_FLASHCARDS?.getStats() || { total: 0, mastered: 0, pct: 0 };
    const globalPct = Math.round(roadPct * 0.55 + fc.pct * 0.45);
    return { doneTasks, totalTasks: allTasks.length, roadPct, fc, globalPct };
  }

  function syncTopbarCountdown() {
    const el = $("#topbar-countdown-text");
    if (!el) return;
    const d = daysRemaining();
    const st = masteryStats();
    el.textContent = `J-${d} · ${st.globalPct}%`;
  }

  function sectionHead(eyebrow, titleHtml, lede, actions = "") {
    return `<div class="section-head">
      <div><span class="eyebrow">${esc(eyebrow)}</span><h1>${titleHtml}</h1><p class="lede">${lede}</p></div>
      ${actions ? `<div class="head-actions">${actions}</div>` : ""}
    </div>`;
  }

  function favButton(id) {
    const saved = state.favorites.includes(id);
    return `<button type="button" class="favorite-button${saved ? " is-saved" : ""}" data-action="favorite" data-id="${esc(id)}" aria-label="${saved ? "Retirer des" : "Ajouter aux"} favoris" aria-pressed="${saved}">${icon("star", 17)}</button>`;
  }

  function paginate(list, page, pageSize = 9) {
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return { slice: list.slice(start, start + pageSize), safePage, totalPages };
  }
  function paginationHtml(group, safePage, totalPages, total) {
    if (totalPages <= 1) return "";
    return `<div class="result-pagination">
      <button type="button" class="button subtle" data-action="paginate" data-group="${group}" data-page="${safePage - 1}" ${safePage <= 1 ? "disabled" : ""}>← Précédent</button>
      <span class="page-status">Page ${safePage} / ${totalPages} · ${total} résultats</span>
      <button type="button" class="button subtle" data-action="paginate" data-group="${group}" data-page="${safePage + 1}" ${safePage >= totalPages ? "disabled" : ""}>Suivant →</button>
    </div>`;
  }

  function navMarkup() {
    const groups = [...new Set(NAV.map(n => n.group))];
    return groups.map(g => `<div class="nav-group"><div class="nav-heading">${esc(g)}</div>${NAV.filter(n => n.group === g).map(n => {
      const cnt = n.id === "etablissements" ? `<span class="nav-count">${ESTABLISHMENTS.length}</span>`
        : n.id === "annuaire" ? `<span class="nav-count">${DIRECTORY_ESTABLISHMENTS.length}</span>`
        : n.id === "glossaire" ? `<span class="nav-count">${GLOSSARY_TERMS.length}</span>` : "";
      return `<button type="button" class="nav-link${state.page === n.id ? " is-active" : ""}" data-nav="${n.id}"${state.page === n.id ? ' aria-current="page"' : ""}><span class="nav-icon">${icon(n.icon)}</span><span class="nav-text">${esc(n.label)}</span>${cnt}</button>`;
    }).join("")}</div>`).join("");
  }
  function syncNav() {
    $("#desktop-nav").innerHTML = navMarkup();
    $$(".bottom-link").forEach(b => {
      const active = b.dataset.nav === state.page;
      b.classList.toggle("is-active", active);
      if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    const cur = NAV.find(n => n.id === state.page);
    $("#page-label").textContent = cur ? cur.label : "Accueil";
    syncTopbarCountdown();
  }

  /* ======================== PAGE : ACCUEIL ======================== */
  function renderHome() {
    const days = daysRemaining();
    const st = masteryStats();
    const nextTask = ROADMAP_9M.flatMap(m => m.tasks.map(t => ({ ...t, month: m.month }))).find(t => !state.roadmap[t.id]);
    return `<section class="page page-home" aria-labelledby="home-title">
      <div class="countdown-banner">
        <div class="countdown-main">
          <div class="countdown-days"><strong>J-${days}</strong><span>avant sept. 2027</span></div>
          <div class="countdown-copy">
            <h2>Objectif : Expert absolu Suisse · Vaud &amp; Genève</h2>
            <p>${nextTask ? `Prochaine action (Mois ${nextTask.month}) : <strong>${esc(nextTask.label)}</strong>` : "Félicitations ! Toutes les tâches de la feuille de route sont cochées."}</p>
          </div>
        </div>
        <div class="mastery-box">
          <div class="mastery-row"><span>Maîtrise globale</span><strong>${st.globalPct} %</strong></div>
          <div class="mastery-bar"><span style="width:${st.globalPct}%"></span></div>
          <div class="mastery-meta"><span>Feuille de route : ${st.doneTasks}/${st.totalTasks}</span><span>Flashcards : ${st.fc.mastered}/${st.fc.total}</span></div>
        </div>
      </div>

      <div class="hero" data-visual>
        <div class="hero-copy">
          <span class="eyebrow">DE LA MAS À LA DIRECTION · SUISSE ROMANDE</span>
          <h1 id="home-title">Maîtriser la Suisse.<br><em>Décider sur le terrain.</em></h1>
          <p class="lede">Santé VD/GE, financement LAMal/LIPPI/EFAS, restauration HACCP &amp; IDDSI, 19 métiers support, réunions formelles/informelles, CO/CCT et ${GLOSSARY_TERMS.length} sigles &amp; helvétismes.</p>
          <div class="hero-actions">
            <button type="button" class="button primary" data-nav="parcours">${icon("target", 16)}Ma feuille de route 9 mois</button>
            <button type="button" class="button subtle" data-nav="carte">${icon("network", 16)}Carte 3D VD &amp; GE</button>
          </div>
        </div>
        <div class="hero-art">
          <div class="hero-orbit" role="group" aria-label="Accès rapides">
            <div class="orbit-ring one"></div><div class="orbit-ring two"></div><div class="orbit-ring three"></div>
            <div class="orbit-center">${icon("layers", 26)}<strong>VD &amp; GE</strong><small>DIRECTION<br>SUPPORT</small></div>
            <button type="button" class="orbit-node n1" data-nav="restauration" aria-label="Restauration & IDDSI">${icon("heart", 20)}<small>RESTAU</small></button>
            <button type="button" class="orbit-node n2" data-nav="metiers-support" aria-label="Métiers support">${icon("people", 20)}<small>SUPPORT</small></button>
            <button type="button" class="orbit-node n3" data-nav="reunions" aria-label="Réunions et codes">${icon("calendar", 20)}<small>RÉUNIONS</small></button>
            <button type="button" class="orbit-node n4" data-nav="glossaire" aria-label="Glossaire FR vers CH">${icon("book", 20)}<small>SIGLES</small></button>
          </div>
          <p class="hero-caption">Tout le système romand en 16 modules</p>
        </div>
      </div>

      <div class="dashboard-stats" aria-label="Chiffres clés">
        <div class="dashboard-stat-widget" data-nav="etablissements" role="button" tabindex="0">
          <div class="stat-widget-top"><span class="stat-widget-icon mint">${icon("building", 18)}</span><span class="stat-widget-badge mint">VD &amp; GE</span></div>
          <strong class="stat-widget-value">${ESTABLISHMENTS.length}</strong>
          <span class="stat-widget-label">Établissements &amp; dispositifs</span>
          <div class="stat-widget-footer"><span>EMS · LIPPI · HUG · CHUV</span>${icon("arrow", 12)}</div>
        </div>
        <div class="dashboard-stat-widget" data-nav="metiers-support" role="button" tabindex="0">
          <div class="stat-widget-top"><span class="stat-widget-icon sky">${icon("people", 18)}</span><span class="stat-widget-badge sky">Support</span></div>
          <strong class="stat-widget-value">${SUPPORT_JOBS.length}</strong>
          <span class="stat-widget-label">Métiers support autour du DA</span>
          <div class="stat-widget-footer"><span>Cuisine · Intend. · Tech · RH</span>${icon("arrow", 12)}</div>
        </div>
        <div class="dashboard-stat-widget" data-nav="reunions" role="button" tabindex="0">
          <div class="stat-widget-top"><span class="stat-widget-icon lavender">${icon("calendar", 18)}</span><span class="stat-widget-badge lavender">Codes CH</span></div>
          <strong class="stat-widget-value">${MEETINGS.length}</strong>
          <span class="stat-widget-label">Réunions &amp; 14 sous-entendus</span>
          <div class="stat-widget-footer"><span>Formel &amp; informel</span>${icon("arrow", 12)}</div>
        </div>
        <div class="dashboard-stat-widget" data-nav="glossaire" role="button" tabindex="0">
          <div class="stat-widget-top"><span class="stat-widget-icon gold">${icon("book", 18)}</span><span class="stat-widget-badge gold">FR ↔ CH</span></div>
          <strong class="stat-widget-value">${GLOSSARY_TERMS.length}</strong>
          <span class="stat-widget-label">Termes, sigles &amp; helvétismes</span>
          <div class="stat-widget-footer"><span>Pont terminologique</span>${icon("arrow", 12)}</div>
        </div>
      </div>

      <div class="dashboard-lower">
        <div class="quick-panel glass-panel">
          <div class="section-title-row"><div><h2>Vos modules d'expertise</h2><p>Tout ce qu'un Directeur et Directeur Adjoint doit maîtriser sur Vaud et Genève.</p></div></div>
          <div class="quick-grid">
            <button type="button" class="quick-tile" data-nav="restauration"><div class="quick-tile-content"><span class="icon-bubble coral">${icon("heart")}</span><span><strong>Restauration, HACCP &amp; IDDSI</strong><small>SCAV/OFCO, LDAl/OHyg, températures, 8 niveaux IDDSI, TIAC et calculateur budget.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="financement"><div class="quick-tile-content"><span class="icon-bubble gold">${icon("chart")}</span><span><strong>Financement &amp; Frontalier</strong><small>3 étages EMS, SwissDRG, TARDOC, LIPPI, EFAS + simulateur Brut→Net GE vs VD.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="metiers-support"><div class="quick-tile-content"><span class="icon-bubble sky">${icon("people")}</span><span><strong>Les 19 métiers support</strong><small>RAF, paie, cuisine, ASDD, intendance GEI, buanderie RABC, GMAO, PERCO/MSST, nLPD.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="reunions"><div class="quick-tile-content"><span class="icon-bubble lavender">${icon("calendar")}</span><span><strong>Réunions, Formel &amp; Informel</strong><small>Conseil de fondation, CODIR, CoPe, 12 pièges français &amp; décodeur romand.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="qualite"><div class="quick-tile-content"><span class="icon-bubble mint">${icon("shield")}</span><span><strong>Qualité, CIRS &amp; Inspections</strong><small>FEGEMS-SQS, Qualivista, OFAS-AI 2000, simulateur CIRS 4 niveaux, classeur DGS.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="rh"><div class="quick-tile-content"><span class="icon-bubble coral">${icon("users")}</span><span><strong>RH, CO, CCT &amp; Entretien</strong><small>Piquet, certificat de travail codé, calculateur ETP, 20 questions &amp; plan 30/60/90.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="flashcards"><div class="quick-tile-content"><span class="icon-bubble gold">${icon("layers")}</span><span><strong>Flashcards 3D (8 decks)</strong><small>Répétition active sauvegardée : établissements, IDDSI, réunions, RH, entretien.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="audio"><div class="quick-tile-content"><span class="icon-bubble lavender">${icon("headphones")}</span><span><strong>Audio &amp; Mode Sommeil</strong><small>Écoutez toute l'app (voix douce, pluie/lac Léman, minuteur &amp; écran nuit).</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="acteurs"><div class="quick-tile-content"><span class="icon-bubble sky">${icon("network")}</span><span><strong>Acteurs &amp; Employeurs cibles</strong><small>DGS/DGCS/DCS, FEGEMS, AVDEMS, AVOP, INSOS GE, fondations &amp; recruteurs.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="annuaire"><div class="quick-tile-content"><span class="icon-bubble mint">${icon("building")}</span><span><strong>Annuaire VD &amp; GE (${DIRECTORY_ESTABLISHMENTS.length} établ.)</strong><small>CHUV, HUG, EMS, Echaud, Clair Bois, IMAD, AVASAD — filtres, suivi &amp; export CSV.</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="cours-finance"><div class="quick-tile-content"><span class="icon-bubble coral">${icon("chart")}</span><span><strong>Cours Poste 2541 · Finances GE</strong><small>Compatibilité 82 %, MCH2, Kit Day 1, 16 exos &amp; QCM (18).</small></span></div></button>
            <button type="button" class="quick-tile" data-nav="poste-ems-mandement"><div class="quick-tile-content"><span class="icon-bubble violet">${icon("building")}</span><span><strong>Poste FEGEMS · EMS Mandement</strong><small>Compatibilité 88 %, SMQ/Audits, 3 étages, 8 exos &amp; QCM (12).</small></span></div></button>
          </div>
        </div>
        <aside class="profile-card glass-panel">
          <span class="tag mint">PROFIL POST-MAS → CH</span>
          <h3>Votre avantage décisif</h3>
          <p>Votre alternance en <strong>MAS</strong> correspond quasi point pour point aux <strong>fondations polyhandicap LIPPI</strong> vaudoises et genevoises (ex. Fondation Echaud, Clair Bois).</p>
          <div class="profile-chip-row"><span class="tag gold">Master MES</span><span class="tag sky">AVOP / INSOS</span><span class="tag mint">Qualité + Data</span></div>
          <button type="button" class="button subtle" data-nav="metiers">Voir les 10 postes cibles ${icon("arrow", 15)}</button>
        </aside>
      </div>
    </section>`;
  }

  /* ======================== PAGE : FEUILLE DE ROUTE 9 MOIS ======================== */
  function renderParcours() {
    const st = masteryStats();
    return `<section class="page" aria-labelledby="parcours-title">
      ${sectionHead("PLAN D'EXCELLENCE · DÉC. 2026 → SEPT. 2027", "Votre feuille de route <span class='text-gradient'>en 9 mois.</span>", "Cochez chaque action accomplie pour piloter votre montée en compétence jusqu'à votre prise de poste en Suisse romande.", `<button type="button" class="button subtle" data-action="reset-roadmap">${icon("reset", 15)}Réinitialiser</button>`)}
      <div class="countdown-banner">
        <div class="countdown-main">
          <div class="countdown-days"><strong>J-${daysRemaining()}</strong><span>Objectif 20 sept.</span></div>
          <div class="countdown-copy">
            <h2>Avancement de votre préparation</h2>
            <p>${st.doneTasks} actions validées sur ${st.totalTasks} (${st.roadPct} %) · ${st.fc.mastered} flashcards maîtrisées sur ${st.fc.total} (${st.fc.pct} %).</p>
          </div>
        </div>
        <div class="mastery-box">
          <div class="mastery-row"><span>Score global</span><strong>${st.globalPct} %</strong></div>
          <div class="mastery-bar"><span style="width:${st.globalPct}%"></span></div>
        </div>
      </div>

      <div class="roadmap-grid">
        ${ROADMAP_9M.map(m => {
          const done = m.tasks.filter(t => state.roadmap[t.id]).length;
          const full = done === m.tasks.length;
          return `<article class="roadmap-month-card${full ? " is-complete" : ""}">
            <div class="roadmap-month-head">
              <div>
                <span class="tag ${full ? "mint" : "gold"}">MOIS ${m.month} · ${esc(m.period)}</span>
                <h3>${esc(m.title)}</h3>
                <p>${esc(m.objective)}</p>
              </div>
              <span class="canton-pill ${full ? "is-vd" : "is-ch"}">${done}/${m.tasks.length}</span>
            </div>
            <div class="roadmap-tasks">
              ${m.tasks.map(t => {
                const ck = Boolean(state.roadmap[t.id]);
                return `<label class="roadmap-task${ck ? " is-done" : ""}">
                  <input type="checkbox" data-roadmap-task="${esc(t.id)}" ${ck ? "checked" : ""}>
                  <span>${esc(t.label)}</span>
                  <button type="button" class="roadmap-task-link" data-nav="${esc(t.linkPage)}">Ouvrir →</button>
                </label>`;
              }).join("")}
            </div>
            <div class="roadmap-deliverable"><strong>Livrable :</strong> ${esc(m.deliverable)}<br><span style="color:var(--muted)">Compétence : ${esc(m.competence)}</span></div>
          </article>`;
        }).join("")}
      </div>
    </section>`;
  }

  /* ======================== PAGE : ÉTABLISSEMENTS ======================== */
  function filterEstablishments() {
    const q = state.estQuery.trim().toLowerCase();
    return ESTABLISHMENTS.filter(e => {
      if (state.estCanton !== "Tout" && !e.canton.includes(state.estCanton) && e.canton !== "VD & GE") return false;
      if (state.estFamily !== "Tout" && e.family !== state.estFamily) return false;
      if (!q) return true;
      return `${e.name} ${e.short} ${e.family} ${e.type} ${e.audience} ${e.definition} ${e.funding} ${e.manager}`.toLowerCase().includes(q);
    });
  }
  function estCardsHtml() {
    const list = filterEstablishments();
    if (!list.length) return `<div class="empty-state"><strong>Aucun établissement trouvé</strong>Essayez un autre filtre ou mot-clé.</div>`;
    const { slice, safePage, totalPages } = paginate(list, state.estPage, 9);
    state.estPage = safePage;
    return slice.map(e => `<article class="content-card est-card">
      <button type="button" class="card-hit" data-action="open-est" data-id="${esc(e.id)}">
        <div class="card-top"><div class="card-title-line"><span class="icon-bubble">${icon("building", 17)}</span><div><h3>${esc(e.name)}</h3><p>${esc(e.short)} · ${esc(e.type)}</p></div></div></div>
        <div class="meta-row">${cantonBadge(e.canton)}<span class="tag ${tagColor(e.family)}">${esc(e.family)}</span></div>
        <p class="card-copy">${esc(e.definition)}</p>
        <div class="card-foot"><span>Voir financement &amp; rôle DA</span>${icon("arrow-up-right", 13)}</div>
      </button>${favButton(e.id)}
    </article>`).join("") + paginationHtml("est", safePage, totalPages, list.length);
  }
  function renderEstablishments() {
    const families = ["Tout", ...new Set(ESTABLISHMENTS.map(e => e.family))];
    return `<section class="page" aria-labelledby="est-title">
      ${sectionHead("PANORAMA SUISSE ROMAND · VD & GE", "Les établissements, <span class='text-gradient'>en clair.</span>", "Structures sanitaires, EMS, institutions handicap LIPPI, maintien à domicile (IMAD/AVASAD) et plateformes d'orientation (BRIO/Info-EMS).")}
      <div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="est-query" type="search" value="${esc(state.estQuery)}" placeholder="CHUV, EMS, Echaud, LIPPI, BRIO…"></label>
        <div class="pills">${["Tout", "Vaud", "Genève"].map(c => `<button type="button" class="pill${state.estCanton === c ? " is-selected" : ""}" data-action="set-est-canton" data-val="${c}">${c === "Tout" ? "VD & GE" : c}</button>`).join("")}</div>
        <select class="form-control" id="est-family" style="max-width:240px" aria-label="Filtrer par famille">${families.map(f => `<option value="${esc(f)}"${state.estFamily === f ? " selected" : ""}>${esc(f === "Tout" ? "Toutes les familles" : f)}</option>`).join("")}</select>
      </div>
      <div class="result-grid" id="est-results">${estCardsHtml()}</div>
    </section>`;
  }

  /* ======================== PAGE : ANNUAIRE VD & GE ======================== */
  function fitBadge(fit = "") {
    const cls = fit.includes("MAS") ? "is-core" : fit.includes("pertinent") ? "is-good" : "is-cadre";
    return `<span class="fit-pill ${cls}">${esc(fit)}</span>`;
  }
  function filterDirectory() {
    const q = state.dirQuery.trim().toLowerCase();
    return DIRECTORY_ESTABLISHMENTS.filter(d => {
      if (state.dirCanton !== "Tout" && d.canton !== state.dirCanton) return false;
      if (state.dirDomain !== "Tout" && d.domain !== state.dirDomain) return false;
      if (state.dirFitOnly && d.fit !== "Cœur de cible MAS") return false;
      const st = state.dirStatus[d.id] || "";
      if (state.dirTrackFilter !== "Tout" && st !== state.dirTrackFilter) return false;
      if (!q) return true;
      return `${d.name} ${d.city} ${d.canton} ${d.domain} ${d.status} ${d.cct} ${d.summary} ${d.targetRoles.join(" ")}`.toLowerCase().includes(q);
    });
  }
  function dirStatusSelect(id) {
    const cur = state.dirStatus[id] || "";
    const opts = [["", "Non suivi"], ["À cibler", "À cibler"], ["Contacté", "Contacté"], ["Entretien", "Entretien"]];
    return `<select class="form-control dir-status-select" data-dir-status="${esc(id)}" aria-label="Statut de prospection">${opts.map(([v, l]) => `<option value="${v}"${cur === v ? " selected" : ""}>${l}</option>`).join("")}</select>`;
  }
  function dirContentHtml() {
    const list = filterDirectory();
    if (!list.length) return `<div class="empty-state"><strong>Aucun établissement trouvé</strong>Modifiez vos filtres ou votre recherche.</div>`;
    if (state.dirView === "table") {
      return `<div class="swiss-table-wrap"><table class="swiss-table">
        <thead><tr><th>Établissement</th><th>Canton / Ville</th><th>Domaine</th><th>CCT</th><th>Adéquation</th><th>Suivi</th><th>Action</th></tr></thead>
        <tbody>
          ${list.map(d => `<tr>
            <td><strong>${esc(d.name)}</strong><div style="font-size:11.5px;color:var(--muted)">${esc(d.size)} · ${esc(d.status)}</div></td>
            <td>${cantonBadge(d.canton)} <span style="font-size:12px">${esc(d.city)}</span></td>
            <td>${esc(d.domain)}</td>
            <td style="font-size:12px">${esc(d.cct)}</td>
            <td>${fitBadge(d.fit)}</td>
            <td>${dirStatusSelect(d.id)}</td>
            <td><button type="button" class="button subtle" style="padding:5px 10px;font-size:12px" data-action="open-dir" data-id="${esc(d.id)}">Fiche</button></td>
          </tr>`).join("")}
        </tbody>
      </table></div>`;
    }
    const { slice, safePage, totalPages } = paginate(list, state.dirPage, 12);
    state.dirPage = safePage;
    return `<div class="result-grid">${slice.map(d => `<article class="content-card est-card" style="display:flex;flex-direction:column">
      <button type="button" class="card-hit" style="flex:1" data-action="open-dir" data-id="${esc(d.id)}">
        <div class="meta-row">${cantonBadge(d.canton)}${fitBadge(d.fit)}</div>
        <h3 style="margin:6px 0 2px">${esc(d.name)}</h3>
        <p class="card-copy" style="color:var(--muted);font-weight:600;margin-bottom:4px">${esc(d.city)} · ${esc(d.domain)}</p>
        <p class="card-copy">${esc(d.summary)}</p>
        <p style="font-size:11.5px;color:var(--text-soft);margin-top:8px"><strong>CCT :</strong> ${esc(d.cct)} · ${esc(d.size)}</p>
      </button>
      <div class="dir-card-foot">
        ${dirStatusSelect(d.id)}
        <a class="dir-ext-link" href="${esc(d.website)}" target="_blank" rel="noopener noreferrer">Site ${icon("external", 12)}</a>
      </div>
      ${favButton(d.id)}
    </article>`).join("")}${paginationHtml("dir", safePage, totalPages, list.length)}</div>`;
  }
  function exportDirCsv() {
    const list = filterDirectory();
    const escCsv = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Nom", "Canton", "Ville", "Domaine", "Statut", "CCT", "Taille", "Adéquation", "Suivi", "Postes cibles", "Site web"];
    const rows = list.map(d => [d.name, d.canton, d.city, d.domain, d.status, d.cct, d.size, d.fit, state.dirStatus[d.id] || "Non suivi", d.targetRoles.join(" | "), d.website]);
    const csv = "\uFEFF" + [head, ...rows].map(r => r.map(escCsv).join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "annuaire-suisse-vd-ge.csv";
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    showToast(`${list.length} établissements exportés en CSV.`);
  }
  function renderAnnuaire() {
    const vdCount = DIRECTORY_ESTABLISHMENTS.filter(d => d.canton === "Vaud").length;
    const geCount = DIRECTORY_ESTABLISHMENTS.filter(d => d.canton === "Genève").length;
    const fitCount = DIRECTORY_ESTABLISHMENTS.filter(d => d.fit === "Cœur de cible MAS").length;
    const trackedCount = DIRECTORY_ESTABLISHMENTS.filter(d => Boolean(state.dirStatus[d.id])).length;
    return `<section class="page" aria-labelledby="dir-title">
      ${sectionHead("RÉPERTOIRE OPÉRATIONNEL · 7 DOMAINES", "Annuaire VD &amp; GE <span class='text-gradient'>des établissements.</span>", "Établissements réels dans chaque domaine sanitaire, médico-social, handicap, psychiatrie et domicile sur Vaud et Genève — avec suivi de prospection et export CSV.", `<button type="button" class="button primary" data-action="export-dir-csv">${icon("clipboard", 15)}Exporter CSV</button>`)}

      <div class="dir-kpis">
        <div class="dir-kpi"><span>Total annuaire</span><strong>${DIRECTORY_ESTABLISHMENTS.length}</strong></div>
        <div class="dir-kpi is-vd"><span>Canton de Vaud</span><strong>${vdCount}</strong></div>
        <div class="dir-kpi is-ge"><span>Canton de Genève</span><strong>${geCount}</strong></div>
        <div class="dir-kpi is-fit"><span>Cœur de cible MAS</span><strong>${fitCount}</strong></div>
        <div class="dir-kpi is-track"><span>Suivis actifs</span><strong id="dir-tracked-count">${trackedCount}</strong></div>
      </div>

      <div class="dir-domain-pills">
        <button type="button" class="pill${state.dirDomain === "Tout" ? " is-selected" : ""}" data-action="set-dir-domain" data-val="Tout">Tous les domaines (${DIRECTORY_ESTABLISHMENTS.length})</button>
        ${DIRECTORY_DOMAINS.map(dom => {
          const cnt = DIRECTORY_ESTABLISHMENTS.filter(d => d.domain === dom).length;
          return `<button type="button" class="pill${state.dirDomain === dom ? " is-selected" : ""}" data-action="set-dir-domain" data-val="${esc(dom)}">${esc(dom)} (${cnt})</button>`;
        }).join("")}
      </div>

      <div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="dir-query" type="search" value="${esc(state.dirQuery)}" placeholder="Nom, ville, CCT, poste cible…"></label>
        <div class="pills">${["Tout", "Vaud", "Genève"].map(c => `<button type="button" class="pill${state.dirCanton === c ? " is-selected" : ""}" data-action="set-dir-canton" data-val="${c}">${c === "Tout" ? "VD & GE" : c}</button>`).join("")}</div>
        <select class="form-control" id="dir-track-filter" style="max-width:170px" aria-label="Filtrer par suivi">
          ${["Tout", "À cibler", "Contacté", "Entretien"].map(s => `<option value="${s}"${state.dirTrackFilter === s ? " selected" : ""}>${s === "Tout" ? "Tous les suivis" : s}</option>`).join("")}
        </select>
        <button type="button" class="button ${state.dirFitOnly ? "primary" : "subtle"}" data-action="toggle-dir-fit">Cœur de cible MAS</button>
        <button type="button" class="button subtle" data-action="toggle-dir-view">${state.dirView === "cards" ? "Vue tableau" : "Vue cartes"}</button>
      </div>

      <div id="dir-results">${dirContentHtml()}</div>
    </section>`;
  }

  /* ======================== PAGE : COURS FINANCES & POSTE 2541 ======================== */
  function budSimHtml() {
    const voted = Math.max(1000, Number(state.budVoted) || 1250000);
    const spent = Math.max(0, Number(state.budSpent) || 0);
    const committed = Math.max(0, Number(state.budCommitted) || 0);
    const month = Math.min(12, Math.max(1, Number(state.budMonth) || 8));
    const available = voted - spent - committed;
    const annualRunRate = (spent / month) * 12;
    const forecast = Math.max(annualRunRate, spent + committed);
    const variance = forecast - voted;
    const variancePct = (variance / voted) * 100;
    const fmt = n => Math.round(n).toLocaleString("fr-CH");

    const alertCls = variancePct > 5 ? "is-danger" : variancePct > 0 ? "is-warn" : "is-ok";
    const alertMsg = variancePct > 5
      ? `ALERTE CRITIQUE (+${variancePct.toFixed(1)} %) : risque de dépassement de crédit légal ! Préparer immédiatement une note de scénarios à la DGOCEJ (mesures d'économie interne ou demande de crédit supplémentaire).`
      : variancePct > 0
      ? `VIGILANCE (+${variancePct.toFixed(1)} %) : légère dérive projetée. Analyser effet Volume vs Prix et bloquer les engagements non prioritaires.`
      : `MAÎTRISÉ (${variancePct.toFixed(1)} %) : la projection d'atterrissage respecte le crédit voté par le Grand Conseil.`;

    return `<div class="calc-result-grid">
      <div class="calc-result-box"><span>Budget disponible</span><strong>${fmt(available)} CHF</strong><small>Voté − Réalisé − Engagé</small></div>
      <div class="calc-result-box"><span>Taux de consommation</span><strong>${((spent / voted) * 100).toFixed(1)} %</strong><small>Repère linéaire à M${month} : ${((month / 12) * 100).toFixed(1)} %</small></div>
      <div class="calc-result-box is-highlight"><span>Atterrissage (Forecast)</span><strong>${fmt(forecast)} CHF</strong><small>Écart projeté : ${variance >= 0 ? "+" : ""}${fmt(variance)} CHF (${variance >= 0 ? "+" : ""}${variancePct.toFixed(1)} %)</small></div>
    </div>
    <div class="budget-alert ${alertCls}">${alertMsg}</div>`;
  }

  function renderCoursFinance() {
    const C = COURS_2541;
    const O = C.offerSummary;
    const quizCount = (C.publicRhAndInterview?.quiz || []).length;
    const exoCount = (EXERCICES_2541 || []).length;
    const tabs = [
      ["diagnostic", "Offre & Compatibilité"],
      ["day1", "Kit Day 1 (J+1 → J+90)"],
      ["mch2", "MCH2 & LGAF (Finances GE)"],
      ["budget", "Contrôle budgétaire & Simulateur"],
      ["sci", "SCI/COSO, Processus & AIMP"],
      ["ocej", "OCEJ (4 services) & OCSIN/DOSI"],
      ["rh-quiz", `LPAC, Entretien & QCM (${quizCount})`],
      ["exercices", `${exoCount} Exercices corrigés`]
    ];

    let body = "";
    if (state.c2541Tab === "diagnostic") {
      const comp = C.compatibility;
      const compHtml = comp ? `<div class="compat-card glass-panel">
        <div class="compat-head">
          <div class="compat-score-ring" style="--score:${Number(comp.overallScore) || 0}" aria-label="Score de compatibilité global : ${Number(comp.overallScore) || 0} pour cent">
            <div><strong>${Number(comp.overallScore) || 0}%</strong><span>Compatibilité</span></div>
          </div>
          <div class="compat-summary">
            <span class="canton-pill is-vd">PROGRESSION : ${Number(comp.previousScore) || 65}% → ${Number(comp.overallScore) || 82}%</span>
            <h3 style="margin:8px 0 6px;font-size:18px">Diagnostic actualisé — Prêt pour l'entretien &amp; le Day 1</h3>
            <p style="margin:0;font-size:13px;line-height:1.55;color:var(--text-soft)">${rich(comp.summary)}</p>
          </div>
        </div>
        <div class="compat-bars">
          ${(comp.pillars || []).map(p => {
            const tone = p.score >= 85 ? "is-high" : p.score >= 70 ? "is-mid" : "is-low";
            return `<div class="compat-pillar">
              <div class="compat-pillar-top">
                <strong>${esc(p.label)}</strong>
                <span class="compat-pillar-val ${tone}">${p.score}% · ${esc(p.status)}</span>
              </div>
              <div class="compat-bar-track"><span class="compat-bar-fill ${tone}" style="width:${Math.max(0, Math.min(100, p.score))}%"></span></div>
              <p class="compat-pillar-proof">${rich(p.proof)}</p>
              <div class="compat-pillar-foot">
                <small>${rich(p.nextStep)}</small>
                <button type="button" class="roadmap-task-link" style="margin-left:0;padding:2px 0" data-action="set-c2541-tab" data-tab="${esc(p.targetTab)}">Travailler →</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>` : "";

      body = `<div class="glass-panel" style="padding:20px;margin-bottom:18px;border-left:4px solid var(--ch-red)">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:flex-start">
          <div>
            <span class="tag coral">OFFRE OFFICIELLE N°${esc(O.ref)} · DÉLAI ${esc(O.deadline)}</span>
            <h2 style="margin:6px 0 4px;font-size:19px">${esc(O.title)}</h2>
            <p style="margin:0;font-size:13px;color:var(--text-soft)">${esc(O.office)} · ${esc(O.department)}</p>
          </div>
          <a class="button primary" href="${esc(O.url)}" target="_blank" rel="noopener noreferrer">${icon("external", 14)}Voir l'offre ge.ch</a>
        </div>
        <div class="calc-result-grid" style="margin-top:14px">
          <div class="calc-result-box"><span>Rémunération</span><strong>Classe 20</strong><small>${esc(O.salaryClass)}</small></div>
          <div class="calc-result-box"><span>Contrat &amp; Taux</span><strong>${esc(O.contract)} · ${esc(O.rate)}</strong><small>${esc(O.location)}</small></div>
          <div class="calc-result-box"><span>Calendrier</span><strong>${esc(O.deadline)}</strong><small>Entrée prévue : ${esc(O.startDate)}</small></div>
        </div>
        <div class="detail-grid" style="margin-top:14px">
          <div class="detail-cell"><h3>9 missions clés</h3><ul class="bullet-list">${O.missions.map(m => `<li>${rich(m)}</li>`).join("")}</ul></div>
          <div class="detail-cell"><h3>Profil recherché</h3><ul class="bullet-list">${O.profile.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
        </div>
      </div>

      ${compHtml}

      <div class="audit-grid">
        <div class="audit-col is-acquired">
          <span class="canton-pill is-vd">AUDIT DE VOS DOSSIERS &amp; CONTRATS · ACQUIS PROUVÉS (${C.folderAudit.acquired.length})</span>
          <h3 style="margin:8px 0 12px">Compétences déjà acquises (M2 MES, MAS &amp; parcours)</h3>
          ${C.folderAudit.acquired.map(a => `<div class="audit-item">
            <strong>${esc(a.domain)}</strong>
            <span class="audit-source">Sources : ${esc(a.source)}</span>
            <p>${rich(a.proof)}</p>
            <p style="color:var(--mint);margin-top:6px"><strong>Argument jury :</strong> ${rich(a.pitch)}</p>
          </div>`).join("")}
        </div>
        <div class="audit-col is-gaps">
          <span class="canton-pill is-ch">AXES À SÉCURISER (${C.folderAudit.gaps.length})</span>
          <h3 style="margin:8px 0 12px">Points à consolider pour être opérationnel Day 1</h3>
          ${C.folderAudit.gaps.map(g => `<div class="audit-item">
            <span class="gap-badge ${g.urgency === "Critique" || g.urgency === "Priorité Day 1" ? "is-critical" : "is-high"}">${esc(g.urgency)}</span>
            <strong>${esc(g.topic)}</strong>
            <p>${rich(g.why)}</p>
            <button type="button" class="roadmap-task-link" style="margin-left:0;margin-top:6px;padding:3px 0" data-action="set-c2541-tab" data-tab="${esc(g.targetTab)}">Ouvrir le module correspondant →</button>
          </div>`).join("")}
        </div>
      </div>

      <div class="notice" style="margin-top:16px">${icon("target", 18)}<div><strong>Stratégie de candidature avant le ${esc(O.deadline)} :</strong><ul class="bullet-list" style="margin-top:6px">${C.folderAudit.applicationStrategy.map(s => `<li>${rich(s)}</li>`).join("")}</ul></div></div>`;
    } else if (state.c2541Tab === "day1") {
      const K = C.day1Kit;
      body = `<div class="notice">${icon("target", 18)}<span><strong>Kit Opérationnel Day 1 (J+1 → J+90) :</strong> tout ce qu'il faut pour arriver structuré, crédible et immédiatement utile face à la DGOCEJ et aux 4 services (<strong>SASLP, SASAJ, SPS, SEASP</strong>).</span></div>

      <div class="section-block">
        <h3>Plan d'intégration 30 / 60 / 90 jours</h3>
        <div class="step-cards day1-steps">${K.roadmap306090.map((st, idx) => `<div class="step-card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <span class="step-num">${idx + 1}</span>
            <span class="tag gold">${esc(st.phase)}</span>
          </div>
          <h3 style="font-size:15px;margin:0 0 8px">${esc(st.title)}</h3>
          <ul class="bullet-list" style="font-size:12.5px;margin-bottom:10px">${st.goals.map(g => `<li>${rich(g)}</li>`).join("")}</ul>
          <div class="day1-deliverable"><strong>Livrable :</strong> ${esc(st.deliverable)}</div>
        </div>`).join("")}</div>
      </div>

      <div class="section-block">
        <h3>Calendrier annuel réel DGOCEJ (Finances · RH · SCI/SI)</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Période</th><th>Finances &amp; Budget (MCH2)</th><th>RH &amp; Effectifs (LPAC/LTrait)</th><th>SCI, Rapports &amp; SI (OCSIN/DOSI)</th></tr></thead>
          <tbody>${K.annualCalendar.map(row => `<tr><td><span class="tag sky">${esc(row.period)}</span></td><td>${rich(row.finances)}</td><td>${rich(row.rh)}</td><td>${rich(row.sciSi)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>

      <div class="section-block">
        <h3>Playbook SAP Secteur public État de Genève (FI / CO / FM-PSM / MM / HR)</h3>
        <p style="font-size:13px;color:var(--text-soft);margin:0 0 12px">${rich(K.sapPlaybook.intro)}</p>
        <div class="focus-row">${K.sapPlaybook.concepts.map(c => `<article class="focus-card glass-panel"><span class="tag violet">${esc(c.code)}</span><h3 style="margin-top:6px">${esc(c.name)}</h3><p>${rich(c.role)}</p></article>`).join("")}</div>
        <div class="glass-panel" style="padding:18px 20px;margin-top:14px;border-left:4px solid var(--mint)">
          <span class="eyebrow">5 RÉFLEXES EXCEL / POWER BI DAY 1</span>
          <ul class="bullet-list" style="margin-top:8px">${K.sapPlaybook.excelReflexes.map(r => `<li>${rich(r)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="section-block">
        <h3>5 modèles professionnels prêts à copier en 1 clic</h3>
        <div class="accordion-list">${K.templates.map((t, i) => `<article class="accordion-item">
          <button type="button" class="accordion-trigger" data-action="toggle-acc" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="tpl-${esc(t.id)}">
            <span class="question-index">T${i + 1}</span>
            <strong>${esc(t.title)}</strong>
            ${icon("chevron-down", 16)}
          </button>
          <div class="accordion-panel" id="tpl-${esc(t.id)}" ${i === 0 ? "" : "hidden"}>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <span style="font-size:12.5px;color:var(--muted)">${esc(t.context)}</span>
              <button type="button" class="button primary" data-action="copy-day1-tpl" data-id="${esc(t.id)}">${icon("clipboard", 14)}Copier le modèle</button>
            </div>
            <pre class="day1-tpl-pre">${esc(t.content)}</pre>
          </div>
        </article>`).join("")}</div>
      </div>

      <div class="section-block">
        <h3>6 scénarios de crise réelle Day 1 (cliquez pour tester vos réflexes)</h3>
        <div class="crisis-grid">${K.crisisScenarios.map((cr, idx) => {
          const isOpen = state.crisisOpen.has(cr.id);
          return `<article class="crisis-card glass-panel">
            <div class="exo-meta">
              <span class="tag coral">CRISE 0${idx + 1}</span>
              <span class="canton-pill is-ge">${esc(cr.service)}</span>
            </div>
            <h4 style="margin:0;font-size:15px">${esc(cr.title)}</h4>
            <p style="margin:0;font-size:13px;line-height:1.5;color:var(--text-soft)">${esc(cr.situation)}</p>
            <button type="button" class="button ${isOpen ? "subtle" : "primary"}" style="justify-self:start" data-action="toggle-crisis" data-id="${esc(cr.id)}">${isOpen ? "Masquer la réponse" : "Voir les réflexes Day 1"}</button>
            ${isOpen ? `<div class="crisis-reveal">
              <ul class="bullet-list" style="font-size:12.5px">${cr.reflexes.map(r => `<li>${rich(r)}</li>`).join("")}</ul>
              <div class="exo-pitfall"><strong>Erreur fatale à éviter :</strong> ${esc(cr.fatalMistake)}</div>
            </div>` : ""}
          </article>`;
        }).join("")}</div>
      </div>`;
    } else if (state.c2541Tab === "mch2") {
      const M = C.mch2Finance;
      body = `<div class="notice">${icon("info", 18)}<span>${rich(M.intro)}</span></div>
      <div class="section-block">
        <h3>Pont PCG / EPRD français → MCH2 / LGAF État de Genève</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>🇫🇷 Vos cours M2/L3 (France)</th><th>🇨🇭 État de Genève (MCH2 / LGAF)</th><th>Ce qui change concrètement</th></tr></thead>
          <tbody>${M.bridge.map(b => `<tr><td>${esc(b.fr)}</td><td><strong>${esc(b.ch)}</strong></td><td>${rich(b.detail)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="section-block">
        <h3>Les 6 classes du plan comptable MCH2</h3>
        <div class="focus-row">${M.classes.map(c => `<article class="focus-card glass-panel"><span class="tag sky">${esc(c.cls)}</span><h3 style="margin-top:6px">${esc(c.name)}</h3><p>${rich(c.desc)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>Compte de résultats MCH2 à 3 échelons</h3>
        <div class="focus-row">${M.resultLevels.map(r => `<article class="focus-card glass-panel"><h3>${esc(r.level)}</h3><p style="color:var(--mint);font-weight:700;font-size:12.5px">${esc(r.formula)}</p><p>${esc(r.meaning)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>Les 6 principes clés de la LGAF (D 1 05)</h3>
        <div class="focus-row">${M.lgafPrinciples.map(p => `<article class="focus-card glass-panel"><h3>${esc(p.title)}</h3><p>${rich(p.detail)}</p></article>`).join("")}</div>
      </div>`;
    } else if (state.c2541Tab === "budget") {
      const B = C.budgetControl;
      body = `<div class="step-cards">${B.phases.map(p => `<div class="step-card"><span class="step-num">${p.num}</span><span class="tag gold" style="margin-left:8px">${esc(p.when)}</span><h3 style="font-size:15px;margin:8px 0 6px">${esc(p.title)}</h3><p style="font-size:12.5px;color:var(--text-soft);margin:0">${rich(p.detail)}</p></div>`).join("")}</div>

      <div class="calc-panel">
        <span class="eyebrow">SIMULATEUR INTERACTIF · CONTRÔLE BUDGÉTAIRE &amp; FORECAST</span>
        <h3 style="margin:6px 0 4px">Tester une dérive budgétaire en cours d'exercice (MCH2)</h3>
        <p class="small-note">Modifiez les valeurs pour voir le disponible réel, le taux de consommation vs linéaire et l'alerte d'atterrissage (Forecast).</p>
        <div class="calc-grid">
          <label class="calc-field">Budget voté annuel (CHF)<input type="number" class="form-control" id="bud-voted" step="10000" min="10000" value="${state.budVoted}"></label>
          <label class="calc-field">Réalisé cumulé (CHF)<input type="number" class="form-control" id="bud-spent" step="10000" min="0" value="${state.budSpent}"></label>
          <label class="calc-field">Engagé ferme restant (CHF)<input type="number" class="form-control" id="bud-committed" step="10000" min="0" value="${state.budCommitted}"></label>
          <label class="calc-field">Mois écoulé (1–12)<input type="number" class="form-control" id="bud-month" min="1" max="12" value="${state.budMonth}"></label>
        </div>
        <div id="bud-sim-results">${budSimHtml()}</div>
      </div>

      <div class="section-block">
        <h3>Formules essentielles du contrôle de gestion public</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Indicateur</th><th>Formule</th><th>Utilisation DGOCEJ</th></tr></thead>
          <tbody>${B.coreFormulas.map(f => `<tr><td><strong>${esc(f.name)}</strong></td><td><code>${esc(f.formula)}</code></td><td>${rich(f.note)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="section-block">
        <h3>KPIs quantitatifs &amp; qualitatifs par service (périmètre 2541)</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Service</th><th>Indicateurs quantitatifs</th><th>Indicateurs qualitatifs</th></tr></thead>
          <tbody>${B.serviceKpis.map(k => `<tr><td><span class="tag sky">${esc(k.service)}</span></td><td>${esc(k.quant)}</td><td>${esc(k.qual)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>`;
    } else if (state.c2541Tab === "sci") {
      const S = C.sciAndProcesses;
      body = `<div class="step-cards">${S.cosoComponents.map(c => `<div class="step-card"><span class="step-num">${c.num}</span><h3 style="font-size:15px;margin:4px 0 6px">${esc(c.name)}</h3><p style="font-size:12.5px;color:var(--text-soft);margin:0">${rich(c.detail)}</p></div>`).join("")}</div>
      <div class="glass-panel" style="padding:20px;margin-top:16px;border-left:4px solid var(--mint)">
        <span class="eyebrow">RÈGLE D'OR DU SCI · SÉPARATION DES 4 FONCTIONS</span>
        <ul class="bullet-list" style="margin-top:8px">${S.fourSegregation.map(x => `<li>${rich(x)}</li>`).join("")}</ul>
      </div>
      <div class="section-block">
        <h3>Matrice des Risques et Contrôles (RCM) — Exemple OCEJ</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Processus</th><th>Risque majeur</th><th>Contrôle clé à mettre en place</th><th>Fréquence</th></tr></thead>
          <tbody>${S.rcmExamples.map(r => `<tr><td><strong>${esc(r.process)}</strong></td><td>${esc(r.risk)}</td><td>${esc(r.control)}</td><td><span class="tag gold">${esc(r.freq)}</span></td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="section-block">
        <h3>Référentiel des processus (SIPOC · BPMN · RACI)</h3>
        <div class="focus-row">${S.processMethod.map(p => `<article class="focus-card glass-panel"><h3>${esc(p.tool)}</h3><p>${rich(p.role)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>Marchés publics suisses — Seuils indicatifs AIMP 2019 (Genève)</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Procédure</th><th>Fournitures</th><th>Services</th><th>Travaux</th><th>Règle clé</th></tr></thead>
          <tbody>${S.aimpThresholds.map(a => `<tr><td><strong>${esc(a.proc)}</strong></td><td>${esc(a.goods)}</td><td>${esc(a.services)}</td><td>${esc(a.works)}</td><td>${rich(a.rule)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>`;
    } else if (state.c2541Tab === "ocej") {
      const E = C.ocejAndSi;
      body = `<div class="notice">${icon("building", 18)}<span>${rich(E.intro)}</span></div>
      <div class="compare-grid" style="margin-top:16px">
        ${E.core4.map(s => `<article class="split-compare is-ge">
          <span class="canton-pill is-ge">PÉRIMÈTRE 2541</span>
          <h3>${esc(s.code)} — ${esc(s.name)}</h3>
          <p><strong>Mission :</strong> ${esc(s.mission)}</p>
          <p style="margin:0;color:var(--mint);font-size:13px"><strong>Focus financier &amp; admin :</strong> ${esc(s.financeFocus)}</p>
        </article>`).join("")}
      </div>
      <div class="section-block">
        <h3>Les 3 autres services de l'OCEJ (hors périmètre direct mais interfaces)</h3>
        <div class="focus-row">${E.other3.map(s => `<article class="focus-card glass-panel"><span class="tag sky">${esc(s.code)}</span><h3 style="margin-top:6px">${esc(s.name)}</h3><p>${esc(s.mission)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>Gouvernance SI &amp; Fonctions support (OCSIN · DOSI · Logistique DIP)</h3>
        <div class="focus-row">${E.siAndSupport.map(s => `<article class="focus-card glass-panel"><span class="tag violet">${esc(s.actor)}</span><h3 style="margin-top:6px">${esc(s.full)}</h3><p>${esc(s.role)}</p></article>`).join("")}</div>
      </div>`;
    } else if (state.c2541Tab === "exercices") {
      const allEx = EXERCICES_2541 || [];
      const cats = ["Tout", ...new Set(allEx.map(x => x.category))];
      const doneCount = allEx.filter(x => state.exoDone[x.id]).length;
      const donePct = allEx.length ? Math.round((doneCount / allEx.length) * 100) : 0;
      const list = state.exoCat === "Tout" ? allEx : allEx.filter(x => x.category === state.exoCat);

      body = `<div class="exo-progress">
        <div>
          <span class="eyebrow">ENTRAÎNEMENT CHIFFRÉ · CHF (DIP / DGOCEJ)</span>
          <h3 style="margin:4px 0 0">${doneCount} / ${allEx.length} exercices maîtrisés (${donePct} %)</h3>
        </div>
        <div class="exo-progress-bar">
          <div class="mastery-bar"><span style="width:${donePct}%"></span></div>
        </div>
        <button type="button" class="button subtle" data-action="reset-exos">${icon("reset", 14)}Réinitialiser progression</button>
      </div>

      <div class="dir-domain-pills">
        ${cats.map(c => {
          const cnt = c === "Tout" ? allEx.length : allEx.filter(x => x.category === c).length;
          return `<button type="button" class="pill${state.exoCat === c ? " is-selected" : ""}" data-action="set-exo-cat" data-val="${esc(c)}">${esc(c === "Tout" ? `Tous (${cnt})` : `${c} (${cnt})`)}</button>`;
        }).join("")}
      </div>

      ${list.map(ex => {
        const isDone = Boolean(state.exoDone[ex.id]);
        const isOpen = state.exoOpenSolutions.has(ex.id);
        const res = state.exoResults[ex.id] || {};
        return `<article class="exo-card${isDone ? " is-done" : ""}" id="card-${esc(ex.id)}">
          <div class="exo-meta">
            <span class="tag coral">EXERCICE ${String(ex.num).padStart(2, "0")}</span>
            <span class="tag sky">${esc(ex.category)}</span>
            <span class="tag gold">${esc(ex.difficulty)} · ${esc(ex.duration)}</span>
            <span class="canton-pill is-ge">${esc(ex.service)}</span>
            ${isDone ? `<span class="canton-pill is-vd" style="margin-left:auto">✓ Maîtrisé</span>` : ""}
          </div>
          <h3>${esc(ex.title)}</h3>
          <p class="exo-scenario">${rich(ex.scenario)}</p>

          <div class="swiss-table-wrap"><table class="swiss-table" style="min-width:440px">
            <thead><tr>${ex.tableHeaders.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${ex.tableRows.map(row => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>

          <div>
            <strong style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)">Questions à traiter</strong>
            <ol class="exo-questions" style="margin-top:6px">${ex.questions.map(q => `<li>${rich(q)}</li>`).join("")}</ol>
          </div>

          <div class="exo-checks-grid">
            ${ex.checks.map(ck => {
              const key = `${ex.id}__${ck.id}`;
              const val = state.exoInputs[key] ?? "";
              const status = res[ck.id];
              return `<div class="exo-check-box">
                <label for="in-${esc(key)}">${esc(ck.label)}</label>
                <div class="exo-input-row">
                  <input type="text" inputmode="decimal" class="form-control" id="in-${esc(key)}" data-exo-input="${esc(key)}" value="${esc(val)}" placeholder="Votre calcul…">
                  <span class="exo-unit">${esc(ck.unit)}</span>
                </div>
                ${status === "ok" ? `<span class="exo-feedback is-ok">✓ Exact !</span>`
                  : status === "err" ? `<span class="exo-feedback is-err">✗ À revérifier (écart détecté)</span>` : ""}
              </div>`;
            }).join("")}
          </div>

          <div>
            <label for="note-${esc(ex.id)}" style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:5px">Mon brouillon / Ma note managériale (sauvegardé localement)</label>
            <textarea id="note-${esc(ex.id)}" class="form-control exo-notes" data-exo-note="${esc(ex.id)}" placeholder="Notez vos étapes de calcul et votre recommandation à la DGOCEJ…">${esc(state.exoNotes[ex.id] || "")}</textarea>
          </div>

          <div class="exo-actions">
            <button type="button" class="button primary" data-action="check-exo" data-id="${esc(ex.id)}">${icon("check", 14)}Vérifier mes calculs</button>
            <button type="button" class="button subtle" data-action="toggle-exo-sol" data-id="${esc(ex.id)}">${isOpen ? "Masquer le corrigé" : "Afficher le corrigé complet"}</button>
            <button type="button" class="button ${isDone ? "primary" : "subtle"}" style="margin-left:auto" data-action="toggle-exo-done" data-id="${esc(ex.id)}">${isDone ? "✓ Maîtrisé" : "Marquer maîtrisé"}</button>
          </div>

          ${isOpen ? `<div class="exo-solution">
            <span class="eyebrow">CORRIGÉ DÉTAILLÉ PAS À PAS</span>
            <ol>${ex.solutionSteps.map(st => `<li>${rich(st)}</li>`).join("")}</ol>
            <div style="font-size:12.5px;color:var(--text-soft)"><strong>Note / Décision attendue (DGOCEJ) :</strong> ${rich(ex.managerNote)}</div>
            <div class="exo-pitfall"><strong>Piège classique à éviter :</strong> ${esc(ex.pitfall)}</div>
          </div>` : ""}
        </article>`;
      }).join("")}`;
    } else {
      const R = C.publicRhAndInterview;
      const answeredCount = Object.keys(state.quizAnswers).length;
      const score = R.quiz.filter((q, i) => state.quizAnswers[i] === q.ans).length;
      body = `<div class="focus-row">${R.publicLaw.map(l => `<article class="focus-card glass-panel"><span class="tag coral">${esc(l.law)}</span><h3 style="margin-top:6px">${esc(l.title)}</h3><p>${rich(l.detail)}</p></article>`).join("")}</div>
      <div class="section-block">
        <h3>${R.interviewQuestions.length} questions d'entretien ciblées Jury DIP / DGOCEJ (Poste 2541)</h3>
        <div class="accordion-list">${R.interviewQuestions.map((q, i) => `<article class="accordion-item">
          <button type="button" class="accordion-trigger" data-action="toggle-acc" aria-expanded="false" aria-controls="q2541-${i}"><span class="question-index">${String(i + 1).padStart(2, "0")}</span><strong>${esc(q.q)}</strong>${icon("chevron-down", 16)}</button>
          <div class="accordion-panel" id="q2541-${i}" hidden>${rich(q.strat)}</div>
        </article>`).join("")}</div>
      </div>
      <div class="section-block">
        <div class="section-title-row">
          <div><h2>QCM de validation (${R.quiz.length} questions)</h2><p>Score actuel : <strong>${score} / ${R.quiz.length}</strong> (${answeredCount} répondue${answeredCount > 1 ? "s" : ""})</p></div>
          <button type="button" class="button subtle" data-action="reset-quiz-2541">${icon("reset", 14)}Réinitialiser QCM</button>
        </div>
        ${R.quiz.map((q, qi) => {
          const picked = state.quizAnswers[qi];
          const hasPicked = picked !== undefined;
          return `<div class="quiz-card">
            <h4>${qi + 1}. ${esc(q.q)}</h4>
            <div class="quiz-opts">
              ${q.opts.map((opt, oi) => {
                const cls = !hasPicked ? "" : (oi === q.ans ? "is-correct" : (oi === picked ? "is-wrong" : ""));
                return `<button type="button" class="quiz-opt ${cls}" data-action="answer-quiz-2541" data-qi="${qi}" data-oi="${oi}">${esc(opt)}</button>`;
              }).join("")}
            </div>
            ${hasPicked ? `<div class="quiz-exp"><strong>Explication :</strong> ${esc(q.exp)}</div>` : ""}
          </div>`;
        }).join("")}
      </div>`;
    }

    return `<section class="page" aria-labelledby="c2541-title">
      ${sectionHead("COURS SUR-MESURE · ÉTAT DE GENÈVE (DIP / DGOCEJ)", "Finances publiques, SCI <span class='text-gradient'>&amp; Poste 2541.</span>", "Analyse croisée de l'offre Classe 20 et du parcours Management des Établissements de Santé — avec pont PCG/EPRD → MCH2/LGAF, simulateur budgétaire, COSO/AIMP, OCEJ et QCM.", `<button type="button" class="button subtle" data-action="open-sources">${icon("book", 15)}LGAF / LPAC / AIMP</button>`)}
      <div class="ch-tabs" role="tablist">
        ${tabs.map(([id, lbl]) => `<button type="button" class="ch-tab${state.c2541Tab === id ? " is-active" : ""}" data-action="set-c2541-tab" data-tab="${id}">${esc(lbl)}</button>`).join("")}
      </div>
      <div id="c2541-body">${body}</div>
    </section>`;
  }

  function renderPosteEmsMandement() {
    const E = COURS_EMS_MANDEMENT;
    if (!E) return `<section class="page"><p>Module EMS Mandement indisponible.</p></section>`;
    const O = E.offerSummary;
    const allEx = E.exercises || [];
    const quizList = E.interviewAndQuiz?.quiz || [];
    const tabs = [
      ["diagnostic", "Offre & Compatibilité"],
      ["smq", "SMQ, Audits & Qualité EMS"],
      ["accueil-cct", "Accueil, CCT FEGEMS & 3 Étages"],
      ["day1-ems", "Kit Day 1 · 3 Sites & Modèles"],
      ["exercices-ems", `${allEx.length} Exercices ciblés`],
      ["entretien-ems", `Entretien DG & QCM (${quizList.length})`]
    ];

    let body = "";
    if (state.emsTab === "diagnostic") {
      const comp = E.compatibility;
      body = `<div class="glass-panel" style="padding:20px;margin-bottom:18px;border-left:4px solid var(--ch-red)">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:flex-start">
          <div>
            <span class="tag coral">OFFRE FEGEMS N°${esc(O.ref)} · DÉLAI ${esc(O.deadline)}</span>
            <h2 style="margin:6px 0 4px;font-size:19px">${esc(O.title)}</h2>
            <p style="margin:0;font-size:13px;color:var(--text-soft)">${esc(O.employer)} · ${esc(O.sites)}</p>
          </div>
          <a class="button primary" href="${esc(O.url)}" target="_blank" rel="noopener noreferrer">${icon("external", 14)}Voir l'offre FEGEMS</a>
        </div>
        <div class="calc-result-grid" style="margin-top:14px">
          <div class="calc-result-box"><span>Contrat &amp; Taux</span><strong>${esc(O.contract)} · ${esc(O.rate)}</strong><small>${esc(O.contact)} (${esc(O.email)})</small></div>
          <div class="calc-result-box"><span>Délai de candidature</span><strong>${esc(O.deadline)}</strong><small>4 fichiers PDF séparés par e-mail</small></div>
          <div class="calc-result-box"><span>Date d'entrée</span><strong>À convenir</strong><small>${esc(O.startDate)}</small></div>
        </div>
        <div class="detail-grid" style="margin-top:14px">
          <div class="detail-cell"><h3>5 missions principales</h3><ul class="bullet-list">${O.missions.map(m => `<li>${rich(m)}</li>`).join("")}</ul></div>
          <div class="detail-cell"><h3>Profil recherché</h3><ul class="bullet-list">${O.profile.map(p => `<li>${rich(p)}</li>`).join("")}</ul></div>
        </div>
        <div class="notice" style="margin-top:12px">${icon("file", 16)}<span>${rich(O.deliveryRule)}</span></div>
      </div>

      <div class="compat-card glass-panel">
        <div class="compat-head">
          <div class="compat-score-ring" style="--score:${Number(comp.overallScore) || 0}" aria-label="Score de compatibilité global : ${Number(comp.overallScore) || 0} pour cent">
            <div><strong>${Number(comp.overallScore) || 0}%</strong><span>Compatibilité</span></div>
          </div>
          <div class="compat-summary">
            <span class="canton-pill is-vd">PROGRESSION : ${Number(comp.previousScore) || 76}% → ${Number(comp.overallScore) || 88}%</span>
            <h3 style="margin:8px 0 6px;font-size:18px">Diagnostic ciblé — Les EMS du Mandement Sàrl</h3>
            <p style="margin:0;font-size:13px;line-height:1.55;color:var(--text-soft)">${rich(comp.summary)}</p>
          </div>
        </div>
        <div class="compat-bars">
          ${(comp.pillars || []).map(p => {
            const tone = p.score >= 85 ? "is-high" : p.score >= 70 ? "is-mid" : "is-low";
            return `<div class="compat-pillar">
              <div class="compat-pillar-top">
                <strong>${esc(p.label)}</strong>
                <span class="compat-pillar-val ${tone}">${p.score}% · ${esc(p.status)}</span>
              </div>
              <div class="compat-bar-track"><span class="compat-bar-fill ${tone}" style="width:${Math.max(0, Math.min(100, p.score))}%"></span></div>
              <p class="compat-pillar-proof">${rich(p.proof)}</p>
              <div class="compat-pillar-foot">
                <small>${rich(p.nextStep)}</small>
                <button type="button" class="roadmap-task-link" style="margin-left:0;padding:2px 0" data-action="set-ems-tab" data-tab="${esc(p.targetTab)}">Travailler →</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="audit-grid">
        <div class="audit-col is-acquired">
          <span class="canton-pill is-vd">ACQUIS PROUVÉS (${E.audit.acquired.length})</span>
          <h3 style="margin:8px 0 12px">Vos points forts directement transférables</h3>
          ${E.audit.acquired.map(a => `<div class="audit-item">
            <strong>${esc(a.domain)}</strong>
            <span class="audit-source">Sources : ${esc(a.source)}</span>
            <p>${rich(a.proof)}</p>
            <p style="color:var(--mint);margin-top:6px"><strong>Argument DG :</strong> ${rich(a.pitch)}</p>
          </div>`).join("")}
        </div>
        <div class="audit-col is-gaps">
          <span class="canton-pill is-ch">AXES À AMÉLIORER (${E.audit.gaps.length})</span>
          <h3 style="margin:8px 0 12px">Priorités de montée en compétence</h3>
          ${E.audit.gaps.map(g => `<div class="audit-item">
            <span class="gap-badge ${g.urgency === "Critique" ? "is-critical" : "is-high"}">${esc(g.urgency)}</span>
            <strong>${esc(g.topic)}</strong>
            <p>${rich(g.why)}</p>
            <button type="button" class="roadmap-task-link" style="margin-left:0;margin-top:6px;padding:3px 0" data-action="set-ems-tab" data-tab="${esc(g.targetTab)}">Ouvrir le cours / exercice →</button>
          </div>`).join("")}
        </div>
      </div>

      <div class="notice" style="margin-top:16px">${icon("target", 18)}<div><strong>Stratégie de candidature avant le ${esc(O.deadline)} :</strong><ul class="bullet-list" style="margin-top:6px">${E.audit.applicationStrategy.map(s => `<li>${rich(s)}</li>`).join("")}</ul></div></div>`;
    } else if (state.emsTab === "smq") {
      const S = E.smqCourse;
      body = `<div class="section-block" style="margin-top:0">
        <h3>Pont Qualité France (HAS / Ageval / ARS) → Suisse EMS GE (SQS / Qualivista / OCS)</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>🇫🇷 Vos acquis France</th><th>🇨🇭 EMS Genevois</th><th>Ce qui change concrètement</th></tr></thead>
          <tbody>${S.bridge.map(b => `<tr><td>${esc(b.fr)}</td><td><strong>${esc(b.ch)}</strong></td><td>${rich(b.detail)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="section-block">
        <h3>Les 6 étapes d'un audit interne EMS (ISO 19011 / Qualivista)</h3>
        <div class="step-cards">${S.auditSteps.map(st => `<div class="step-card"><span class="step-num">${st.num}</span><h3 style="font-size:15px;margin:6px 0">${esc(st.title)}</h3><p style="font-size:12.5px;color:var(--text-soft);margin:0">${rich(st.detail)}</p></div>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>6 priorités contrôlées lors d'une inspection OCS / SCAV (Genève)</h3>
        <div class="focus-row">${S.ocsChecks.map(c => `<article class="focus-card glass-panel"><span class="tag sky">OCS / SCAV</span><h3 style="margin-top:6px">${esc(c.title)}</h3><p>${rich(c.detail)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>Spécificité multi-sites : AVS vs Villa Mandement (Psychiatrie)</h3>
        <div class="compare-grid">${S.multiSiteSpecifics.map((m, i) => `<article class="split-compare ${i === 0 ? "is-ge" : "is-vd"}">
          <span class="canton-pill ${i === 0 ? "is-ge" : "is-vd"}">${i === 0 ? "ÂGES AVS" : "PSYCHIATRIE ADULTE"}</span>
          <h3>${esc(m.site)}</h3>
          <p style="margin:0 0 8px"><strong>Public :</strong> ${esc(m.focus)}</p>
          <ul class="bullet-list">${m.points.map(pt => `<li>${rich(pt)}</li>`).join("")}</ul>
        </article>`).join("")}</div>
      </div>`;
    } else if (state.emsTab === "accueil-cct") {
      const A = E.accueilCctCourse;
      body = `<div class="section-block" style="margin-top:0">
        <h3>Les 6 responsabilités de l'équipe d'accueil institutionnel (3 sites)</h3>
        <div class="focus-row">${A.accueilMissions.map(m => `<article class="focus-card glass-panel"><span class="tag violet">ACCUEIL &amp; ADMIN</span><h3 style="margin-top:6px">${esc(m.title)}</h3><p>${rich(m.detail)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>Les 3 étages du financement EMS genevois (LAMal / PLAISIR / SPC)</h3>
        <div class="focus-row">${A.threeTiers.map(t => `<article class="focus-card glass-panel"><span class="tag gold">${esc(t.who)}</span><h3 style="margin-top:6px">${esc(t.tier)}</h3><p>${rich(t.detail)}</p></article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>6 règles clés CCT FEGEMS &amp; Code des obligations (CO)</h3>
        <div class="focus-row">${A.cctRules.map(r => `<article class="focus-card glass-panel"><span class="tag coral">CO / CCT</span><h3 style="margin-top:6px">${esc(r.rule)}</h3><p>${rich(r.detail)}</p></article>`).join("")}</div>
      </div>`;
    } else if (state.emsTab === "day1-ems") {
      const K = E.day1Ems;
      body = `<div class="notice">${icon("target", 18)}<span><strong>Kit Day 1 — 3 Sites (La Plaine, Mandement, Villa Mandement) :</strong> plan 30/60/90 jours, 4 modèles prêts à copier et 4 scénarios de crise terrain.</span></div>
      <div class="section-block">
        <h3>Plan d'intégration 30 / 60 / 90 jours</h3>
        <div class="step-cards day1-steps">${K.roadmap306090.map((st, idx) => `<div class="step-card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <span class="step-num">${idx + 1}</span>
            <span class="tag gold">${esc(st.phase)}</span>
          </div>
          <h3 style="font-size:15px;margin:0 0 8px">${esc(st.title)}</h3>
          <ul class="bullet-list" style="margin-bottom:10px">${st.goals.map(g => `<li>${rich(g)}</li>`).join("")}</ul>
          <div class="day1-deliverable"><strong>Livrable :</strong> ${esc(st.deliverable)}</div>
        </div>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>4 modèles professionnels prêts à copier en 1 clic</h3>
        <div class="accordion-list">${K.templates.map((t, i) => `<article class="accordion-item">
          <button type="button" class="accordion-trigger" data-action="toggle-acc" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="emstpl-${esc(t.id)}">
            <span class="question-index">M${i + 1}</span>
            <strong>${esc(t.title)}</strong>
            ${icon("chevron-down", 16)}
          </button>
          <div class="accordion-panel" id="emstpl-${esc(t.id)}" ${i === 0 ? "" : "hidden"}>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <span style="font-size:12.5px;color:var(--muted)">${esc(t.context)}</span>
              <button type="button" class="button primary" data-action="copy-ems-tpl" data-id="${esc(t.id)}">${icon("clipboard", 14)}Copier le modèle</button>
            </div>
            <pre class="day1-tpl-pre">${esc(t.content)}</pre>
          </div>
        </article>`).join("")}</div>
      </div>
      <div class="section-block">
        <h3>4 scénarios de crise terrain EMS (testez vos réflexes)</h3>
        <div class="crisis-grid">${K.crisisScenarios.map((cr, idx) => {
          const isOpen = state.emsCrisisOpen.has(cr.id);
          return `<article class="crisis-card glass-panel">
            <div class="exo-meta">
              <span class="tag coral">CRISE 0${idx + 1}</span>
              <span class="canton-pill is-ge">${esc(cr.site)}</span>
            </div>
            <h4 style="margin:0;font-size:15px">${esc(cr.title)}</h4>
            <p style="margin:0;font-size:13px;line-height:1.5;color:var(--text-soft)">${esc(cr.situation)}</p>
            <button type="button" class="button ${isOpen ? "subtle" : "primary"}" style="justify-self:start" data-action="toggle-ems-crisis" data-id="${esc(cr.id)}">${isOpen ? "Masquer la réponse" : "Voir les réflexes Day 1"}</button>
            ${isOpen ? `<div class="crisis-reveal">
              <ul class="bullet-list">${cr.reflexes.map(r => `<li>${rich(r)}</li>`).join("")}</ul>
              <div class="exo-pitfall"><strong>Erreur fatale à éviter :</strong> ${esc(cr.fatalMistake)}</div>
            </div>` : ""}
          </article>`;
        }).join("")}</div>
      </div>`;
    } else if (state.emsTab === "exercices-ems") {
      const cats = ["Tout", ...new Set(allEx.map(x => x.category))];
      const doneCount = allEx.filter(x => state.emsExoDone[x.id]).length;
      const donePct = allEx.length ? Math.round((doneCount / allEx.length) * 100) : 0;
      const list = state.emsExoCat === "Tout" ? allEx : allEx.filter(x => x.category === state.emsExoCat);
      body = `<div class="exo-progress">
        <div>
          <span class="eyebrow">ENTRAÎNEMENT CIBLÉ EMS · CHF &amp; QUALITÉ</span>
          <h3 style="margin:4px 0 0">${doneCount} / ${allEx.length} exercices maîtrisés (${donePct} %)</h3>
        </div>
        <div class="exo-progress-bar"><div class="mastery-bar"><span style="width:${donePct}%"></span></div></div>
        <button type="button" class="button subtle" data-action="reset-ems-exos">${icon("reset", 14)}Réinitialiser progression</button>
      </div>
      <div class="dir-domain-pills">
        ${cats.map(c => {
          const cnt = c === "Tout" ? allEx.length : allEx.filter(x => x.category === c).length;
          return `<button type="button" class="pill${state.emsExoCat === c ? " is-selected" : ""}" data-action="set-ems-exo-cat" data-val="${esc(c)}">${esc(c === "Tout" ? `Tous (${cnt})` : `${c} (${cnt})`)}</button>`;
        }).join("")}
      </div>
      ${list.map(ex => {
        const isDone = Boolean(state.emsExoDone[ex.id]);
        const isOpen = state.emsExoOpenSolutions.has(ex.id);
        const res = state.emsExoResults[ex.id] || {};
        return `<article class="exo-card${isDone ? " is-done" : ""}" id="card-${esc(ex.id)}">
          <div class="exo-meta">
            <span class="tag coral">EMS ${String(ex.num).padStart(2, "0")}</span>
            <span class="tag sky">${esc(ex.category)}</span>
            <span class="tag gold">${esc(ex.difficulty)} · ${esc(ex.duration)}</span>
            <span class="canton-pill is-ge">${esc(ex.service)}</span>
            ${isDone ? `<span class="canton-pill is-vd" style="margin-left:auto">✓ Maîtrisé</span>` : ""}
          </div>
          <h3>${esc(ex.title)}</h3>
          <p class="exo-scenario">${rich(ex.scenario)}</p>
          <div class="swiss-table-wrap"><table class="swiss-table" style="min-width:440px">
            <thead><tr>${ex.tableHeaders.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${ex.tableRows.map(row => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
          <div>
            <strong style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)">Questions à traiter</strong>
            <ol class="exo-questions" style="margin-top:6px">${ex.questions.map(q => `<li>${rich(q)}</li>`).join("")}</ol>
          </div>
          <div class="exo-checks-grid">
            ${ex.checks.map(ck => {
              const key = `${ex.id}__${ck.id}`;
              const val = state.emsExoInputs[key] ?? "";
              const status = res[ck.id];
              return `<div class="exo-check-box">
                <label for="in-${esc(key)}">${esc(ck.label)}</label>
                <div class="exo-input-row">
                  <input type="text" inputmode="decimal" class="form-control" id="in-${esc(key)}" data-ems-exo-input="${esc(key)}" value="${esc(val)}" placeholder="Votre calcul…">
                  <span class="exo-unit">${esc(ck.unit)}</span>
                </div>
                ${status === "ok" ? `<span class="exo-feedback is-ok">✓ Exact !</span>`
                  : status === "err" ? `<span class="exo-feedback is-err">✗ À revérifier (écart détecté)</span>` : ""}
              </div>`;
            }).join("")}
          </div>
          <div>
            <label for="note-${esc(ex.id)}" style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:5px">Mon brouillon / Ma note (sauvegardé localement)</label>
            <textarea id="note-${esc(ex.id)}" class="form-control exo-notes" data-ems-exo-note="${esc(ex.id)}" placeholder="Notez vos étapes de calcul et votre décision…">${esc(state.emsExoNotes[ex.id] || "")}</textarea>
          </div>
          <div class="exo-actions">
            <button type="button" class="button primary" data-action="check-ems-exo" data-id="${esc(ex.id)}">${icon("check", 14)}Vérifier mes calculs</button>
            <button type="button" class="button subtle" data-action="toggle-ems-exo-sol" data-id="${esc(ex.id)}">${isOpen ? "Masquer le corrigé" : "Afficher le corrigé complet"}</button>
            <button type="button" class="button ${isDone ? "primary" : "subtle"}" style="margin-left:auto" data-action="toggle-ems-exo-done" data-id="${esc(ex.id)}">${isDone ? "✓ Maîtrisé" : "Marquer maîtrisé"}</button>
          </div>
          ${isOpen ? `<div class="exo-solution">
            <span class="eyebrow">CORRIGÉ DÉTAILLÉ PAS À PAS</span>
            <ol>${ex.solutionSteps.map(st => `<li>${rich(st)}</li>`).join("")}</ol>
            <div style="font-size:12.5px;color:var(--text-soft)"><strong>Décision attendue :</strong> ${rich(ex.managerNote)}</div>
            <div class="exo-pitfall"><strong>Piège classique à éviter :</strong> ${esc(ex.pitfall)}</div>
          </div>` : ""}
        </article>`;
      }).join("")}`;
    } else {
      const R = E.interviewAndQuiz;
      const answeredCount = Object.keys(state.emsQuizAnswers).length;
      const score = R.quiz.filter((q, i) => state.emsQuizAnswers[i] === q.ans).length;
      body = `<div class="section-block" style="margin-top:0">
        <h3>${R.questions.length} questions d'entretien ciblées — Directeur général (Les EMS du Mandement)</h3>
        <div class="accordion-list">${R.questions.map((q, i) => `<article class="accordion-item">
          <button type="button" class="accordion-trigger" data-action="toggle-acc" aria-expanded="false" aria-controls="qems-${i}"><span class="question-index">${String(i + 1).padStart(2, "0")}</span><strong>${esc(q.q)}</strong>${icon("chevron-down", 16)}</button>
          <div class="accordion-panel" id="qems-${i}" hidden>${rich(q.strat)}</div>
        </article>`).join("")}</div>
      </div>
      <div class="section-block">
        <div class="section-title-row">
          <div><h2>QCM de validation EMS (${R.quiz.length} questions)</h2><p>Score actuel : <strong>${score} / ${R.quiz.length}</strong> (${answeredCount} répondue${answeredCount > 1 ? "s" : ""})</p></div>
          <button type="button" class="button subtle" data-action="reset-quiz-ems">${icon("reset", 14)}Réinitialiser QCM</button>
        </div>
        ${R.quiz.map((q, qi) => {
          const picked = state.emsQuizAnswers[qi];
          const hasPicked = picked !== undefined;
          return `<div class="quiz-card">
            <h4>${qi + 1}. ${esc(q.q)}</h4>
            <div class="quiz-opts">
              ${q.opts.map((opt, oi) => {
                const cls = !hasPicked ? "" : (oi === q.ans ? "is-correct" : (oi === picked ? "is-wrong" : ""));
                return `<button type="button" class="quiz-opt ${cls}" data-action="answer-quiz-ems" data-qi="${qi}" data-oi="${oi}">${esc(opt)}</button>`;
              }).join("")}
            </div>
            ${hasPicked ? `<div class="quiz-exp"><strong>Explication :</strong> ${esc(q.exp)}</div>` : ""}
          </div>`;
        }).join("")}
      </div>`;
    }

    return `<section class="page" aria-labelledby="ems-title">
      ${sectionHead("OFFRE FEGEMS N°59220 · SATIGNY & DARDAGNY (GE)", "Adjoint·e de direction <span class='text-gradient'>EMS du Mandement.</span>", "Évaluation de compatibilité (88 %), axes à améliorer, cours ciblés SMQ / Audits / 3 étages / CCT FEGEMS / nLPD, Kit Day 1 (3 sites), 8 exercices corrigés et QCM (12).", `<button type="button" class="button subtle" data-action="open-sources">${icon("book", 15)}FEGEMS / CO / nLPD</button>`)}
      <div class="ch-tabs" role="tablist">
        ${tabs.map(([id, lbl]) => `<button type="button" class="ch-tab${state.emsTab === id ? " is-active" : ""}" data-action="set-ems-tab" data-tab="${id}">${esc(lbl)}</button>`).join("")}
      </div>
      <div id="ems-body">${body}</div>
    </section>`;
  }

  /* ======================== PAGE : FINANCEMENT & FRONTALIER ======================== */
  function computeFrontalier() {
    const brut = Math.max(30000, Number(state.simBrut) || 110000);
    const fx = Math.max(0.8, Number(state.simFx) || 1.07);
    const isGE = state.simCanton === "GE";
    // Cotisations sociales salarié estimatives (ordre de grandeur pédagogique)
    const avs = brut * 0.053;
    const ac = Math.min(brut, 148200) * 0.011;
    const laaIjm = brut * 0.018;
    const lpp = Math.max(0, brut - 26460) * 0.055; // part salarié indicative ~30-40 ans
    const socialTotal = avs + ac + laaIjm + lpp;
    const netSocial = brut - socialTotal;

    // Impôt estimé (taux effectif moyen célibataire sans enfant à titre indicatif)
    let taxRate = isGE
      ? (brut < 85000 ? 0.135 : brut < 120000 ? 0.165 : brut < 150000 ? 0.19 : 0.215)
      : (brut < 85000 ? 0.13 : brut < 120000 ? 0.165 : brut < 150000 ? 0.20 : 0.23);
    // À Genève, quasi-résident peut optimiser légèrement (~1.5% estimatif pédagog.)
    const taxAnnual = netSocial * taxRate;
    const healthAnnual = state.simIns === "LAMal" ? 320 * 12 : Math.max(0, (netSocial * fx - 23000) * 0.08) / fx;
    const netAfterAll = netSocial - taxAnnual - healthAnnual;

    return {
      brut, fx, isGE, avs, ac, laaIjm, lpp, socialTotal, netSocial, taxRate, taxAnnual, healthAnnual, netAfterAll,
      m12Social: netSocial / 12, m13Social: netSocial / 13,
      m12FinalChf: netAfterAll / 12, m12FinalEur: (netAfterAll / 12) * fx
    };
  }
  function simResultHtml() {
    const r = computeFrontalier();
    const fmt = n => Math.round(n).toLocaleString("fr-CH");
    return `<div class="calc-result-grid">
      <div class="calc-result-box"><span>Cotisations sociales CH / an</span><strong>− ${fmt(r.socialTotal)} CHF</strong><small>AVS ${fmt(r.avs)} · LPP ${fmt(r.lpp)} · AC ${fmt(r.ac)} · LAA/IJM ${fmt(r.laaIjm)}</small></div>
      <div class="calc-result-box"><span>Net social mensuel</span><strong>${fmt(r.m12Social)} CHF</strong><small>Base 12 mois (${fmt(r.m13Social)} CHF sur 13 mois)</small></div>
      <div class="calc-result-box"><span>Impôt estimé (${r.isGE ? "Source GE" : "Imposé FR"})</span><strong>− ${fmt(r.taxAnnual)} CHF/an</strong><small>Taux indicatif ~${Math.round(r.taxRate * 100)} % (célibataire sans enfant)</small></div>
      <div class="calc-result-box"><span>Assurance (${esc(state.simIns)})</span><strong>− ${fmt(r.healthAnnual)} CHF/an</strong><small>${state.simIns === "LAMal" ? "Prime fixe indicative ~320 CHF/m" : "8 % RFR après abattement"}</small></div>
      <div class="calc-result-box is-highlight"><span>Net dispo estimé / mois</span><strong>${fmt(r.m12FinalChf)} CHF</strong><small>≈ <strong>${fmt(r.m12FinalEur)} € / mois</strong> (taux ${r.fx.toFixed(2)})</small></div>
    </div>`;
  }
  function renderFinancement() {
    return `<section class="page" aria-labelledby="fin-title">
      ${sectionHead("FLUX FINANCIERS & FISCALITÉ", "Financement suisse <span class='text-gradient'>&amp; simulateur frontalier.</span>", "Comment se financent un EMS (3 étages), un hôpital (SwissDRG/TARDOC), une fondation handicap (LIPPI) et quel net réel attendre sur Vaud ou Genève.")}

      <div class="focus-row">
        ${FINANCING.emsThreeTiers.map((t, i) => `<article class="focus-card glass-panel">
          <span class="eyebrow">EMS · ÉTAGE 0${i + 1}</span>
          <h3>${esc(t.tier)}</h3>
          <p><strong>Payeur :</strong> ${esc(t.payer)}</p>
          <p><strong>Outil :</strong> ${esc(t.tools)}</p>
          <p style="font-size:12.5px;color:var(--muted)">${esc(t.details)}</p>
        </article>`).join("")}
      </div>

      <div class="section-block">
        <div class="section-title-row"><div><h2>Systèmes tarifaires hospitaliers &amp; Réforme EFAS</h2><p>La maîtrise des flux hôpital ↔ EMS est décisive dans votre discours d'entretien.</p></div></div>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Système</th><th>Périmètre</th><th>Clé de financement</th><th>Impact managérial</th></tr></thead>
          <tbody>
            ${FINANCING.hospitalSystems.map(h => `<tr><td><strong>${esc(h.code)}</strong></td><td>${esc(h.scope)}</td><td>${esc(h.split)}</td><td>${esc(h.note)}</td></tr>`).join("")}
          </tbody>
        </table></div>
        <div class="notice" style="margin-top:14px">${icon("info", 18)}<span><strong>${esc(FINANCING.efas.title)}</strong> (${esc(FINANCING.efas.timeline)}) — ${rich(FINANCING.efas.formula)} ${esc(FINANCING.efas.impact)}</span></div>
      </div>

      <div class="section-block compare-grid">
        <div class="split-compare is-vd">
          <span class="canton-pill is-vd">HANDICAP · LIPPI</span>
          <h3>${esc(FINANCING.lippiHandicap.title)}</h3>
          <p>${rich(FINANCING.lippiHandicap.summary)}</p>
          <ul class="bullet-list">${FINANCING.lippiHandicap.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div class="split-compare is-ge">
          <span class="canton-pill is-ch">ASSURANCES SOCIALES</span>
          <h3>Les 3 Piliers suisses</h3>
          <div style="display:grid;gap:10px;margin-top:8px">
            ${FINANCING.threePillars.map(p => `<div style="padding:10px 12px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--stroke)"><strong style="font-size:13px">${esc(p.pillar)}</strong><div style="font-size:12px;color:var(--muted)">${esc(p.role)}</div><div style="font-size:12.5px;color:var(--text-soft);margin-top:3px">${esc(p.detail)}</div></div>`).join("")}
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="section-title-row"><div><h2>Frontalier : Vaud vs Genève</h2><p>Deux régimes fiscaux très différents et un droit d'option maladie irréversible.</p></div></div>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Critère</th><th>Canton de Vaud (VD)</th><th>Canton de Genève (GE)</th></tr></thead>
          <tbody>
            ${FINANCING.frontalierCompare.map(c => `<tr><td><strong>${esc(c.criterion)}</strong></td><td>${rich(c.vd)}</td><td>${rich(c.ge)}</td></tr>`).join("")}
          </tbody>
        </table></div>
      </div>

      <div class="calc-panel">
        <span class="eyebrow">SIMULATEUR PÉDAGOGIQUE BRUT → NET FRONTALIER</span>
        <h2 style="margin:6px 0 4px">Estimez votre revenu net mensuel (CHF &amp; EUR)</h2>
        <p class="small-note">Calcul estimatif (célibataire sans enfant, 100 %). Ne remplace pas une simulation fiscale officielle (AFC Genève / Impôts France).</p>
        <div class="calc-grid">
          <label class="calc-field">Salaire brut annuel (CHF)<input type="number" class="form-control" id="sim-brut" step="1000" min="40000" max="250000" value="${state.simBrut}"></label>
          <label class="calc-field">Canton d'emploi<select class="form-control" id="sim-canton"><option value="GE"${state.simCanton === "GE" ? " selected" : ""}>Genève (impôt à la source)</option><option value="VD"${state.simCanton === "VD" ? " selected" : ""}>Vaud (accord 1983 · imposé FR)</option></select></label>
          <label class="calc-field">Assurance maladie (3 mois)<select class="form-control" id="sim-ins"><option value="LAMal"${state.simIns === "LAMal" ? " selected" : ""}>LAMal frontalier</option><option value="CMU"${state.simIns === "CMU" ? " selected" : ""}>CMU France (8 % RFR)</option></select></label>
          <label class="calc-field">Taux de change (1 CHF → €)<input type="number" class="form-control" id="sim-fx" step="0.01" min="0.8" max="1.4" value="${state.simFx}"></label>
        </div>
        <div id="sim-results">${simResultHtml()}</div>
      </div>
    </section>`;
  }

  /* ======================== PAGE : LOIS & POLITIQUES ======================== */
  function renderPolitique() {
    return `<section class="page" aria-labelledby="pol-title">
      ${sectionHead("CADRE LÉGAL CH / VD / GE", "Lois, EFAS <span class='text-gradient'>&amp; Santé2030.</span>", "Les 12 textes majeurs qui structurent le quotidien juridique et stratégique d'un cadre dirigeant en Suisse romande.")}
      <div class="result-grid">
        ${HEALTH_POLICY.nationalLaws.map(l => `<article class="content-card">
          <button type="button" class="card-hit" data-action="open-law" data-id="${esc(l.id)}">
            <div class="meta-row">${cantonBadge(l.canton)}<span class="tag gold">${esc(l.year)}</span></div>
            <h3>${esc(l.title)}</h3>
            <p class="card-copy" style="font-weight:600;color:var(--text)">${esc(l.subtitle)}</p>
            <p class="card-copy">${esc(l.summary)}</p>
            <div class="card-foot"><span>Impact manager &amp; sources</span>${icon("arrow-up-right", 13)}</div>
          </button>
        </article>`).join("")}
      </div>
      <div class="section-block">
        <div class="section-title-row"><div><h2>Priorités politiques fédérales &amp; cantonales</h2><p>Ce qui occupera les Conseils de fondation et tutelles sur 2027–2032.</p></div></div>
        <div class="focus-row">
          ${HEALTH_POLICY.strategicPriorities.map(sp => `<article class="focus-card glass-panel">
            <div style="margin-bottom:8px">${cantonBadge(sp.scope)}</div>
            <h3>${esc(sp.title)}</h3>
            <ul class="bullet-list">${sp.points.map(pt => `<li>${esc(pt)}</li>`).join("")}</ul>
          </article>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ======================== PAGE : ACTEURS & EMPLOYEURS ======================== */
  function filterActors() {
    const q = state.actQuery.trim().toLowerCase();
    return ACTORS.filter(a => {
      if (state.actCanton !== "Tout" && !a.canton.includes(state.actCanton) && a.canton !== "VD & GE" && a.canton !== "CH") return false;
      if (state.actType !== "Tout" && a.type !== state.actType) return false;
      if (!q) return true;
      return `${a.name} ${a.full} ${a.type} ${a.role} ${a.position} ${a.value}`.toLowerCase().includes(q);
    });
  }
  function actorCardsHtml() {
    const list = filterActors();
    if (!list.length) return `<div class="empty-state"><strong>Aucun acteur trouvé</strong>Modifiez votre recherche.</div>`;
    const { slice, safePage, totalPages } = paginate(list, state.actPage, 9);
    state.actPage = safePage;
    return slice.map(a => `<article class="content-card actor-card">
      <button type="button" class="card-hit" data-action="open-actor" data-id="${esc(a.id)}">
        <div class="card-top"><div class="card-title-line"><span class="actor-symbol">${icon(a.type.includes("Autorité") ? "shield" : a.type.includes("Contrôle") ? "target" : "network", 16)}</span><div><h3>${esc(a.name)}</h3><p>${esc(a.full)}</p></div></div></div>
        <div class="meta-row">${cantonBadge(a.canton)}<span class="tag ${tagColor(a.type)}">${esc(a.type)}</span></div>
        <p class="card-copy">${esc(a.role)}</p>
        <div class="card-foot"><span>${esc(a.position)}</span>${icon("arrow-up-right", 13)}</div>
      </button>${favButton(a.id)}
    </article>`).join("") + paginationHtml("act", safePage, totalPages, list.length);
  }
  function renderActors() {
    const types = ["Tout", ...new Set(ACTORS.map(a => a.type))];
    return `<section class="page" aria-labelledby="act-title">
      ${sectionHead("ÉCOSYSTÈME & CIBLES", "Acteurs, tutelles <span class='text-gradient'>&amp; employeurs VD/GE.</span>", "Les 26 organisations clés : administrations, contrôles, faîtières patronales, syndicats, fondations cibles et recruteurs santé.")}
      <div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="act-query" type="search" value="${esc(state.actQuery)}" placeholder="FEGEMS, AVOP, SCAV, DGS, Medicalis…"></label>
        <div class="pills">${["Tout", "Vaud", "Genève"].map(c => `<button type="button" class="pill${state.actCanton === c ? " is-selected" : ""}" data-action="set-act-canton" data-val="${c}">${c === "Tout" ? "Tous" : c}</button>`).join("")}</div>
        <select class="form-control" id="act-type" style="max-width:230px">${types.map(t => `<option value="${esc(t)}"${state.actType === t ? " selected" : ""}>${esc(t === "Tout" ? "Tous les types" : t)}</option>`).join("")}</select>
      </div>
      <div class="actor-grid" id="act-results">${actorCardsHtml()}</div>
    </section>`;
  }

  /* ======================== PAGE : RESTAURATION & IDDSI ======================== */
  function foodCalcHtml() {
    const beds = Math.max(10, Number(state.foodBeds) || 80);
    const cost = Math.max(4, Number(state.foodCost) || 11.5);
    const staff = Math.max(0, Number(state.foodStaffMeals) || 0);
    const texPct = Math.min(100, Math.max(0, Number(state.foodTexturePct) || 0));
    const resAnnual = beds * cost * 365;
    const staffAnnual = staff * (cost * 0.45) * 300;
    const total = resAnnual + staffAnnual;
    const etpLow = (beds / 18).toFixed(1);
    const etpHigh = (beds / 12).toFixed(1);
    const texCount = Math.round((beds * texPct) / 100);
    const fmt = n => Math.round(n).toLocaleString("fr-CH");
    return `<div class="calc-result-grid">
      <div class="calc-result-box is-highlight"><span>Budget annuel denrées</span><strong>${fmt(total)} CHF</strong><small>Résidents : ${fmt(resAnnual)} · Repas personnel : ${fmt(staffAnnual)}</small></div>
      <div class="calc-result-box"><span>Repère ETP cuisine</span><strong>${etpLow} – ${etpHigh} ETP</strong><small>Selon internalisation, plonge &amp; self</small></div>
      <div class="calc-result-box"><span>Résidents textures IDDSI</span><strong>~${texCount} / ${beds}</strong><small>Exige charge préparation &amp; double contrôle</small></div>
      <div class="calc-result-box"><span>Coût mensuel denrées</span><strong>${fmt(total / 12)} CHF</strong><small>Seuil alerte gaspillage : suivi FIFO/FEFO</small></div>
    </div>`;
  }
  function renderRestauration() {
    const R = RESTAURATION_DATA;
    const tabs = [
      ["modeles", "Modèles & Gestion"],
      ["haccp", "LDAl, SCAV/OFCO & HACCP"],
      ["temperatures", "Températures OHyg"],
      ["iddsi", "IDDSI 0–7 & Dysphagie"],
      ["crise", "Dénutrition, TIAC & Labels"]
    ];
    let body = "";
    if (state.restTab === "modeles") {
      body = `<div class="compare-grid">
        ${R.models.map(m => `<article class="split-compare is-vd">
          <span class="tag gold">${esc(m.badge)}</span>
          <h3>${esc(m.name)}</h3>
          <p class="small-note" style="margin-bottom:10px"><strong>Coût indicatif :</strong> ${esc(m.costRange)}</p>
          <strong style="font-size:12px;color:var(--mint)">AVANTAGES</strong>
          <ul class="bullet-list">${m.pros.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          <strong style="font-size:12px;color:var(--coral);display:block;margin-top:8px">RISQUES</strong>
          <ul class="bullet-list">${m.cons.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
          <div class="notice" style="margin-top:10px">${icon("shield", 16)}<span><strong>Clause / vigilance DA :</strong> ${esc(m.daClauses)}</span></div>
        </article>`).join("")}
      </div>
      <div class="calc-panel">
        <span class="eyebrow">CALCULATEUR BUDGET RESTAURATION &amp; RATIOS</span>
        <h3 style="margin:6px 0 4px">Simuler le coût annuel denrées &amp; l'équipe cuisine</h3>
        <div class="calc-grid">
          <label class="calc-field">Nombre de lits / résidents<input type="number" class="form-control" id="food-beds" min="10" max="500" value="${state.foodBeds}"></label>
          <label class="calc-field">Coût denrées CHF / résident / jour<input type="number" class="form-control" id="food-cost" step="0.5" min="5" max="25" value="${state.foodCost}"></label>
          <label class="calc-field">Repas personnel / jour<input type="number" class="form-control" id="food-staff" min="0" max="300" value="${state.foodStaffMeals}"></label>
          <label class="calc-field">% textures modifiées (IDDSI 3–6)<input type="number" class="form-control" id="food-tex" min="0" max="100" value="${state.foodTexturePct}"></label>
        </div>
        <div id="food-calc-results">${foodCalcHtml()}</div>
      </div>`;
    } else if (state.restTab === "haccp") {
      body = `<div class="swiss-table-wrap"><table class="swiss-table">
        <thead><tr><th>Texte / Autorité</th><th>Intitulé</th><th>Obligation clé pour la direction</th></tr></thead>
        <tbody>${R.legalFramework.map(l => `<tr><td><strong>${esc(l.code)}</strong></td><td>${esc(l.name)}</td><td>${rich(l.role)}</td></tr>`).join("")}</tbody>
      </table></div>
      <div class="section-block">
        <h3>Les 7 principes HACCP appliqués en EMS / Handicap</h3>
        <div class="step-cards">${R.haccpPrinciples.map(p => `<div class="step-card"><span class="step-num">${p.num}</span><h3 style="font-size:15px;margin:4px 0 6px">${esc(p.title)}</h3><p style="font-size:12.5px;color:var(--text-soft);margin:0">${esc(p.desc)}</p></div>`).join("")}</div>
      </div>
      <div class="glass-panel" style="padding:20px;margin-top:16px">
        <span class="eyebrow">CHECKLIST INSPECTION INOPINÉE SCAV (GE) / OFCO (VD)</span>
        <ul class="bullet-list" style="margin-top:10px">${R.inspectionChecklist.map(c => `<li>${rich(c)}</li>`).join("")}</ul>
      </div>`;
    } else if (state.restTab === "temperatures") {
      body = `<div class="notice">${icon("info", 18)}<span><strong>Zone dangereuse bactérienne : +10 °C à +65 °C.</strong> Un plat servi ou maintenu dans cette zone multiplie rapidement les germes pathogènes.</span></div>
      <div class="temp-grid" style="margin-top:16px">
        ${R.temperatures.map(t => `<div class="temp-zone is-${t.zone}">
          <span class="temp-label">${esc(t.label)}</span>
          <strong>${esc(t.value)}</strong>
          <small>${esc(t.detail)}</small>
        </div>`).join("")}
      </div>`;
    } else if (state.restTab === "iddsi") {
      const sel = R.iddsiLevels.find(l => l.level === state.iddsiLevel) || R.iddsiLevels[4];
      body = `<p class="small-note">Cliquez sur un niveau IDDSI (0 à 7) pour afficher le test fourchette/seringue, l'indication clinique et le piège fatal à éviter en cuisine/étage.</p>
      <div class="iddsi-grid">
        ${R.iddsiLevels.map(l => `<button type="button" class="iddsi-btn${l.level === sel.level ? " is-active" : ""}" data-action="set-iddsi" data-level="${l.level}">
          <span class="iddsi-badge" style="background:${l.color}">${l.level}</span>
          <strong style="font-size:13px">${esc(l.name)}</strong>
          <small style="color:var(--muted);font-size:11.5px">${esc(l.type)}</small>
        </button>`).join("")}
      </div>
      <div class="iddsi-detail-card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span class="iddsi-badge" style="background:${sel.color};width:38px;height:38px;font-size:18px">${sel.level}</span>
          <div><h3 style="margin:0">${esc(sel.name)}</h3><span class="tag sky">${esc(sel.type)}</span></div>
        </div>
        <div class="detail-grid">
          <div class="detail-cell"><h3>Test terrain IDDSI</h3><p>${esc(sel.test)}</p></div>
          <div class="detail-cell"><h3>Indication clinique</h3><p>${rich(sel.indication)}</p></div>
          <div class="detail-cell wide" style="border-left:3px solid var(--coral)"><h3>Erreur critique à éviter</h3><p>${esc(sel.trap)}</p></div>
        </div>
      </div>`;
    } else {
      body = `<div class="focus-row">${R.nutritionSpecials.map(n => `<article class="focus-card glass-panel"><h3>${esc(n.title)}</h3><p>${rich(n.detail)}</p></article>`).join("")}</div>
      <div class="section-block">
        <h3>Labels suisses, Commission menus &amp; Ratios de pilotage</h3>
        <div class="focus-row">${R.labelsAndManagement.map(l => `<article class="focus-card glass-panel"><h3>${esc(l.title)}</h3><p>${rich(l.detail)}</p></article>`).join("")}</div>
      </div>`;
    }
    return `<section class="page" aria-labelledby="rest-title">
      ${sectionHead("HÔTELLERIE & RESTAURATION EN ÉTABLISSEMENT", "Restauration, HACCP <span class='text-gradient'>&amp; IDDSI 0–7.</span>", "Tout ce qu'un Directeur Adjoint doit maîtriser pour superviser la cuisine, sécuriser une inspection SCAV (GE) ou OFCO (VD) et prévenir dénutrition et fausses routes.", `<button type="button" class="button subtle" data-action="open-sources">${icon("book", 15)}LDAl / OHyg / IDDSI</button>`)}
      <div class="ch-tabs" role="tablist">
        ${tabs.map(([id, lbl]) => `<button type="button" class="ch-tab${state.restTab === id ? " is-active" : ""}" data-action="set-rest-tab" data-tab="${id}">${esc(lbl)}</button>`).join("")}
      </div>
      <div id="rest-body">${body}</div>
    </section>`;
  }

  /* ======================== PAGE : POSTES DIRECTION & DA ======================== */
  function filterJobs() {
    const q = state.jobQuery.trim().toLowerCase();
    return JOBS.filter(j => {
      if (state.jobSector !== "Tout" && j.sector !== state.jobSector) return false;
      if (!q) return true;
      return `${j.name} ${j.level} ${j.sector} ${j.placement} ${j.path} ${j.salary}`.toLowerCase().includes(q);
    });
  }
  function jobCardsHtml() {
    const list = filterJobs();
    if (!list.length) return `<div class="empty-state"><strong>Aucun poste trouvé</strong>Essayez un autre secteur.</div>`;
    return list.map(j => `<article class="content-card job-card">
      <button type="button" class="card-hit" data-action="open-job" data-id="${esc(j.id)}">
        <div class="meta-row">${cantonBadge(j.canton)}<span class="tag ${j.level.includes("immédiat") ? "mint" : "gold"}">${esc(j.level)}</span></div>
        <h3>${esc(j.name)}</h3>
        <p class="card-copy" style="color:var(--mint);font-weight:700">${esc(j.salary)}</p>
        <p class="card-copy">${esc(j.placement)}</p>
        <div class="card-foot"><span>Délégations &amp; limites</span>${icon("arrow-up-right", 13)}</div>
      </button>${favButton(j.id)}
    </article>`).join("");
  }
  function renderJobs() {
    const sectors = ["Tout", ...new Set(JOBS.map(j => j.sector))];
    return `<section class="page" aria-labelledby="jobs-title">
      ${sectionHead("CARRIÈRE & POSTES CIBLES", "Postes Direction <span class='text-gradient'>&amp; Directeur Adjoint.</span>", "10 trajectoires concrètes sur Vaud et Genève avec fourchettes salariales CHF, délégations, frontières et question du Diplôme fédéral OSMS.")}
      <div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="job-query" type="search" value="${esc(state.jobQuery)}" placeholder="Adjoint, qualité, Echaud, HUG, CHUV…"></label>
        <select class="form-control" id="job-sector" style="max-width:240px">${sectors.map(s => `<option value="${esc(s)}"${state.jobSector === s ? " selected" : ""}>${esc(s === "Tout" ? "Tous les secteurs" : s)}</option>`).join("")}</select>
      </div>
      <div class="job-grid" id="job-results">${jobCardsHtml()}</div>
    </section>`;
  }

  /* ======================== PAGE : MÉTIERS SUPPORT (19) ======================== */
  function filterSupport() {
    const q = state.supQuery.trim().toLowerCase();
    return SUPPORT_JOBS.filter(s => {
      if (state.supFamily !== "Tout" && s.family !== state.supFamily) return false;
      if (!q) return true;
      return `${s.name} ${s.family} ${s.diploma} ${s.reportingTo} ${s.missions.join(" ")} ${s.kpis.join(" ")}`.toLowerCase().includes(q);
    });
  }
  function supCardsHtml() {
    const list = filterSupport();
    if (!list.length) return `<div class="empty-state"><strong>Aucun métier support trouvé</strong>Essayez un autre mot-clé.</div>`;
    return list.map(s => `<article class="content-card">
      <button type="button" class="card-hit" data-action="open-support" data-id="${esc(s.id)}">
        <div class="meta-row"><span class="tag ${tagColor(s.family)}">${esc(s.family)}</span></div>
        <h3>${esc(s.name)}</h3>
        <p class="card-copy"><strong>Rattachement :</strong> ${esc(s.reportingTo)}</p>
        <p class="card-copy">${esc(s.diploma)}</p>
        <div class="card-foot"><span>Missions, KPIs &amp; pièges</span>${icon("arrow-up-right", 13)}</div>
      </button>${favButton(s.id)}
    </article>`).join("");
  }
  function renderSupportJobs() {
    const families = ["Tout", ...new Set(SUPPORT_JOBS.map(s => s.family))];
    return `<section class="page" aria-labelledby="sup-title">
      ${sectionHead("ARCHITECTURE SUPPORT DU DIRECTEUR & DA", "Les 19 métiers support <span class='text-gradient'>indispensables.</span>", "Du RAF à la lingère RABC, du chef de cuisine au PERCO/MSST : connaissez le diplôme suisse, le rattachement, les KPIs et les pièges de chaque métier.")}
      <div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="sup-query" type="search" value="${esc(state.supQuery)}" placeholder="RAF, REKOLE, GEI, ASDD, PERCO, nLPD…"></label>
        <div class="pills">${families.map(f => `<button type="button" class="pill${state.supFamily === f ? " is-selected" : ""}" data-action="set-sup-family" data-val="${esc(f)}">${esc(f === "Tout" ? "Tous (19)" : f)}</button>`).join("")}</div>
      </div>
      <div class="jobs-layout">
        <div class="job-grid" id="sup-results">${supCardsHtml()}</div>
        <aside class="job-side glass-panel">
          <span class="eyebrow">ORGANIGRAMME TYPE</span>
          <h3 style="margin-top:10px">Chaîne de commandement</h3>
          <div class="org-chain">
            <div class="org-node">Conseil de fondation (stratégie)</div><i class="org-connector"></i>
            <div class="org-node focus">Directeur·trice général·e</div><i class="org-connector"></i>
            <div class="org-node focus">Directeur·trice adjoint·e (Admin &amp; Support)</div><i class="org-connector"></i>
            <div class="org-node">RAF · RRH · Chef Cuisine · Gouvernante · Tech · SI</div><i class="org-connector"></i>
            <div class="org-node">Compta · Salaires · GEI · Buanderie · Maintenance</div>
          </div>
          <p class="small-note" style="margin-top:12px">La fonction <strong>Qualité / CIRS / nLPD / PERCO</strong> agit en lien transversal direct sur toute la maison.</p>
        </aside>
      </div>
      <div class="section-block">
        <div class="section-title-row"><div><h2>Matrice des 8 scénarios transversaux</h2><p>Comment tous les métiers support se coordonnent autour du DA dans les situations critiques.</p></div></div>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Scénario terrain</th><th>Pilote</th><th>Acteurs mobilisés</th><th>Risque majeur à éviter</th></tr></thead>
          <tbody>${SUPPORT_MATRIX.map(r => `<tr><td><strong>${esc(r.scenario)}</strong></td><td>${esc(r.lead)}</td><td>${esc(r.actors)}</td><td>${esc(r.keyRisk)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    </section>`;
  }

  /* ======================== PAGE : RÉUNIONS, FORMEL & INFORMEL ======================== */
  function filterMeetings() {
    const q = state.meetQuery.trim().toLowerCase();
    return MEETINGS.filter(m => {
      if (state.meetKind !== "Tout" && m.kind !== state.meetKind) return false;
      if (state.meetFormality !== "Tout" && m.formality !== state.meetFormality) return false;
      if (!q) return true;
      return `${m.name} ${m.full} ${m.kind} ${m.participants} ${m.purpose} ${m.caution}`.toLowerCase().includes(q);
    });
  }
  function meetCardsHtml() {
    const list = filterMeetings();
    if (!list.length) return `<div class="empty-state"><strong>Aucune réunion trouvée</strong>Essayez un autre filtre.</div>`;
    return list.map(m => `<article class="content-card meeting-card">
      <button type="button" class="card-hit" data-action="open-meeting" data-id="${esc(m.id)}">
        <div class="meta-row">${formalityBadge(m.formality)}<span class="tag ${tagColor(m.kind)}">${esc(m.kind)}</span></div>
        <h3>${esc(m.name)}</h3>
        <p class="card-copy" style="color:var(--muted);font-weight:600">${esc(m.frequency)}</p>
        <p class="card-copy">${esc(m.purpose)}</p>
        <div class="card-foot"><span>ODJ, PV &amp; pièges</span>${icon("arrow-up-right", 13)}</div>
      </button>${favButton(m.id)}
    </article>`).join("");
  }
  function renderMeetings() {
    const kinds = ["Tout", ...new Set(MEETINGS.map(m => m.kind))];
    const subCtxs = ["Tout", ...new Set(FORMEL_INFORMEL.subtextDecoder.map(s => s.context))];
    const tabs = [
      ["instances", `Les ${MEETINGS.length} réunions & instances`],
      ["codes", "Formel vs Informel"],
      ["pieges", "12 pièges manager FR"],
      ["decodeur", "Décodeur de sous-entendus (14)"]
    ];
    let body = "";
    if (state.meetTab === "instances") {
      body = `<div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="meet-query" type="search" value="${esc(state.meetQuery)}" placeholder="CODIR, Conseil, CoPe, Menus, Colloque…"></label>
        <select class="form-control" id="meet-kind" style="max-width:220px">${kinds.map(k => `<option value="${esc(k)}"${state.meetKind === k ? " selected" : ""}>${esc(k === "Tout" ? "Toutes catégories" : k)}</option>`).join("")}</select>
        <select class="form-control" id="meet-formality" style="max-width:170px">${["Tout", "Formel", "Semi-formel", "Informel"].map(f => `<option value="${f}"${state.meetFormality === f ? " selected" : ""}>${f === "Tout" ? "Tous formats" : f}</option>`).join("")}</select>
      </div>
      <div class="meeting-grid" id="meet-results">${meetCardsHtml()}</div>`;
    } else if (state.meetTab === "codes") {
      body = `<div class="compare-grid">
        <div class="split-compare is-formal">
          <span class="formality-pill is-formal">ASPECT FORMEL</span>
          <h3>Les 8 règles d'or du formel suisse</h3>
          <div style="display:grid;gap:10px">${FORMEL_INFORMEL.formalRules.map(r => `<div style="padding:10px 12px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--stroke)"><strong>${esc(r.title)}</strong><p style="margin:3px 0 0;font-size:12.5px;color:var(--text-soft)">${esc(r.detail)}</p></div>`).join("")}</div>
        </div>
        <div class="split-compare is-informal">
          <span class="formality-pill is-informal">ASPECT INFORMEL</span>
          <h3>Les 8 leviers informels décisifs</h3>
          <div style="display:grid;gap:10px">${FORMEL_INFORMEL.informalLevers.map(r => `<div style="padding:10px 12px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--stroke)"><strong>${esc(r.title)}</strong><p style="margin:3px 0 0;font-size:12.5px;color:var(--text-soft)">${esc(r.detail)}</p></div>`).join("")}</div>
        </div>
      </div>`;
    } else if (state.meetTab === "pieges") {
      body = `<div class="swiss-table-wrap"><table class="swiss-table">
        <thead><tr><th>#</th><th>Piège classique du manager français</th><th>Posture attendue en Suisse romande</th></tr></thead>
        <tbody>${FORMEL_INFORMEL.frenchManagerTraps.map((t, i) => `<tr><td><strong>${i + 1}</strong></td><td style="color:var(--coral)"><strong>${esc(t.trap)}</strong></td><td>${esc(t.fix)}</td></tr>`).join("")}</tbody>
      </table></div>`;
    } else {
      const list = state.subtextCtx === "Tout"
        ? FORMEL_INFORMEL.subtextDecoder
        : FORMEL_INFORMEL.subtextDecoder.filter(s => s.context === state.subtextCtx);
      body = `<div class="pills" style="margin-bottom:14px">${subCtxs.map(c => `<button type="button" class="pill${state.subtextCtx === c ? " is-selected" : ""}" data-action="set-subtext-ctx" data-val="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="subtext-grid">
        ${list.map(s => {
          const rev = state.subtextRevealed.has(s.id);
          return `<article class="subtext-card">
            <span class="tag violet" style="align-self:flex-start">${esc(s.context)}</span>
            <p class="subtext-phrase">${esc(s.phrase)}</p>
            <p style="margin:0;font-size:12px;color:var(--muted)">Littéralement : ${esc(s.literal)}</p>
            <button type="button" class="button ${rev ? "subtle" : "primary"}" style="margin-top:auto" data-action="toggle-subtext" data-id="${esc(s.id)}">${rev ? "Masquer la traduction" : "Décoder le sous-entendu"}</button>
            ${rev ? `<div class="subtext-reveal">
              <div><strong>Ce que ça veut vraiment dire :</strong><br>${rich(s.realMeaning)}</div>
              <div class="subtext-good"><strong>✓ Bonne réaction :</strong> ${esc(s.goodReaction)}</div>
              <div class="subtext-bad"><strong>✗ Erreur à éviter :</strong> ${esc(s.badReaction)}</div>
            </div>` : ""}
          </article>`;
        }).join("")}
      </div>`;
    }
    return `<section class="page" aria-labelledby="meet-title">
      ${sectionHead("GOUVERNANCE & CULTURE ROMANDE", "Réunions, formel <span class='text-gradient'>&amp; informel.</span>", "Comprendre où se prennent vraiment les décisions en Suisse : des instances statutaires formelles aux codes subtils des dix heures et du pré-alignement.")}
      <div class="ch-tabs" role="tablist">
        ${tabs.map(([id, lbl]) => `<button type="button" class="ch-tab${state.meetTab === id ? " is-active" : ""}" data-action="set-meet-tab" data-tab="${id}">${esc(lbl)}</button>`).join("")}
      </div>
      <div id="meet-body">${body}</div>
    </section>`;
  }

  /* ======================== PAGE : GLOSSAIRE & PONT FR→CH ======================== */
  function filterGlossary() {
    const q = state.glQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter(g => {
      if (state.glCat !== "Tout" && g.category !== state.glCat) return false;
      if (state.glLetter !== "Tout" && !g.term.toUpperCase().startsWith(state.glLetter)) return false;
      if (!q) return true;
      return `${g.term} ${g.full} ${g.category} ${g.definition} ${g.franceEquiv}`.toLowerCase().includes(q);
    });
  }
  function glossaryCardsHtml() {
    const list = filterGlossary();
    if (!list.length) return `<div class="empty-state"><strong>Aucun terme trouvé</strong>Essayez une autre recherche.</div>`;
    const { slice, safePage, totalPages } = paginate(list, state.glPage, 12);
    state.glPage = safePage;
    return slice.map(g => `<article class="content-card">
      <div class="card-hit" style="cursor:default">
        <div class="meta-row">${cantonBadge(g.canton)}<span class="tag ${tagColor(g.category)}">${esc(g.category)}</span></div>
        <h3 style="margin:6px 0 2px">${esc(g.term)}</h3>
        <p class="card-copy" style="font-weight:650;color:var(--text)">${esc(g.full)}</p>
        <p class="card-copy">${rich(g.definition)}</p>
        <p style="font-size:12px;color:var(--muted);margin-top:8px"><strong>🇫🇷 Équivalent France :</strong> ${esc(g.franceEquiv)}</p>
      </div>${favButton(g.id)}
    </article>`).join("") + paginationHtml("gl", safePage, totalPages, list.length);
  }
  function renderGlossary() {
    const cats = ["Tout", ...new Set(GLOSSARY_TERMS.map(g => g.category))];
    const letters = ["Tout", ...new Set(GLOSSARY_TERMS.map(g => g.term[0].toUpperCase()))].sort((a, b) => a === "Tout" ? -1 : b === "Tout" ? 1 : a.localeCompare(b));
    return `<section class="page" aria-labelledby="gl-title">
      ${sectionHead("TERMINOLOGIE & HELVÉTISMES", `Glossaire FR ↔ CH <span class='text-gradient'>(${GLOSSARY_TERMS.length} termes).</span>`, "Bannissez définitivement EHPAD, ARS, MDPH, astreinte ou orthophoniste au profit du vocabulaire exact de Vaud et Genève.")}
      <div class="ch-tabs">
        <button type="button" class="ch-tab${state.glTab === "glossaire" ? " is-active" : ""}" data-action="set-gl-tab" data-tab="glossaire">Dictionnaire complet (${GLOSSARY_TERMS.length})</button>
        <button type="button" class="ch-tab${state.glTab === "pont" ? " is-active" : ""}" data-action="set-gl-tab" data-tab="pont">Pont express France → Suisse (24)</button>
      </div>
      ${state.glTab === "pont" ? `<div class="swiss-table-wrap"><table class="swiss-table">
        <thead><tr><th>🇫🇷 Terme français</th><th>🇨🇭 Équivalent suisse</th><th>Canton</th><th>Subtilité / piège à éviter</th></tr></thead>
        <tbody>${FR_CH_BRIDGE.map(b => `<tr><td>${esc(b.fr)}</td><td><strong>${esc(b.ch)}</strong></td><td>${cantonBadge(b.canton)}</td><td>${esc(b.trap)}</td></tr>`).join("")}</tbody>
      </table></div>` : `
        <div class="filter-bar">
          <label class="search-box">${icon("search", 16)}<input class="form-control" id="gl-query" type="search" value="${esc(state.glQuery)}" placeholder="PLAISIR, IDDSI, piquet, SCAV, EFAS, nonante…"></label>
          <select class="form-control" id="gl-cat" style="max-width:240px">${cats.map(c => `<option value="${esc(c)}"${state.glCat === c ? " selected" : ""}>${esc(c === "Tout" ? "Toutes les catégories" : c)}</option>`).join("")}</select>
        </div>
        <div class="alpha-strip">${letters.map(l => `<button type="button" class="alpha-btn${state.glLetter === l ? " is-active" : ""}" data-action="set-gl-letter" data-val="${esc(l)}">${esc(l)}</button>`).join("")}</div>
        <div class="result-grid" id="gl-results">${glossaryCardsHtml()}</div>
      `}
    </section>`;
  }

  /* ======================== PAGE : QUALITÉ, CIRS & INSPECTIONS ======================== */
  function cirsDetailHtml() {
    const lv = ADVERSE_EVENTS.levels.find(x => x.level === state.cirsLevel) || ADVERSE_EVENTS.levels[2];
    return `<div class="iddsi-detail-card">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span class="tag ${lv.color}">NIVEAU ${lv.level}</span><h3 style="margin:0">${esc(lv.title)}</h3></div>
      <div class="detail-grid">
        <div class="detail-cell"><h3>Exemples concrets</h3><p>${esc(lv.examples)}</p></div>
        <div class="detail-cell"><h3>Délai de signalement interne</h3><p>${esc(lv.deadline)}</p></div>
        <div class="detail-cell"><h3>Actions immédiates &amp; suivi</h3><ul class="bullet-list">${lv.actions.map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>Déclarations externes obligatoires</h3><p>${rich(lv.external)}</p></div>
      </div>
    </div>`;
  }
  function renderQualite() {
    const tabs = [
      ["referentiels", "Référentiels & Qualité"],
      ["cirs", "Simulateur CIRS & REX"],
      ["inspections", "Inspections DGS & Classeur"],
      ["documents", "Documents (20)"],
      ["logiciels", "Logiciels suisses (16)"]
    ];
    let body = "";
    if (state.qualTab === "referentiels") {
      body = `<div class="result-grid">${QUALITY_TOOLS.map(q => `<article class="content-card">
        <button type="button" class="card-hit" data-action="open-qual" data-id="${esc(q.id)}">
          <div class="meta-row">${cantonBadge(q.canton)}<span class="tag sky">${esc(q.scope)}</span></div>
          <h3>${esc(q.name)}</h3>
          <p class="card-copy">${rich(q.role)}</p>
          <div class="card-foot"><span>Audit &amp; rôle du DA</span>${icon("arrow-up-right", 13)}</div>
        </button>
      </article>`).join("")}</div>`;
    } else if (state.qualTab === "cirs") {
      body = `<div class="cirs-levels">
        ${ADVERSE_EVENTS.levels.map(l => `<button type="button" class="cirs-btn${l.level === state.cirsLevel ? " is-active" : ""}" data-action="set-cirs" data-level="${l.level}">
          <strong>Niveau ${l.level}</strong><span>${esc(l.title)}</span>
        </button>`).join("")}
      </div>
      <div id="cirs-detail">${cirsDetailHtml()}</div>
      <div class="section-block">
        <h3>Matrice des déclarations externes obligatoires (Suisse VD &amp; GE)</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Autorité</th><th>Déclencheur obligatoire</th><th>Délai</th></tr></thead>
          <tbody>${ADVERSE_EVENTS.externalMatrix.map(m => `<tr><td><strong>${esc(m.authority)}</strong></td><td>${esc(m.trigger)}</td><td><span class="tag coral">${esc(m.timing)}</span></td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="section-block">
        <h3>Méthode REX / CREX en 6 étapes (Culture juste &amp; ALARM)</h3>
        <div class="step-cards">${REX_GUIDE.map(s => `<div class="step-card"><span class="step-num">${s.step}</span><h3 style="font-size:15px;margin:4px 0 6px">${esc(s.title)}</h3><p style="font-size:12.5px;color:var(--text-soft);margin:0">${rich(s.detail)}</p></div>`).join("")}</div>
      </div>`;
    } else if (state.qualTab === "inspections") {
      body = `<div class="focus-row">${INSPECTION_GUIDE.types.map(t => `<article class="focus-card glass-panel"><h3>${esc(t.name)}</h3><p>${esc(t.detail)}</p></article>`).join("")}</div>
      <div class="glass-panel" style="padding:22px;margin-top:18px">
        <span class="eyebrow">CHECKLIST INTERACTIVE · CLASSEUR PERMANENT D'INSPECTION</span>
        <h3 style="margin:6px 0 12px">Les 10 pièces à présenter en moins de 5 minutes</h3>
        <div class="doc-checklist">
          ${INSPECTION_GUIDE.binder10.map((item, i) => {
            const k = `binder-${i}`;
            const ck = Boolean(state.docChecks[k]);
            return `<label class="roadmap-task${ck ? " is-done" : ""}"><input type="checkbox" data-doc-check="${k}" ${ck ? "checked" : ""}><span>${esc(item)}</span></label>`;
          }).join("")}
        </div>
      </div>`;
    } else if (state.qualTab === "documents") {
      const cats = ["Tout", ...new Set(DOCUMENTS.map(d => d.category))];
      const q = state.docQuery.trim().toLowerCase();
      const list = DOCUMENTS.filter(d => (state.docCat === "Tout" || d.category === state.docCat) && (!q || `${d.name} ${d.category} ${d.purpose} ${d.when}`.toLowerCase().includes(q)));
      body = `<div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="doc-query" type="search" value="${esc(state.docQuery)}" placeholder="Mandat, PLAISIR, HACCP, nLPD…"></label>
        <select class="form-control" id="doc-cat" style="max-width:230px">${cats.map(c => `<option value="${esc(c)}"${state.docCat === c ? " selected" : ""}>${esc(c === "Tout" ? "Toutes catégories" : c)}</option>`).join("")}</select>
      </div>
      <div class="result-grid">${list.map(d => `<article class="content-card">
        <div class="card-hit" style="cursor:default">
          <div class="meta-row"><span class="tag ${tagColor(d.category)}">${esc(d.category)}</span><span class="tag gold">${esc(d.status)}</span></div>
          <h3>${esc(d.name)}</h3>
          <p class="card-copy">${esc(d.purpose)}</p>
          <p style="font-size:12px;color:var(--muted);margin-top:8px"><strong>Rythme :</strong> ${esc(d.when)}</p>
        </div>
      </article>`).join("")}</div>`;
    } else {
      const q = state.swQuery.trim().toLowerCase();
      const list = SOFTWARES.filter(s => !q || `${s.name} ${s.group} ${s.desc}`.toLowerCase().includes(q));
      body = `<div class="filter-bar">
        <label class="search-box">${icon("search", 16)}<input class="form-control" id="sw-query" type="search" value="${esc(state.swQuery)}" placeholder="Sadies, Abacus, PolyPoint, CARA, Epack…"></label>
      </div>
      <div class="result-grid">${list.map(s => `<article class="content-card">
        <div class="card-hit" style="cursor:default">
          <div class="meta-row"><span class="tag ${tagColor(s.group)}">${esc(s.group)}</span></div>
          <h3>${esc(s.name)}</h3>
          <p class="card-copy">${esc(s.desc)}</p>
        </div>
      </article>`).join("")}</div>`;
    }
    return `<section class="page" aria-labelledby="qual-title">
      ${sectionHead("QUALITÉ, SÉCURITÉ & OUTILS", "Qualité, CIRS <span class='text-gradient'>&amp; Inspections DGS.</span>", "Référentiels romands (FEGEMS-SQS, Qualivista, OFAS-AI 2000, ANQ), simulateur d'événements indésirables, classeur d'inspection, 20 documents et 16 logiciels.")}
      <div class="ch-tabs">${tabs.map(([id, lbl]) => `<button type="button" class="ch-tab${state.qualTab === id ? " is-active" : ""}" data-action="set-qual-tab" data-tab="${id}">${esc(lbl)}</button>`).join("")}</div>
      <div id="qual-body">${body}</div>
    </section>`;
  }

  /* ======================== PAGE : RH, CO, CCT & ENTRETIEN ======================== */
  function etpCalcHtml() {
    const hWeek = state.etpCanton === "GE" ? 40 : 41.5;
    const beds = Math.max(10, Number(state.etpBeds) || 80);
    const ratio = Math.max(0.2, Number(state.etpRatio) || 0.9);
    const pct = Math.min(100, Math.max(10, Number(state.etpPct) || 80));
    const totalEtp = beds * ratio;
    const annualHours1 = hWeek * 52;
    const netWorkHours1 = hWeek * 46; // approx hors vacances/fériés/maladie moyenne
    const myHoursWeek = (hWeek * pct) / 100;
    return `<div class="calc-result-grid">
      <div class="calc-result-box is-highlight"><span>Dotation théorique (${beds} lits)</span><strong>${totalEtp.toFixed(1)} ETP</strong><small>Base ratio ${ratio} ETP / lit</small></div>
      <div class="calc-result-box"><span>Horaire contractuel (${state.etpCanton})</span><strong>${myHoursWeek.toFixed(1)} h / sem.</strong><small>À ${pct} % (base 100 % = ${hWeek} h)</small></div>
      <div class="calc-result-box"><span>Heures brutes / 1 ETP / an</span><strong>${Math.round(annualHours1)} h</strong><small>Productives estimées (~46 sem.) : ~${Math.round(netWorkHours1)} h</small></div>
    </div>`;
  }
  function renderRh() {
    const tabs = [
      ["co", "CO, LTr & CCT VD/GE"],
      ["certif", "Certificat codé & Calcul ETP"],
      ["faq", "FAQ RH Suisse (14)"],
      ["entretien", "Entretien (20 Q) & Plan 30/60/90"]
    ];
    let body = "";
    if (state.rhTab === "co") {
      body = `<div class="focus-row">${RH_DATA.coRules.map(r => `<article class="focus-card glass-panel"><h3>${esc(r.topic)}</h3><p>${rich(r.rule)}</p></article>`).join("")}</div>
      <div class="section-block">
        <h3>Comparatif des CCT &amp; statuts Vaud / Genève</h3>
        <div class="swiss-table-wrap"><table class="swiss-table">
          <thead><tr><th>Convention / Statut</th><th>Périmètre</th><th>Horaire 100 %</th><th>Points clés</th></tr></thead>
          <tbody>${RH_DATA.cctList.map(c => `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.scope)}</td><td><strong>${esc(c.hours)}</strong></td><td>${esc(c.highlights)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>`;
    } else if (state.rhTab === "certif") {
      body = `<div class="section-title-row"><div><h2>Décodeur du Certificat de travail suisse (art. 330a CO)</h2><p>Chaque adjectif compte ! Apprenez à lire et rédiger un certificat sans impair.</p></div></div>
      <div class="swiss-table-wrap"><table class="swiss-table">
        <thead><tr><th>Formulation écrite</th><th>Appréciation réelle</th><th>Sens compris par un recruteur suisse</th></tr></thead>
        <tbody>${RH_DATA.workCertificateCodes.map(c => `<tr><td><strong>${esc(c.wording)}</strong></td><td><span class="tag ${/Excellent/.test(c.rating) ? "mint" : /Bon/.test(c.rating) ? "sky" : /négatif/i.test(c.rating) ? "coral" : "gold"}">${esc(c.rating)}</span></td><td>${rich(c.meaning)}</td></tr>`).join("")}</tbody>
      </table></div>
      <div class="calc-panel">
        <span class="eyebrow">CALCULATEUR ETP &amp; TEMPS DE TRAVAIL SUISSE</span>
        <h3 style="margin:6px 0 4px">Comparer base 40 h (GE) vs 41 h 30 (VD)</h3>
        <div class="calc-grid">
          <label class="calc-field">Canton<select class="form-control" id="etp-canton"><option value="GE"${state.etpCanton === "GE" ? " selected" : ""}>Genève (40 h / sem.)</option><option value="VD"${state.etpCanton === "VD" ? " selected" : ""}>Vaud (41,5 h / sem.)</option></select></label>
          <label class="calc-field">Nombre de lits<input type="number" class="form-control" id="etp-beds" min="10" max="500" value="${state.etpBeds}"></label>
          <label class="calc-field">Ratio ETP global / lit<input type="number" class="form-control" id="etp-ratio" step="0.05" min="0.2" max="2.5" value="${state.etpRatio}"></label>
          <label class="calc-field">Mon taux d'activité (%)<input type="number" class="form-control" id="etp-pct" step="10" min="10" max="100" value="${state.etpPct}"></label>
        </div>
        <div id="etp-calc-results">${etpCalcHtml()}</div>
      </div>`;
    } else if (state.rhTab === "faq") {
      body = `<div class="accordion-list">${RH_DATA.faq.map((f, i) => `<article class="accordion-item">
        <button type="button" class="accordion-trigger" data-action="toggle-acc" aria-expanded="false" aria-controls="rh-faq-${i}"><span class="question-index">${String(i + 1).padStart(2, "0")}</span><strong>${esc(f.q)}</strong>${icon("chevron-down", 16)}</button>
        <div class="accordion-panel" id="rh-faq-${i}" hidden>${rich(f.a)}</div>
      </article>`).join("")}</div>`;
    } else {
      body = `<div class="section-title-row"><div><h2>Les 20 questions types d'entretien (DA / Qualité / Support)</h2><p>Cliquez sur chaque question pour révéler la stratégie de réponse attendue par un jury suisse.</p></div></div>
      <div class="accordion-list">${RH_DATA.interviewQuestions.map((q, i) => `<article class="accordion-item">
        <button type="button" class="accordion-trigger" data-action="toggle-acc" aria-expanded="false" aria-controls="int-q-${i}"><span class="question-index">${String(i + 1).padStart(2, "0")}</span><strong>${esc(q.q)}</strong>${icon("chevron-down", 16)}</button>
        <div class="accordion-panel" id="int-q-${i}" hidden>${rich(q.strat)}</div>
      </article>`).join("")}</div>
      <div class="section-block">
        <h2>Plan d'intégration 30 / 60 / 90 jours du Directeur Adjoint</h2>
        <div class="focus-row">${RH_DATA.plan306090.map((p, i) => `<article class="focus-card glass-panel"><span class="eyebrow">PHASE 0${i + 1}</span><h3>${esc(p.phase)}</h3><ul class="bullet-list">${p.points.map(pt => `<li>${esc(pt)}</li>`).join("")}</ul></article>`).join("")}</div>
      </div>`;
    }
    return `<section class="page" aria-labelledby="rh-title">
      ${sectionHead("DROIT DU TRAVAIL, CCT & RECRUTEMENT", "RH, CO, CCT <span class='text-gradient'>&amp; Entretien suisse.</span>", "Maîtrisez le Code des obligations (art. 319–362), la LTr, le piquet, les CCT VD/GE, les certificats codés et préparez vos 20 questions d'entretien.")}
      <div class="ch-tabs">${tabs.map(([id, lbl]) => `<button type="button" class="ch-tab${state.rhTab === id ? " is-active" : ""}" data-action="set-rh-tab" data-tab="${id}">${esc(lbl)}</button>`).join("")}</div>
      <div id="rh-body">${body}</div>
    </section>`;
  }

  /* ======================== PAGE : FAVORIS ======================== */
  function renderFavoris() {
    const items = [];
    state.favorites.forEach(id => {
      const e = ESTABLISHMENTS.find(x => x.id === id); if (e) { items.push({ id, title: e.name, type: "Établissement", sub: e.canton, action: "open-est" }); return; }
      const d = DIRECTORY_ESTABLISHMENTS.find(x => x.id === id); if (d) { items.push({ id, title: d.name, type: "Annuaire VD/GE", sub: `${d.canton} · ${d.city}`, action: "open-dir" }); return; }
      const a = ACTORS.find(x => x.id === id); if (a) { items.push({ id, title: a.name, type: "Acteur", sub: a.canton, action: "open-actor" }); return; }
      const j = JOBS.find(x => x.id === id); if (j) { items.push({ id, title: j.name, type: "Poste cadre", sub: j.canton, action: "open-job" }); return; }
      const s = SUPPORT_JOBS.find(x => x.id === id); if (s) { items.push({ id, title: s.name, type: "Métier support", sub: s.family, action: "open-support" }); return; }
      const m = MEETINGS.find(x => x.id === id); if (m) { items.push({ id, title: m.name, type: "Réunion", sub: m.formality, action: "open-meeting" }); return; }
      const g = GLOSSARY_TERMS.find(x => x.id === id); if (g) { items.push({ id, title: `${g.term} — ${g.full}`, type: "Glossaire", sub: g.category, action: "open-glossary-nav" }); }
    });
    return `<section class="page" aria-labelledby="fav-title">
      ${sectionHead("MÉMOIRE LOCALE HORS-LIGNE", "Mes fiches <span class='text-gradient'>favorites.</span>", "Retrouvez en un clic toutes les fiches marquées d'une étoile pendant vos 9 mois de préparation.", items.length ? `<button type="button" class="button subtle" data-action="clear-favorites">${icon("reset", 15)}Tout vider</button>` : "")}
      ${items.length ? `<div class="result-grid">${items.map(it => `<article class="content-card">
        <button type="button" class="card-hit" data-action="${it.action}" data-id="${esc(it.id)}">
          <div class="meta-row"><span class="tag mint">${esc(it.type)}</span><span class="tag sky">${esc(it.sub)}</span></div>
          <h3>${esc(it.title)}</h3>
          <div class="card-foot"><span>Ouvrir la fiche</span>${icon("arrow-up-right", 13)}</div>
        </button>${favButton(it.id)}
      </article>`).join("")}</div>` : `<div class="empty-state"><strong>Aucun favori enregistré</strong>Cliquez sur l'étoile d'un établissement, métier, acteur, réunion ou terme pour l'épingler ici.</div>`}
    </section>`;
  }

  /* ======================== PAGE : CARTE 3D INTERACTIVE ======================== */
  let mapRaf = 0;
  function renderMap() {
    const groups = ["Tout", ...new Set(MAP_NODES.map(n => n.type))];
    return `<section class="page map-page" aria-labelledby="map-title">
      ${sectionHead("VUE SYSTÉMIQUE 3D · VAUD & GENÈVE", "Qui décide quoi ? <span class='text-gradient'>Qui agit avec qui ?</span>", "Faites glisser le fond pour faire tourner la scène 3D, utilisez les boutons de zoom et cliquez une bulle pour lire le rôle exact dans le système suisse.", `<button type="button" class="button subtle" data-action="map-reset">${icon("reset", 15)}Réinitialiser</button>`)}
      <div class="map-frame glass-panel" id="map-frame">
        <div class="map-toolbar">${groups.map(g => `<button type="button" class="pill${state.mapFilter === g ? " is-selected" : ""}" data-action="map-filter" data-val="${esc(g)}">${esc(g)}</button>`).join("")}</div>
        <div class="map-viewport" id="map-viewport">
          <div class="map-world" id="map-world">
            <canvas class="map-canvas" id="map-canvas" aria-hidden="true"></canvas>
            <div class="map-nodes" id="map-nodes">
              ${MAP_NODES.map(n => `<button type="button" class="map-node type-${esc(n.type.replace(/\s/g, ""))}" data-map-node="${esc(n.id)}" aria-pressed="${n.id === state.mapSelected}"><span class="node-label">${n.label.split("\n").map(l => `<span>${esc(l)}</span>`).join("")}</span></button>`).join("")}
            </div>
          </div>
          <div class="map-fab">
            <button type="button" class="map-fab-btn" data-action="map-zoom-in" aria-label="Zoom avant">+</button>
            <button type="button" class="map-fab-btn" data-action="map-zoom-out" aria-label="Zoom arrière">−</button>
          </div>
          <aside class="map-details glass-panel" id="map-details"></aside>
        </div>
      </div>
    </section>`;
  }
  function updateMapDetails() {
    const el = $("#map-details");
    if (!el) return;
    const d = MAP_DESCRIPTIONS[state.mapSelected] || MAP_DESCRIPTIONS.direction;
    el.innerHTML = `<span class="eyebrow">${esc(d.type)}</span><h3 style="margin:6px 0">${esc(d.title)}</h3><p style="font-size:12.5px;color:var(--text-soft)">${esc(d.copy)}</p><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px">${(d.related || []).map(r => `<span class="tag sky" style="font-size:10.5px">${esc(r)}</span>`).join("")}</div>`;
  }
  function initMap3D() {
    cancelAnimationFrame(mapRaf);
    const vp = $("#map-viewport");
    const canvas = $("#map-canvas");
    if (!vp || !canvas) return;
    const ctx = canvas.getContext("2d");
    const els = Object.fromEntries($$("[data-map-node]", vp).map(b => [b.dataset.mapNode, b]));
    let drag = null;
    updateMapDetails();

    const rotPt = p => {
      const rx = (state.mapRot.x * Math.PI) / 180, ry = (state.mapRot.y * Math.PI) / 180;
      const y1 = p.y * Math.cos(rx) - p.z * Math.sin(rx);
      const z1 = p.y * Math.sin(rx) + p.z * Math.cos(rx);
      const x2 = p.x * Math.cos(ry) + z1 * Math.sin(ry);
      const z2 = -p.x * Math.sin(ry) + z1 * Math.cos(ry);
      return { x: x2, y: y1, z: z2 };
    };

    const draw = (t) => {
      if (!document.body.contains(vp)) return;
      const w = vp.clientWidth || 800, h = vp.clientHeight || 520;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.clearRect(0, 0, w, h);

      const proj = {};
      MAP_NODES.forEach((n, idx) => {
        const base = state.mapPositions[n.id];
        const bob = Math.sin(t * 0.0009 + idx * 1.1) * 4;
        const r = rotPt({ x: base.x, y: base.y + bob, z: base.z });
        const sc = (state.mapPersp / Math.max(260, state.mapPersp - r.z)) * state.mapZoom;
        proj[n.id] = { x: w / 2 + r.x * sc, y: h / 2 - r.y * sc, s: sc, z: r.z };
      });

      const isLight = document.documentElement.dataset.theme === "light";
      MAP_EDGES.forEach(([a, b]) => {
        const pa = proj[a], pb = proj[b];
        if (!pa || !pb) return;
        const hi = a === state.mapSelected || b === state.mapSelected;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = hi ? "rgba(45, 212, 191, 0.78)" : (isLight ? "rgba(15, 23, 42, 0.16)" : "rgba(148, 163, 184, 0.24)");
        ctx.lineWidth = hi ? 2.2 : 1;
        ctx.stroke();
      });

      MAP_NODES.forEach(n => {
        const el = els[n.id];
        const p = proj[n.id];
        if (!el || !p) return;
        const dim = state.mapFilter !== "Tout" && n.type !== state.mapFilter;
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${Math.min(1.25, Math.max(0.62, p.s * 0.85))})`;
        el.style.zIndex = String(Math.round(p.z + 500));
        el.style.opacity = dim ? "0.24" : "1";
        el.setAttribute("aria-pressed", String(n.id === state.mapSelected));
      });
      mapRaf = requestAnimationFrame(draw);
    };
    mapRaf = requestAnimationFrame(draw);

    vp.addEventListener("pointerdown", e => {
      if (e.target.closest("[data-map-node], .map-fab, .map-details")) return;
      drag = { x: e.clientX, y: e.clientY, rx: state.mapRot.x, ry: state.mapRot.y };
      vp.setPointerCapture?.(e.pointerId);
    });
    vp.addEventListener("pointermove", e => {
      if (!drag) return;
      state.mapRot.y = drag.ry + (e.clientX - drag.x) * 0.35;
      state.mapRot.x = Math.max(-70, Math.min(70, drag.rx + (e.clientY - drag.y) * 0.35));
    });
    vp.addEventListener("pointerup", () => { drag = null; });
  }

  /* ======================== MODALES DIALOG ======================== */
  function openDialog(kicker, html) {
    dialogKicker.textContent = kicker;
    const listenBtn = kicker.includes("RECHERCHE") ? "" : `<div style="display:flex;justify-content:flex-end;margin-bottom:8px"><button type="button" class="button subtle" style="padding:6px 12px;font-size:12px" data-action="listen-dialog">${icon("headphones", 14)}Écouter cette fiche</button></div>`;
    dialogContent.innerHTML = listenBtn + html;
    if (!dialog.open) dialog.showModal();
  }
  function closeDialog() {
    if (dialog.open) dialog.close();
  }
  function openEstablishment(id) {
    const e = ESTABLISHMENTS.find(x => x.id === id); if (!e) return;
    openDialog(`ÉTABLISSEMENT · ${e.canton}`, `
      <h2 id="dialog-title">${esc(e.name)}</h2>
      <p class="dialog-sub">${esc(e.short)} · ${esc(e.type)}</p>
      <div class="detail-grid">
        <div class="detail-cell wide"><h3>Définition</h3><p>${esc(e.definition)}</p></div>
        <div class="detail-cell"><h3>Publics accueillis</h3><p>${esc(e.audience)}</p></div>
        <div class="detail-cell"><h3>Financement suisse</h3><p>${esc(e.funding)}</p></div>
        <div class="detail-cell"><h3>Dispositifs &amp; unités</h3><ul class="bullet-list">${e.devices.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>Métiers clés</h3><ul class="bullet-list">${e.professions.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>Partenaires</h3><ul class="bullet-list">${e.partners.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>Angle Directeur / DA</h3><p>${esc(e.manager)}</p></div>
      </div>${sourceLinks(e.sources)}`);
  }
  function openDir(id) {
    const d = DIRECTORY_ESTABLISHMENTS.find(x => x.id === id); if (!d) return;
    openDialog(`ANNUAIRE · ${d.canton.toUpperCase()} · ${d.city.toUpperCase()}`, `
      <h2 id="dialog-title">${esc(d.name)}</h2>
      <p class="dialog-sub">${esc(d.domain)} · ${esc(d.status)} · ${esc(d.size)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
        ${cantonBadge(d.canton)}${fitBadge(d.fit)}
        ${dirStatusSelect(d.id)}
        <a class="button primary" style="padding:7px 14px;font-size:12.5px" href="${esc(d.website)}" target="_blank" rel="noopener noreferrer">${icon("external", 14)}Site officiel / Emploi</a>
      </div>
      <div class="detail-grid">
        <div class="detail-cell wide"><h3>Présentation</h3><p>${esc(d.summary)}</p></div>
        <div class="detail-cell"><h3>CCT / Statut salarial</h3><p>${esc(d.cct)}</p></div>
        <div class="detail-cell"><h3>Postes pertinents à viser</h3><ul class="bullet-list">${d.targetRoles.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>
        <div class="detail-cell wide" style="border-left:3px solid var(--mint)"><h3>Conseil d'approche</h3><p>${esc(d.careerTip)}</p></div>
      </div>`);
  }
  function openActor(id) {
    const a = ACTORS.find(x => x.id === id); if (!a) return;
    openDialog(`ACTEUR · ${a.canton}`, `
      <h2 id="dialog-title">${esc(a.name)}</h2>
      <p class="dialog-sub">${esc(a.full)} · ${esc(a.type)}</p>
      <div class="detail-grid">
        <div class="detail-cell wide"><h3>Rôle &amp; mandat</h3><p>${rich(a.role)}</p></div>
        <div class="detail-cell"><h3>Positionnement</h3><p>${esc(a.position)}</p></div>
        <div class="detail-cell"><h3>Comment interagir</h3><p>${esc(a.interaction)}</p></div>
        <div class="detail-cell wide"><h3>Valeur pour votre projet</h3><p>${esc(a.value)}</p></div>
      </div>${sourceLinks(a.sources)}`);
  }
  function openJob(id) {
    const j = JOBS.find(x => x.id === id); if (!j) return;
    openDialog(`POSTE CIBLE · ${j.canton}`, `
      <h2 id="dialog-title">${esc(j.name)}</h2>
      <p class="dialog-sub">${esc(j.level)} · <strong>${esc(j.salary)}</strong></p>
      <div class="detail-grid">
        <div class="detail-cell"><h3>Positionnement</h3><p>${esc(j.placement)}</p></div>
        <div class="detail-cell"><h3>Diplôme attendu</h3><p>${rich(j.diploma)}</p></div>
        <div class="detail-cell wide"><h3>Délégations typiques</h3><ul class="bullet-list">${j.delegations.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>Accès avec votre profil</h3><p>${rich(j.path)}</p></div>
        <div class="detail-cell"><h3>Limites du poste</h3><p>${esc(j.boundary)}</p></div>
      </div>${sourceLinks(j.sources)}`);
  }
  function openSupport(id) {
    const s = SUPPORT_JOBS.find(x => x.id === id); if (!s) return;
    openDialog(`MÉTIER SUPPORT · ${s.family}`, `
      <h2 id="dialog-title">${esc(s.name)}</h2>
      <p class="dialog-sub">Rattachement : ${esc(s.reportingTo)} · Diplôme : ${esc(s.diploma)}</p>
      <div class="detail-grid">
        <div class="detail-cell wide"><h3>Missions principales</h3><ul class="bullet-list">${s.missions.map(m => `<li>${rich(m)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>KPIs à suivre par le DA</h3><ul class="bullet-list">${s.kpis.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>
        <div class="detail-cell"><h3>Piège managérial</h3><p>${rich(s.traps)}</p></div>
        <div class="detail-cell wide"><h3>Interfaces clés</h3><p>${esc(s.interactions)}</p></div>
      </div>`);
  }
  function openMeeting(id) {
    const m = MEETINGS.find(x => x.id === id); if (!m) return;
    openDialog(`${m.formality.toUpperCase()} · ${m.kind}`, `
      <h2 id="dialog-title">${esc(m.name)}</h2>
      <p class="dialog-sub">${esc(m.full)} · ${esc(m.frequency)}</p>
      <div class="detail-grid">
        <div class="detail-cell"><h3>Objectif</h3><p>${esc(m.purpose)}</p></div>
        <div class="detail-cell"><h3>Participants</h3><p>${esc(m.participants)}</p></div>
        <div class="detail-cell"><h3>Pouvoir de décision</h3><p>${esc(m.decision)}</p></div>
        <div class="detail-cell"><h3>Préparation</h3><p>${rich(m.preparation)}</p></div>
        <div class="detail-cell"><h3>Règle de PV</h3><p>${rich(m.pvRule)}</p></div>
        <div class="detail-cell"><h3>Subtilité suisse</h3><p>${rich(m.cantonNote)}</p></div>
        <div class="detail-cell wide" style="border-left:3px solid var(--coral)"><h3>Point de vigilance</h3><p>${esc(m.caution)}</p></div>
      </div>`);
  }
  function openLaw(id) {
    const l = HEALTH_POLICY.nationalLaws.find(x => x.id === id); if (!l) return;
    openDialog(`LÉGISLATION · ${l.canton}`, `
      <h2 id="dialog-title">${esc(l.title)} (${esc(l.year)})</h2>
      <p class="dialog-sub">${esc(l.subtitle)}</p>
      <div class="detail-grid">
        <div class="detail-cell wide"><h3>Contenu essentiel</h3><p>${rich(l.summary)}</p></div>
        <div class="detail-cell wide"><h3>Impact concret pour un Directeur / DA</h3><p>${esc(l.managerImpact)}</p></div>
      </div>${sourceLinks(l.sources)}`);
  }
  function openQual(id) {
    const q = QUALITY_TOOLS.find(x => x.id === id); if (!q) return;
    openDialog(`QUALITÉ · ${q.canton}`, `
      <h2 id="dialog-title">${esc(q.name)}</h2>
      <p class="dialog-sub">${esc(q.scope)}</p>
      <div class="detail-grid">
        <div class="detail-cell wide"><h3>Rôle</h3><p>${rich(q.role)}</p></div>
        <div class="detail-cell"><h3>Comment c'est audité</h3><p>${rich(q.howTo)}</p></div>
        <div class="detail-cell"><h3>Focus Directeur Adjoint</h3><p>${esc(q.daFocus)}</p></div>
      </div>${sourceLinks(q.sources)}`);
  }
  function openSourcesModal() {
    openDialog("RÉFÉRENCES OFFICIELLES", `
      <h2 id="dialog-title">Sources officielles CH, VD &amp; GE</h2>
      <p class="dialog-sub">${Object.keys(SOURCES).length} liens institutionnels vérifiés pour approfondir chaque domaine.</p>
      ${sourceLinks(Object.keys(SOURCES))}`);
  }

  /* ======================== RECHERCHE GLOBALE CTRL+K ======================== */
  function openGlobalSearch() {
    openDialog("RECHERCHE GLOBALE · CTRL+K", `
      <h2 id="dialog-title">Chercher dans toute l'application</h2>
      <label class="search-box" style="margin-top:10px;width:100%">
        ${icon("search", 16)}
        <input class="form-control" id="global-search-input" type="search" placeholder="Ex : IDDSI, Echaud, piquet, SCAV, EFAS, CoPe, Abacus, PLAISIR…" autocomplete="off">
      </label>
      <div class="global-search-results" id="global-search-results">
        <p class="small-note">Tapez au moins 2 caractères pour explorer établissements, acteurs, métiers support, réunions, restauration, lois, documents, logiciels et 160 termes du glossaire.</p>
      </div>`);
    setTimeout(() => $("#global-search-input")?.focus(), 40);
  }
  function runGlobalSearch(rawQ) {
    const q = rawQ.trim().toLowerCase();
    const box = $("#global-search-results");
    if (!box) return;
    if (q.length < 2) {
      box.innerHTML = `<p class="small-note">Tapez au moins 2 caractères…</p>`;
      return;
    }
    const hits = [];
    const push = (cat, title, sub, nav, action, id) => {
      if (hits.length < 28) hits.push({ cat, title, sub, nav, action, id });
    };
    ESTABLISHMENTS.forEach(e => { if (`${e.name} ${e.short} ${e.definition} ${e.funding}`.toLowerCase().includes(q)) push("Établissement", e.name, `${e.canton} · ${e.family}`, "etablissements", "open-est", e.id); });
    DIRECTORY_ESTABLISHMENTS.forEach(d => { if (`${d.name} ${d.city} ${d.domain} ${d.cct} ${d.summary}`.toLowerCase().includes(q)) push("Annuaire", d.name, `${d.canton} · ${d.city} · ${d.domain}`, "annuaire", "open-dir", d.id); });
    (COURS_2541?.mch2Finance?.bridge || []).forEach(b => { if (`${b.fr} ${b.ch} ${b.detail}`.toLowerCase().includes(q)) push("Cours 2541 · MCH2", `${b.ch}`, b.fr, "cours-finance", null, "mch2"); });
    (COURS_2541?.ocejAndSi?.core4 || []).forEach(s => { if (`${s.code} ${s.name} ${s.mission}`.toLowerCase().includes(q)) push("OCEJ · Poste 2541", `${s.code} — ${s.name}`, s.mission.slice(0, 70), "cours-finance", null, "ocej"); });
    (COURS_2541?.day1Kit?.sapPlaybook?.concepts || []).forEach(c => { if (`${c.code} ${c.name} ${c.role}`.toLowerCase().includes(q)) push("Kit Day 1 · SAP", `${c.code} — ${c.name}`, c.role.slice(0, 70), "cours-finance", null, "day1"); });
    (COURS_2541?.day1Kit?.templates || []).forEach(t => { if (`${t.title} ${t.context} ${t.content}`.toLowerCase().includes(q)) push("Modèle Day 1", t.title, t.context, "cours-finance", null, "day1"); });
    (COURS_2541?.day1Kit?.crisisScenarios || []).forEach(cr => { if (`${cr.service} ${cr.title} ${cr.situation}`.toLowerCase().includes(q)) push("Crise Day 1", cr.title, cr.service, "cours-finance", null, "day1"); });
    (COURS_EMS_MANDEMENT?.smqCourse?.bridge || []).forEach(b => { if (`${b.fr} ${b.ch} ${b.detail}`.toLowerCase().includes(q)) push("EMS Mandement · SMQ", b.ch, b.fr, "poste-ems-mandement", null, "smq"); });
    (COURS_EMS_MANDEMENT?.accueilCctCourse?.cctRules || []).forEach(r => { if (`${r.rule} ${r.detail}`.toLowerCase().includes(q)) push("EMS Mandement · CCT", r.rule, r.detail.slice(0, 70), "poste-ems-mandement", null, "accueil-cct"); });
    (COURS_EMS_MANDEMENT?.day1Ems?.templates || []).forEach(t => { if (`${t.title} ${t.context} ${t.content}`.toLowerCase().includes(q)) push("Modèle EMS Mandement", t.title, t.context, "poste-ems-mandement", null, "day1-ems"); });
    SUPPORT_JOBS.forEach(s => { if (`${s.name} ${s.diploma} ${s.missions.join(" ")}`.toLowerCase().includes(q)) push("Métier support", s.name, s.family, "metiers-support", "open-support", s.id); });
    JOBS.forEach(j => { if (`${j.name} ${j.salary} ${j.delegations.join(" ")}`.toLowerCase().includes(q)) push("Poste cadre", j.name, j.canton, "metiers", "open-job", j.id); });
    MEETINGS.forEach(m => { if (`${m.name} ${m.full} ${m.purpose}`.toLowerCase().includes(q)) push("Réunion", m.name, `${m.formality} · ${m.kind}`, "reunions", "open-meeting", m.id); });
    ACTORS.forEach(a => { if (`${a.name} ${a.full} ${a.role}`.toLowerCase().includes(q)) push("Acteur", a.name, `${a.canton} · ${a.type}`, "acteurs", "open-actor", a.id); });
    GLOSSARY_TERMS.forEach(g => { if (`${g.term} ${g.full} ${g.definition} ${g.franceEquiv}`.toLowerCase().includes(q)) push("Glossaire", `${g.term} — ${g.full}`, g.franceEquiv, "glossaire", null, g.term); });
    RESTAURATION_DATA.iddsiLevels.forEach(l => { if (`iddsi ${l.level} ${l.name} ${l.indication}`.toLowerCase().includes(q)) push("Restauration / IDDSI", `IDDSI ${l.level} · ${l.name}`, l.type, "restauration", null, "iddsi"); });
    RESTAURATION_DATA.temperatures.forEach(t => { if (`${t.label} ${t.value} ${t.detail}`.toLowerCase().includes(q)) push("Température OHyg", `${t.label} (${t.value})`, "Sécurité alimentaire", "restauration", null, "temperatures"); });
    HEALTH_POLICY.nationalLaws.forEach(l => { if (`${l.title} ${l.subtitle} ${l.summary}`.toLowerCase().includes(q)) push("Loi", l.title, `${l.canton} · ${l.subtitle}`, "politique", "open-law", l.id); });
    FORMEL_INFORMEL.subtextDecoder.forEach(s => { if (`${s.phrase} ${s.realMeaning}`.toLowerCase().includes(q)) push("Sous-entendu romand", s.phrase, s.context, "reunions", null, "decodeur"); });
    SOFTWARES.forEach(s => { if (`${s.name} ${s.group} ${s.desc}`.toLowerCase().includes(q)) push("Logiciel", s.name, s.group, "qualite", null, "logiciels"); });
    DOCUMENTS.forEach(d => { if (`${d.name} ${d.purpose}`.toLowerCase().includes(q)) push("Document", d.name, d.category, "qualite", null, "documents"); });

    if (!hits.length) {
      box.innerHTML = `<div class="empty-state"><strong>Aucun résultat pour « ${esc(rawQ)} »</strong>Essayez un mot-clé plus court.</div>`;
      return;
    }
    box.innerHTML = hits.map(h => `<button type="button" class="global-search-item" data-gs-nav="${esc(h.nav)}" data-gs-action="${esc(h.action || "")}" data-gs-id="${esc(h.id || "")}">
      <div><strong>${esc(h.title)}</strong><small>${esc(h.sub)}</small></div>
      <span class="tag sky">${esc(h.cat)}</span>
    </button>`).join("");
  }

  /* ======================== ROUTER & RENDER ======================== */
  function renderPage(page, { pushHash = true } = {}) {
    const valid = NAV.some(n => n.id === page) ? page : "accueil";
    state.page = valid;
    if (valid !== "carte") cancelAnimationFrame(mapRaf);
    if (pushHash && location.hash !== `#${valid}`) history.replaceState(null, "", `#${valid}`);
    syncNav();

    const map = {
      accueil: renderHome,
      parcours: renderParcours,
      "cours-finance": renderCoursFinance,
      "poste-ems-mandement": renderPosteEmsMandement,
      flashcards: () => window.SUISSE_FLASHCARDS.renderPage({
        deckId: state.fcDeck, query: state.fcQuery, studyMode: state.fcStudy,
        onlyTodo: state.fcTodo, studyIndex: state.fcIdx, flipped: state.fcFlip, shuffleSeed: state.fcSeed
      }),
      audio: () => window.SUISSE_AUDIO.renderPage(),
      favoris: renderFavoris,
      etablissements: renderEstablishments,
      annuaire: renderAnnuaire,
      financement: renderFinancement,
      politique: renderPolitique,
      acteurs: renderActors,
      carte: renderMap,
      restauration: renderRestauration,
      metiers: renderJobs,
      "metiers-support": renderSupportJobs,
      reunions: renderMeetings,
      glossaire: renderGlossary,
      qualite: renderQualite,
      rh: renderRh
    };
    stage.innerHTML = (map[valid] || renderHome)();
    hydrateIcons(stage);
    if (valid === "carte") initMap3D();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (mobileMenuQuery.matches && sidebar.classList.contains("is-open")) closeMenu();
  }

  function closeMenu() {
    sidebar.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    $(".sidebar-backdrop")?.remove();
    $(".menu-toggle")?.setAttribute("aria-expanded", "false");
  }
  function toggleMenu() {
    if (sidebar.classList.contains("is-open")) { closeMenu(); return; }
    document.body.classList.add("menu-open");
    sidebar.classList.add("is-open");
    $(".menu-toggle")?.setAttribute("aria-expanded", "true");
    const bd = document.createElement("button");
    bd.className = "sidebar-backdrop";
    bd.type = "button";
    bd.setAttribute("aria-label", "Fermer le menu");
    bd.addEventListener("click", closeMenu);
    document.body.append(bd);
  }
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const meta = $("#theme-color-meta");
    if (meta) meta.setAttribute("content", t === "light" ? "#f8fafc" : "#090e17");
    const btn = $(".theme-toggle");
    if (btn) btn.innerHTML = icon(t === "light" ? "moon" : "sun");
    try { localStorage.setItem(STORE.theme, t); } catch { /* ignore */ }
  }

  /* ======================== EVENTS DELEGATION ======================== */
  document.addEventListener("click", e => {
    const navEl = e.target.closest("[data-nav]");
    if (navEl) {
      e.preventDefault();
      renderPage(navEl.dataset.nav);
      return;
    }

    const gs = e.target.closest(".global-search-item");
    if (gs) {
      const nav = gs.dataset.gsNav, act = gs.dataset.gsAction, id = gs.dataset.gsId;
      closeDialog();
      if (nav === "restauration" && (id === "iddsi" || id === "temperatures")) state.restTab = id;
      if (nav === "reunions" && id === "decodeur") state.meetTab = "decodeur";
      if (nav === "qualite" && (id === "logiciels" || id === "documents")) state.qualTab = id;
      if (nav === "cours-finance" && ["mch2", "ocej", "budget", "sci", "rh-quiz", "diagnostic", "exercices", "day1"].includes(id)) state.c2541Tab = id;
      if (nav === "poste-ems-mandement" && ["diagnostic", "smq", "accueil-cct", "day1-ems", "exercices-ems", "entretien-ems"].includes(id)) state.emsTab = id;
      if (nav === "glossaire") { state.glTab = "glossaire"; state.glQuery = id || ""; state.glLetter = "Tout"; state.glPage = 1; }
      renderPage(nav);
      if (act === "open-est") openEstablishment(id);
      else if (act === "open-dir") openDir(id);
      else if (act === "open-actor") openActor(id);
      else if (act === "open-job") openJob(id);
      else if (act === "open-support") openSupport(id);
      else if (act === "open-meeting") openMeeting(id);
      else if (act === "open-law") openLaw(id);
      return;
    }

    const mapNode = e.target.closest("[data-map-node]");
    if (mapNode) {
      state.mapSelected = mapNode.dataset.mapNode;
      updateMapDetails();
      return;
    }

    const actEl = e.target.closest("[data-action]");
    if (!actEl) return;
    const action = actEl.dataset.action;

    if (action === "toggle-menu") toggleMenu();
    else if (action === "toggle-theme") applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
    else if (action === "open-search") openGlobalSearch();
    else if (action === "open-sources") openSourcesModal();
    else if (action === "listen-dialog") {
      const title = $("#dialog-title", dialogContent)?.textContent || "Fiche";
      const clone = dialogContent.cloneNode(true);
      clone.querySelector("[data-action='listen-dialog']")?.parentElement?.remove();
      window.SUISSE_AUDIO?.speakCustom(title, (clone.textContent || "").replace(/\s+/g, " ").trim());
    }
    else if (action === "close-dialog") closeDialog();
    else if (action === "open-est") openEstablishment(actEl.dataset.id);
    else if (action === "open-dir") openDir(actEl.dataset.id);
    else if (action === "open-actor") openActor(actEl.dataset.id);
    else if (action === "open-job") openJob(actEl.dataset.id);
    else if (action === "open-support") openSupport(actEl.dataset.id);
    else if (action === "open-meeting") openMeeting(actEl.dataset.id);
    else if (action === "open-law") openLaw(actEl.dataset.id);
    else if (action === "open-qual") openQual(actEl.dataset.id);
    else if (action === "open-glossary-nav") {
      const g = GLOSSARY_TERMS.find(x => x.id === actEl.dataset.id);
      if (g) { state.glTab = "glossaire"; state.glQuery = g.term; state.glLetter = "Tout"; state.glCat = "Tout"; renderPage("glossaire"); }
    }
    else if (action === "favorite") {
      const id = actEl.dataset.id;
      const idx = state.favorites.indexOf(id);
      if (idx >= 0) { state.favorites.splice(idx, 1); showToast("Retiré des favoris."); }
      else { state.favorites.push(id); showToast("Ajouté aux favoris ★"); }
      writeJSON(STORE.favorites, state.favorites);
      actEl.classList.toggle("is-saved", idx < 0);
      actEl.setAttribute("aria-pressed", String(idx < 0));
      if (state.page === "favoris") renderPage("favoris", { pushHash: false });
    }
    else if (action === "clear-favorites") { state.favorites = []; writeJSON(STORE.favorites, []); renderPage("favoris", { pushHash: false }); }
    else if (action === "reset-roadmap") { state.roadmap = {}; writeJSON(STORE.roadmap, {}); renderPage("parcours", { pushHash: false }); showToast("Feuille de route réinitialisée."); }
    else if (action === "paginate") {
      const grp = actEl.dataset.group, p = Number(actEl.dataset.page);
      if (grp === "est") { state.estPage = p; $("#est-results").innerHTML = estCardsHtml(); }
      else if (grp === "dir") { state.dirPage = p; $("#dir-results").innerHTML = dirContentHtml(); }
      else if (grp === "act") { state.actPage = p; $("#act-results").innerHTML = actorCardsHtml(); }
      else if (grp === "gl") { state.glPage = p; $("#gl-results").innerHTML = glossaryCardsHtml(); }
    }
    else if (action === "set-est-canton") { state.estCanton = actEl.dataset.val; state.estPage = 1; renderPage("etablissements", { pushHash: false }); }
    else if (action === "set-dir-canton") { state.dirCanton = actEl.dataset.val; state.dirPage = 1; renderPage("annuaire", { pushHash: false }); }
    else if (action === "set-dir-domain") { state.dirDomain = actEl.dataset.val; state.dirPage = 1; renderPage("annuaire", { pushHash: false }); }
    else if (action === "toggle-dir-fit") { state.dirFitOnly = !state.dirFitOnly; state.dirPage = 1; renderPage("annuaire", { pushHash: false }); }
    else if (action === "toggle-dir-view") { state.dirView = state.dirView === "cards" ? "table" : "cards"; state.dirPage = 1; renderPage("annuaire", { pushHash: false }); }
    else if (action === "export-dir-csv") exportDirCsv();
    else if (action === "set-act-canton") { state.actCanton = actEl.dataset.val; state.actPage = 1; renderPage("acteurs", { pushHash: false }); }
    else if (action === "set-sup-family") { state.supFamily = actEl.dataset.val; renderPage("metiers-support", { pushHash: false }); }
    else if (action === "set-rest-tab") { state.restTab = actEl.dataset.tab; renderPage("restauration", { pushHash: false }); }
    else if (action === "set-iddsi") { state.iddsiLevel = Number(actEl.dataset.level); renderPage("restauration", { pushHash: false }); }
    else if (action === "set-meet-tab") { state.meetTab = actEl.dataset.tab; renderPage("reunions", { pushHash: false }); }
    else if (action === "set-subtext-ctx") { state.subtextCtx = actEl.dataset.val; renderPage("reunions", { pushHash: false }); }
    else if (action === "toggle-subtext") {
      const id = actEl.dataset.id;
      if (state.subtextRevealed.has(id)) state.subtextRevealed.delete(id); else state.subtextRevealed.add(id);
      renderPage("reunions", { pushHash: false });
    }
    else if (action === "set-gl-tab") { state.glTab = actEl.dataset.tab; renderPage("glossaire", { pushHash: false }); }
    else if (action === "set-gl-letter") { state.glLetter = actEl.dataset.val; state.glPage = 1; renderPage("glossaire", { pushHash: false }); }
    else if (action === "set-qual-tab") { state.qualTab = actEl.dataset.tab; renderPage("qualite", { pushHash: false }); }
    else if (action === "set-cirs") { state.cirsLevel = Number(actEl.dataset.level); renderPage("qualite", { pushHash: false }); }
    else if (action === "set-rh-tab") { state.rhTab = actEl.dataset.tab; renderPage("rh", { pushHash: false }); }
    else if (action === "set-c2541-tab") { state.c2541Tab = actEl.dataset.tab; renderPage("cours-finance", { pushHash: false }); }
    else if (action === "toggle-crisis") {
      const id = actEl.dataset.id;
      if (state.crisisOpen.has(id)) state.crisisOpen.delete(id); else state.crisisOpen.add(id);
      renderPage("cours-finance", { pushHash: false });
    }
    else if (action === "copy-day1-tpl") {
      const tpl = (COURS_2541?.day1Kit?.templates || []).find(t => t.id === actEl.dataset.id);
      if (!tpl) return;
      const done = () => showToast("Modèle copié dans le presse-papiers !");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tpl.content).then(done).catch(() => {
          const ta = document.createElement("textarea");
          ta.value = tpl.content; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); done(); } catch { showToast("Sélectionnez le texte manuellement."); }
          ta.remove();
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = tpl.content; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch { showToast("Sélectionnez le texte manuellement."); }
        ta.remove();
      }
    }
    else if (action === "answer-quiz-2541") {
      state.quizAnswers[Number(actEl.dataset.qi)] = Number(actEl.dataset.oi);
      renderPage("cours-finance", { pushHash: false });
    }
    else if (action === "reset-quiz-2541") { state.quizAnswers = {}; renderPage("cours-finance", { pushHash: false }); }
    else if (action === "set-exo-cat") { state.exoCat = actEl.dataset.val; renderPage("cours-finance", { pushHash: false }); }
    else if (action === "toggle-exo-sol") {
      const id = actEl.dataset.id;
      if (state.exoOpenSolutions.has(id)) state.exoOpenSolutions.delete(id); else state.exoOpenSolutions.add(id);
      renderPage("cours-finance", { pushHash: false });
    }
    else if (action === "toggle-exo-done") {
      const id = actEl.dataset.id;
      if (state.exoDone[id]) delete state.exoDone[id]; else state.exoDone[id] = true;
      writeJSON(STORE.exoDone, state.exoDone);
      showToast(state.exoDone[id] ? "Exercice marqué comme maîtrisé !" : "Exercice remis à travailler.");
      renderPage("cours-finance", { pushHash: false });
    }
    else if (action === "reset-exos") {
      state.exoDone = {}; state.exoResults = {}; state.exoInputs = {}; state.exoOpenSolutions.clear();
      writeJSON(STORE.exoDone, {});
      renderPage("cours-finance", { pushHash: false });
      showToast("Progression exercices réinitialisée.");
    }
    else if (action === "check-exo") {
      const id = actEl.dataset.id;
      const ex = (EXERCICES_2541 || []).find(x => x.id === id);
      if (!ex) return;
      const res = {};
      let allOk = true;
      ex.checks.forEach(ck => {
        const raw = String(state.exoInputs[`${ex.id}__${ck.id}`] ?? "").replace(/['\s\u00a0]/g, "").replace(",", ".");
        const num = parseFloat(raw);
        if (Number.isFinite(num) && Math.abs(num - ck.expected) <= (ck.tol ?? 1)) res[ck.id] = "ok";
        else { res[ck.id] = "err"; allOk = false; }
      });
      state.exoResults[ex.id] = res;
      if (allOk) {
        state.exoDone[ex.id] = true;
        writeJSON(STORE.exoDone, state.exoDone);
        showToast(`Bravo ! Exercice ${ex.num} entièrement exact.`);
      } else {
        showToast("Certains calculs sont à revérifier.");
      }
      renderPage("cours-finance", { pushHash: false });
    }
    else if (action === "set-ems-tab") { state.emsTab = actEl.dataset.tab; renderPage("poste-ems-mandement", { pushHash: false }); }
    else if (action === "toggle-ems-crisis") {
      const id = actEl.dataset.id;
      if (state.emsCrisisOpen.has(id)) state.emsCrisisOpen.delete(id); else state.emsCrisisOpen.add(id);
      renderPage("poste-ems-mandement", { pushHash: false });
    }
    else if (action === "copy-ems-tpl") {
      const tpl = (COURS_EMS_MANDEMENT?.day1Ems?.templates || []).find(t => t.id === actEl.dataset.id);
      if (!tpl) return;
      const done = () => showToast("Modèle EMS copié dans le presse-papiers !");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tpl.content).then(done).catch(() => {
          const ta = document.createElement("textarea");
          ta.value = tpl.content; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); done(); } catch { showToast("Sélectionnez le texte manuellement."); }
          ta.remove();
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = tpl.content; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch { showToast("Sélectionnez le texte manuellement."); }
        ta.remove();
      }
    }
    else if (action === "answer-quiz-ems") {
      state.emsQuizAnswers[Number(actEl.dataset.qi)] = Number(actEl.dataset.oi);
      renderPage("poste-ems-mandement", { pushHash: false });
    }
    else if (action === "reset-quiz-ems") { state.emsQuizAnswers = {}; renderPage("poste-ems-mandement", { pushHash: false }); }
    else if (action === "set-ems-exo-cat") { state.emsExoCat = actEl.dataset.val; renderPage("poste-ems-mandement", { pushHash: false }); }
    else if (action === "toggle-ems-exo-sol") {
      const id = actEl.dataset.id;
      if (state.emsExoOpenSolutions.has(id)) state.emsExoOpenSolutions.delete(id); else state.emsExoOpenSolutions.add(id);
      renderPage("poste-ems-mandement", { pushHash: false });
    }
    else if (action === "toggle-ems-exo-done") {
      const id = actEl.dataset.id;
      if (state.emsExoDone[id]) delete state.emsExoDone[id]; else state.emsExoDone[id] = true;
      writeJSON(STORE.emsExoDone, state.emsExoDone);
      showToast(state.emsExoDone[id] ? "Exercice EMS marqué comme maîtrisé !" : "Exercice EMS remis à travailler.");
      renderPage("poste-ems-mandement", { pushHash: false });
    }
    else if (action === "reset-ems-exos") {
      state.emsExoDone = {}; state.emsExoResults = {}; state.emsExoInputs = {}; state.emsExoOpenSolutions.clear();
      writeJSON(STORE.emsExoDone, {});
      renderPage("poste-ems-mandement", { pushHash: false });
      showToast("Progression exercices EMS réinitialisée.");
    }
    else if (action === "check-ems-exo") {
      const id = actEl.dataset.id;
      const ex = (COURS_EMS_MANDEMENT?.exercises || []).find(x => x.id === id);
      if (!ex) return;
      const res = {};
      let allOk = true;
      ex.checks.forEach(ck => {
        const raw = String(state.emsExoInputs[`${ex.id}__${ck.id}`] ?? "").replace(/['\s\u00a0]/g, "").replace(",", ".");
        const num = parseFloat(raw);
        if (Number.isFinite(num) && Math.abs(num - ck.expected) <= (ck.tol ?? 1)) res[ck.id] = "ok";
        else { res[ck.id] = "err"; allOk = false; }
      });
      state.emsExoResults[ex.id] = res;
      if (allOk) {
        state.emsExoDone[ex.id] = true;
        writeJSON(STORE.emsExoDone, state.emsExoDone);
        showToast(`Bravo ! Exercice EMS ${ex.num} entièrement exact.`);
      } else {
        showToast("Certains calculs sont à revérifier.");
      }
      renderPage("poste-ems-mandement", { pushHash: false });
    }
    else if (action === "toggle-acc") {
      const expanded = actEl.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(actEl.getAttribute("aria-controls"));
      actEl.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    }
    // Flashcards actions
    else if (action === "fc-deck") { state.fcDeck = actEl.dataset.deck; state.fcIdx = 0; state.fcFlip.clear(); renderPage("flashcards", { pushHash: false }); }
    else if (action === "fc-study") { state.fcStudy = !state.fcStudy; state.fcIdx = 0; renderPage("flashcards", { pushHash: false }); }
    else if (action === "fc-only-todo") { state.fcTodo = !state.fcTodo; state.fcIdx = 0; renderPage("flashcards", { pushHash: false }); }
    else if (action === "fc-shuffle") { state.fcSeed = Math.floor(Math.random() * 100000) + 1; state.fcIdx = 0; renderPage("flashcards", { pushHash: false }); }
    else if (action === "fc-prev") { state.fcIdx = Math.max(0, state.fcIdx - 1); state.fcFlip.clear(); renderPage("flashcards", { pushHash: false }); }
    else if (action === "fc-next") { state.fcIdx += 1; state.fcFlip.clear(); renderPage("flashcards", { pushHash: false }); }
    else if (action === "fc-reset-deck") { window.SUISSE_FLASHCARDS.resetDeckMastery(state.fcDeck); renderPage("flashcards", { pushHash: false }); showToast("Deck réinitialisé."); }
    else if (action === "fc-master") {
      e.stopPropagation();
      const mastered = window.SUISSE_FLASHCARDS.toggleMaster(actEl.dataset.id);
      actEl.classList.toggle("is-mastered", mastered);
      actEl.textContent = mastered ? "✓ Maîtrisé" : "Marquer maîtrisé";
      showToast(mastered ? "Carte maîtrisée !" : "Carte remise à revoir.");
    }
    else if (action === "fc-flip") {
      const id = actEl.dataset.id;
      if (state.fcFlip.has(id)) { state.fcFlip.delete(id); actEl.classList.remove("is-flipped"); }
      else { state.fcFlip.add(id); actEl.classList.add("is-flipped"); }
    }
    // Map actions
    else if (action === "map-filter") { state.mapFilter = actEl.dataset.val; $$("[data-action='map-filter']").forEach(b => b.classList.toggle("is-selected", b.dataset.val === state.mapFilter)); }
    else if (action === "map-zoom-in") { state.mapZoom = Math.min(2.2, +(state.mapZoom + 0.18).toFixed(2)); }
    else if (action === "map-zoom-out") { state.mapZoom = Math.max(0.5, +(state.mapZoom - 0.18).toFixed(2)); }
    else if (action === "map-reset") { state.mapRot = { x: 10, y: 352, z: 0 }; state.mapZoom = 1; state.mapFilter = "Tout"; state.mapSelected = "direction"; updateMapDetails(); }
  });

  document.addEventListener("input", e => {
    if (e.target.dataset?.exoInput) {
      state.exoInputs[e.target.dataset.exoInput] = e.target.value;
      return;
    }
    if (e.target.dataset?.exoNote) {
      state.exoNotes[e.target.dataset.exoNote] = e.target.value;
      writeJSON(STORE.exoNotes, state.exoNotes);
      return;
    }
    if (e.target.dataset?.emsExoInput) {
      state.emsExoInputs[e.target.dataset.emsExoInput] = e.target.value;
      return;
    }
    if (e.target.dataset?.emsExoNote) {
      state.emsExoNotes[e.target.dataset.emsExoNote] = e.target.value;
      writeJSON(STORE.emsExoNotes, state.emsExoNotes);
      return;
    }
    const id = e.target.id;
    if (id === "global-search-input") runGlobalSearch(e.target.value);
    else if (id === "est-query") { state.estQuery = e.target.value; state.estPage = 1; $("#est-results").innerHTML = estCardsHtml(); }
    else if (id === "dir-query") { state.dirQuery = e.target.value; state.dirPage = 1; $("#dir-results").innerHTML = dirContentHtml(); }
    else if (id === "act-query") { state.actQuery = e.target.value; state.actPage = 1; $("#act-results").innerHTML = actorCardsHtml(); }
    else if (id === "job-query") { state.jobQuery = e.target.value; $("#job-results").innerHTML = jobCardsHtml(); }
    else if (id === "sup-query") { state.supQuery = e.target.value; $("#sup-results").innerHTML = supCardsHtml(); }
    else if (id === "meet-query") { state.meetQuery = e.target.value; $("#meet-results").innerHTML = meetCardsHtml(); }
    else if (id === "gl-query") { state.glQuery = e.target.value; state.glPage = 1; $("#gl-results").innerHTML = glossaryCardsHtml(); }
    else if (id === "doc-query") { state.docQuery = e.target.value; renderPage("qualite", { pushHash: false }); const inp = $("#doc-query"); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }
    else if (id === "sw-query") { state.swQuery = e.target.value; renderPage("qualite", { pushHash: false }); const inp = $("#sw-query"); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }
    else if (id === "fc-query") { state.fcQuery = e.target.value; state.fcIdx = 0; renderPage("flashcards", { pushHash: false }); const inp = $("#fc-query"); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }
    // Calculators live updates
    else if (["sim-brut", "sim-fx"].includes(id)) {
      if (id === "sim-brut") state.simBrut = Number(e.target.value);
      if (id === "sim-fx") state.simFx = Number(e.target.value);
      $("#sim-results").innerHTML = simResultHtml();
    }
    else if (["food-beds", "food-cost", "food-staff", "food-tex"].includes(id)) {
      if (id === "food-beds") state.foodBeds = Number(e.target.value);
      if (id === "food-cost") state.foodCost = Number(e.target.value);
      if (id === "food-staff") state.foodStaffMeals = Number(e.target.value);
      if (id === "food-tex") state.foodTexturePct = Number(e.target.value);
      $("#food-calc-results").innerHTML = foodCalcHtml();
    }
    else if (["etp-beds", "etp-ratio", "etp-pct"].includes(id)) {
      if (id === "etp-beds") state.etpBeds = Number(e.target.value);
      if (id === "etp-ratio") state.etpRatio = Number(e.target.value);
      if (id === "etp-pct") state.etpPct = Number(e.target.value);
      $("#etp-calc-results").innerHTML = etpCalcHtml();
    }
    else if (["bud-voted", "bud-spent", "bud-committed", "bud-month"].includes(id)) {
      if (id === "bud-voted") state.budVoted = Number(e.target.value);
      if (id === "bud-spent") state.budSpent = Number(e.target.value);
      if (id === "bud-committed") state.budCommitted = Number(e.target.value);
      if (id === "bud-month") state.budMonth = Number(e.target.value);
      $("#bud-sim-results").innerHTML = budSimHtml();
    }
  });

  document.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.roadmapTask) {
      if (t.checked) state.roadmap[t.dataset.roadmapTask] = true;
      else delete state.roadmap[t.dataset.roadmapTask];
      writeJSON(STORE.roadmap, state.roadmap);
      syncTopbarCountdown();
      t.closest(".roadmap-task")?.classList.toggle("is-done", t.checked);
      return;
    }
    if (t.dataset.docCheck) {
      if (t.checked) state.docChecks[t.dataset.docCheck] = true;
      else delete state.docChecks[t.dataset.docCheck];
      writeJSON(STORE.docChecks, state.docChecks);
      t.closest(".roadmap-task")?.classList.toggle("is-done", t.checked);
      return;
    }
    if (t.dataset.dirStatus) {
      const id = t.dataset.dirStatus;
      if (t.value) state.dirStatus[id] = t.value;
      else delete state.dirStatus[id];
      writeJSON(STORE.dirStatus, state.dirStatus);
      const cnt = $("#dir-tracked-count");
      if (cnt) cnt.textContent = String(DIRECTORY_ESTABLISHMENTS.filter(d => Boolean(state.dirStatus[d.id])).length);
      showToast(t.value ? `Statut mis à jour : ${t.value}` : "Suivi retiré.");
      return;
    }
    const id = t.id;
    if (id === "est-family") { state.estFamily = t.value; state.estPage = 1; $("#est-results").innerHTML = estCardsHtml(); }
    else if (id === "dir-track-filter") { state.dirTrackFilter = t.value; state.dirPage = 1; $("#dir-results").innerHTML = dirContentHtml(); }
    else if (id === "act-type") { state.actType = t.value; state.actPage = 1; $("#act-results").innerHTML = actorCardsHtml(); }
    else if (id === "job-sector") { state.jobSector = t.value; $("#job-results").innerHTML = jobCardsHtml(); }
    else if (id === "meet-kind") { state.meetKind = t.value; $("#meet-results").innerHTML = meetCardsHtml(); }
    else if (id === "meet-formality") { state.meetFormality = t.value; $("#meet-results").innerHTML = meetCardsHtml(); }
    else if (id === "gl-cat") { state.glCat = t.value; state.glPage = 1; $("#gl-results").innerHTML = glossaryCardsHtml(); }
    else if (id === "doc-cat") { state.docCat = t.value; renderPage("qualite", { pushHash: false }); }
    else if (id === "sim-canton") { state.simCanton = t.value; $("#sim-results").innerHTML = simResultHtml(); }
    else if (id === "sim-ins") { state.simIns = t.value; $("#sim-results").innerHTML = simResultHtml(); }
    else if (id === "etp-canton") { state.etpCanton = t.value; $("#etp-calc-results").innerHTML = etpCalcHtml(); }
  });

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openGlobalSearch();
    } else if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
      closeMenu();
    }
  });
  dialog.addEventListener("click", e => {
    if (e.target === dialog) closeDialog();
  });
  window.addEventListener("hashchange", () => {
    const h = (location.hash || "#accueil").slice(1);
    if (h !== state.page) renderPage(h, { pushHash: false });
  });

  // Boot
  const savedTheme = (() => { try { return localStorage.getItem(STORE.theme); } catch { return null; } })() || "dark";
  applyTheme(savedTheme);
  hydrateIcons(document);
  const startPage = (location.hash || "#accueil").slice(1);
  renderPage(NAV.some(n => n.id === startPage) ? startPage : "accueil", { pushHash: false });
})();
