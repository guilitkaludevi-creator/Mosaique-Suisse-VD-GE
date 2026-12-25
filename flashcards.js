/* ==========================================================================
   Mosaïque Suisse · VD & GE — Moteur Flashcards 3D (flashcards.js)
   8 decks complets, mode révision, mélange, suivi « Maîtrisé » localStorage.
   ========================================================================== */
(function () {
  "use strict";

  const MASTERY_KEY = "mosaique-ch-flash-mastery";
  let cfg = { esc: s => String(s || ""), icon: () => "", onChange: () => {} };

  function readMastery() {
    try { return JSON.parse(localStorage.getItem(MASTERY_KEY) || "{}"); }
    catch { return {}; }
  }
  function writeMastery(map) {
    try { localStorage.setItem(MASTERY_KEY, JSON.stringify(map)); }
    catch { /* ignore storage errors */ }
  }

  function buildDecks(D) {
    return [
      {
        id: "etablissements", label: "Établissements VD & GE", hint: "Structures, publics, financement & rôle DA",
        accent: "#10b981", accentSoft: "rgba(16,185,129,.18)",
        cards: (D.ESTABLISHMENTS || []).map(e => ({
          id: `fc-est-${e.id}`, front: e.name, sub: `${e.short} · ${e.canton}`,
          back: [
            { label: "Définition", text: e.definition },
            { label: "Financement", text: e.funding },
            { label: "Pour le manager", text: e.manager }
          ]
        }))
      },
      {
        id: "financement", label: "Financement & EFAS", hint: "3 étages EMS, SwissDRG, LIPPI & frontalier",
        accent: "#f59e0b", accentSoft: "rgba(245,158,11,.18)",
        cards: [
          ...(D.FINANCING?.emsThreeTiers || []).map((t, i) => ({
            id: `fc-fin-ems-${i}`, front: `EMS · ${t.tier}`, sub: "Modèle de financement suisse",
            back: [
              { label: "Qui paie ?", text: t.payer },
              { label: "Outil", text: t.tools },
              { label: "Détail", text: t.details }
            ]
          })),
          ...(D.FINANCING?.hospitalSystems || []).map((h, i) => ({
            id: `fc-fin-hop-${i}`, front: h.code, sub: h.scope,
            back: [
              { label: "Clé de financement", text: h.split },
              { label: "Impact manager", text: h.note }
            ]
          })),
          {
            id: "fc-fin-efas", front: "EFAS (votée nov. 2024)", sub: D.FINANCING?.efas?.timeline || "",
            back: [
              { label: "Nouvelle clé unique", text: D.FINANCING?.efas?.formula || "" },
              { label: "Impact", text: D.FINANCING?.efas?.impact || "" }
            ]
          },
          {
            id: "fc-fin-lippi", front: "Financement Handicap (LIPPI)", sub: "VD & GE",
            back: [
              { label: "Principe", text: D.FINANCING?.lippiHandicap?.summary || "" },
              { label: "Point clé", text: (D.FINANCING?.lippiHandicap?.points || [])[1] || "" }
            ]
          },
          ...(D.FINANCING?.threePillars || []).map((p, i) => ({
            id: `fc-fin-pil-${i}`, front: p.pillar, sub: p.role,
            back: [{ label: "Fonctionnement", text: p.detail }]
          }))
        ]
      },
      {
        id: "restauration", label: "Restauration & IDDSI", hint: "OHyg, températures, HACCP & niveaux 0–7",
        accent: "#ef4444", accentSoft: "rgba(239,68,68,.18)",
        cards: [
          ...(D.RESTAURATION_DATA?.temperatures || []).map(t => ({
            id: `fc-tmp-${t.id}`, front: t.label, sub: "Seuil critique OHyg",
            back: [
              { label: "Température imposée", text: t.value },
              { label: "Vigilance", text: t.detail }
            ]
          })),
          ...(D.RESTAURATION_DATA?.iddsiLevels || []).map(l => ({
            id: `fc-iddsi-${l.level}`, front: `IDDSI ${l.level} · ${l.name}`, sub: l.type,
            back: [
              { label: "Test terrain", text: l.test },
              { label: "Indication", text: l.indication },
              { label: "Erreur à éviter", text: l.trap }
            ]
          })),
          ...(D.RESTAURATION_DATA?.legalFramework || []).map((f, i) => ({
            id: `fc-foodlaw-${i}`, front: f.code, sub: f.name,
            back: [{ label: "Rôle", text: f.role }]
          }))
        ]
      },
      {
        id: "metiers-support", label: "Métiers support & Dir.", hint: "Les 19 métiers clés autour du Directeur & DA",
        accent: "#a78bfa", accentSoft: "rgba(167,139,250,.18)",
        cards: (D.SUPPORT_JOBS || []).map(j => ({
          id: `fc-sup-${j.id}`, front: j.name, sub: `${j.family} · ${j.reportingTo}`,
          back: [
            { label: "Diplôme suisse", text: j.diploma },
            { label: "KPIs clés", text: (j.kpis || []).join(" · ") },
            { label: "Piège à éviter", text: j.traps }
          ]
        }))
      },
      {
        id: "reunions", label: "Réunions & Sous-entendus", hint: "Instances, formel/informel & décodage romand",
        accent: "#38bdf8", accentSoft: "rgba(56,189,248,.18)",
        cards: [
          ...(D.MEETINGS || []).map(m => ({
            id: `fc-meet-${m.id}`, front: m.name, sub: `${m.formality} · ${m.frequency}`,
            back: [
              { label: "Objet", text: m.purpose },
              { label: "PV & Décision", text: m.pvRule },
              { label: "Vigilance", text: m.caution }
            ]
          })),
          ...(D.FORMEL_INFORMEL?.subtextDecoder || []).map(s => ({
            id: `fc-sub-${s.id}`, front: s.phrase, sub: `Sous-entendu romand · ${s.context}`,
            back: [
              { label: "Sens réel", text: s.realMeaning },
              { label: "Bonne réaction", text: s.goodReaction }
            ]
          }))
        ]
      },
      {
        id: "rh-droit", label: "RH, CO, LTr & CCT", hint: "Code des obligations, piquet & certificat codé",
        accent: "#2dd4bf", accentSoft: "rgba(45,212,191,.18)",
        cards: [
          ...(D.RH_DATA?.coRules || []).map((r, i) => ({
            id: `fc-co-${i}`, front: r.topic, sub: "Droit du travail suisse",
            back: [{ label: "Règle", text: r.rule }]
          })),
          ...(D.RH_DATA?.workCertificateCodes || []).map((c, i) => ({
            id: `fc-cert-${i}`, front: c.wording, sub: `Certificat de travail · ${c.rating}`,
            back: [{ label: "Traduction recruteur", text: c.meaning }]
          })),
          ...(D.RH_DATA?.cctList || []).map((c, i) => ({
            id: `fc-cct-${i}`, front: c.name, sub: `${c.hours} · ${c.scope}`,
            back: [{ label: "Points clés", text: c.highlights }]
          }))
        ]
      },
      {
        id: "glossaire", label: "Glossaire FR ↔ CH", hint: "Top sigles et équivalences rapides",
        accent: "#fb7185", accentSoft: "rgba(251,113,133,.18)",
        cards: (D.GLOSSARY_TERMS || []).slice(0, 60).map(g => ({
          id: `fc-gl-${g.id}`, front: g.term, sub: `${g.category} · ${g.canton}`,
          back: [
            { label: "Signification", text: g.full },
            { label: "Définition", text: g.definition },
            { label: "Équivalent France", text: g.franceEquiv }
          ]
        }))
      },
      {
        id: "entretien", label: "Entretien DA Suisse", hint: "Les 20 questions clés & stratégies",
        accent: "#facc15", accentSoft: "rgba(250,204,21,.18)",
        cards: (D.RH_DATA?.interviewQuestions || []).map((q, i) => ({
          id: `fc-int-${i}`, front: q.q, sub: "Simulation entretien VD / GE",
          back: [{ label: "Stratégie gagnante", text: q.strat }]
        }))
      },
      {
        id: "poste-2541", label: "Poste 2541 · Finances GE", hint: "MCH2, LGAF, SCI/COSO, AIMP, OCEJ & LPAC",
        accent: "#ef4444", accentSoft: "rgba(239,68,68,.2)",
        cards: [
          ...(D.COURS_2541?.mch2Finance?.bridge || []).map((b, i) => ({
            id: `fc-2541-br-${i}`, front: `FR : ${b.fr}`, sub: "Pont PCG/EPRD → MCH2/LGAF (GE)",
            back: [
              { label: "Équivalent Genève", text: b.ch },
              { label: "Subtilité", text: b.detail }
            ]
          })),
          ...(D.COURS_2541?.mch2Finance?.lgafPrinciples || []).map((p, i) => ({
            id: `fc-2541-lgaf-${i}`, front: `LGAF · ${p.title}`, sub: "Principe budgétaire genevois",
            back: [{ label: "Définition", text: p.detail }]
          })),
          ...(D.COURS_2541?.ocejAndSi?.core4 || []).map(s => ({
            id: `fc-2541-srv-${s.code}`, front: `${s.code} — ${s.name}`, sub: "OCEJ · Périmètre Poste 2541",
            back: [
              { label: "Mission", text: s.mission },
              { label: "Focus financier", text: s.financeFocus }
            ]
          })),
          ...(D.COURS_2541?.sciAndProcesses?.cosoComponents || []).map(c => ({
            id: `fc-2541-coso-${c.num}`, front: `SCI / COSO ${c.num} · ${c.name}`, sub: "Contrôle interne État de Genève",
            back: [{ label: "Attendu", text: c.detail }]
          })),
          ...(D.COURS_2541?.publicRhAndInterview?.publicLaw || []).map((l, i) => ({
            id: `fc-2541-law-${i}`, front: l.law, sub: l.title,
            back: [{ label: "Règle publique GE", text: l.detail }]
          })),
          ...(D.COURS_2541?.publicRhAndInterview?.interviewQuestions || []).map((q, i) => ({
            id: `fc-2541-q-${i}`, front: q.q, sub: "Entretien Jury DIP / DGOCEJ",
            back: [{ label: "Stratégie", text: q.strat }]
          }))
        ]
      }
    ];
  }

  function getStats() {
    const D = window.SUISSE_DATA || {};
    const decks = buildDecks(D);
    const mastery = readMastery();
    let total = 0, mastered = 0;
    const byDeck = {};
    decks.forEach(d => {
      const m = d.cards.filter(c => mastery[c.id]).length;
      byDeck[d.id] = { total: d.cards.length, mastered: m };
      total += d.cards.length;
      mastered += m;
    });
    return { total, mastered, pct: total ? Math.round((mastered / total) * 100) : 0, byDeck };
  }

  function toggleMaster(cardId) {
    const mastery = readMastery();
    if (mastery[cardId]) delete mastery[cardId];
    else mastery[cardId] = true;
    writeMastery(mastery);
    cfg.onChange();
    return Boolean(mastery[cardId]);
  }

  function resetDeckMastery(deckId) {
    const D = window.SUISSE_DATA || {};
    const deck = buildDecks(D).find(d => d.id === deckId);
    if (!deck) return;
    const mastery = readMastery();
    deck.cards.forEach(c => delete mastery[c.id]);
    writeMastery(mastery);
    cfg.onChange();
  }

  function renderPage({ deckId, query = "", studyMode = false, onlyTodo = false, studyIndex = 0, flipped = new Set(), shuffleSeed = 0 }) {
    const D = window.SUISSE_DATA || {};
    const decks = buildDecks(D);
    const activeDeck = decks.find(d => d.id === deckId) || decks[0];
    const mastery = readMastery();
    const esc = cfg.esc;
    const icon = cfg.icon;
    const stats = getStats();

    let cards = [...activeDeck.cards];
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      cards = cards.filter(c =>
        c.front.toLowerCase().includes(q) ||
        c.sub.toLowerCase().includes(q) ||
        c.back.some(b => (b.text || "").toLowerCase().includes(q))
      );
    }
    if (onlyTodo) cards = cards.filter(c => !mastery[c.id]);
    if (shuffleSeed > 0) {
      let s = shuffleSeed;
      for (let i = cards.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
    }

    const safeIdx = cards.length ? Math.min(Math.max(0, studyIndex), cards.length - 1) : 0;
    const shown = studyMode ? (cards[safeIdx] ? [cards[safeIdx]] : []) : cards.slice(0, 12);

    const cardHtml = c => {
      const isFlipped = flipped.has(c.id);
      const isMastered = Boolean(mastery[c.id]);
      return `<div class="fc-card-wrap">
        <div class="fc-card${isFlipped ? " is-flipped" : ""}" role="button" tabindex="0" data-action="fc-flip" data-id="${esc(c.id)}" aria-label="Retourner la carte ${esc(c.front)}">
          <div class="fc-face fc-front">
            <div>
              <span class="fc-sub">${esc(c.sub)}</span>
              <h3>${esc(c.front)}</h3>
            </div>
            <div class="fc-actions">
              <span class="fc-hint">Cliquer pour retourner</span>
              <span class="tag ${isMastered ? "mint" : "gold"}">${isMastered ? "Maîtrisé" : "À revoir"}</span>
            </div>
          </div>
          <div class="fc-face fc-back">
            <div>
              ${c.back.map(b => `<div class="fc-back-item"><strong>${esc(b.label)}</strong><p>${esc(b.text)}</p></div>`).join("")}
            </div>
            <div class="fc-actions">
              <button type="button" class="fc-master-btn${isMastered ? " is-mastered" : ""}" data-action="fc-master" data-id="${esc(c.id)}">
                ${isMastered ? "✓ Maîtrisé" : "Marquer maîtrisé"}
              </button>
              <span class="fc-hint">Cliquer pour revenir</span>
            </div>
          </div>
        </div>
      </div>`;
    };

    return `<section class="page" aria-labelledby="fc-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">ENTRAÎNEMENT ACTIF · 8 DECKS SUISSES</span>
          <h1 id="fc-title">Flashcards 3D — <span class="text-gradient">Ancrez tout en mémoire.</span></h1>
          <p class="lede">Progression globale : <strong>${stats.mastered} / ${stats.total} cartes maîtrisées (${stats.pct} %)</strong>. Tout est sauvegardé automatiquement dans votre navigateur.</p>
        </div>
      </div>

      <div class="fc-shell">
        <div class="fc-decks" role="tablist" aria-label="Decks de flashcards">
          ${decks.map(d => {
            const st = stats.byDeck[d.id] || { total: 0, mastered: 0 };
            const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
            return `<button type="button" class="fc-deck-btn${d.id === activeDeck.id ? " is-active" : ""}" style="--deck-accent:${d.accent};--deck-soft:${d.accentSoft}" data-action="fc-deck" data-deck="${esc(d.id)}" role="tab" aria-selected="${d.id === activeDeck.id}">
              <strong>${esc(d.label)}</strong>
              <small>${esc(d.hint)}</small>
              <div class="mastery-bar" style="height:6px;margin-top:4px"><span style="width:${pct}%;background:${d.accent}"></span></div>
              <div class="fc-deck-meta"><span>${st.mastered}/${st.total} maîtrisées</span><span>${pct} %</span></div>
            </button>`;
          }).join("")}
        </div>

        <div class="filter-bar">
          <label class="search-box">
            ${icon("search", 16)}
            <input class="form-control" id="fc-query" type="search" value="${esc(query)}" placeholder="Filtrer les cartes du deck…" aria-label="Filtrer les flashcards">
          </label>
          <button type="button" class="button ${studyMode ? "primary" : "subtle"}" data-action="fc-study">${studyMode ? "Vue grille" : "Mode Focus 1 carte"}</button>
          <button type="button" class="button ${onlyTodo ? "primary" : "subtle"}" data-action="fc-only-todo">${onlyTodo ? "Toutes les cartes" : "À revoir uniquement"}</button>
          <button type="button" class="button subtle" data-action="fc-shuffle">${icon("rotate", 14)}Mélanger</button>
          <button type="button" class="button subtle" data-action="fc-reset-deck">${icon("reset", 14)}Réinitialiser deck</button>
        </div>

        ${cards.length === 0
          ? `<div class="empty-state"><strong>Aucune carte à afficher</strong>Désactivez le filtre « À revoir uniquement » ou modifiez votre recherche.</div>`
          : `<div class="fc-stage${studyMode ? " is-study" : ""}">${shown.map(cardHtml).join("")}</div>`}

        ${studyMode && cards.length > 0 ? `
          <div class="result-pagination">
            <button type="button" class="button subtle" data-action="fc-prev" ${safeIdx === 0 ? "disabled" : ""}>← Précédente</button>
            <span class="page-status">Carte ${safeIdx + 1} sur ${cards.length}</span>
            <button type="button" class="button primary" data-action="fc-next" ${safeIdx >= cards.length - 1 ? "disabled" : ""}>Suivante →</button>
          </div>` : (!studyMode && cards.length > 12 ? `<p class="small-note" style="text-align:center">Affichage des 12 premières cartes sur ${cards.length}. Utilisez la recherche ou le Mode Focus pour tout parcourir.</p>` : "")}
      </div>
    </section>`;
  }

  window.SUISSE_FLASHCARDS = {
    configure(options) { cfg = { ...cfg, ...options }; },
    buildDecks,
    getStats,
    toggleMaster,
    resetDeckMastery,
    renderPage
  };
})();
