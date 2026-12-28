/* ==========================================================================
   Mosaïque Suisse · VD & GE — Module Audio & Mode Sommeil (audio.js)
   100 % hors-ligne : Web Speech API + Ambiance Web Audio API synthétisée.
   Couvre l'intégralité de window.SUISSE_DATA en 11 playlists, avec minuteur
   progressif, répétition ×2, mode Écran Nuit ambre & mini-lecteur persistant.
   ========================================================================== */
(function () {
  "use strict";

  const PREFS_KEY = "mosaique-ch-audio-prefs";
  const POS_KEY = "mosaique-ch-audio-pos";

  let cfg = {
    esc: s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]),
    icon: () => "",
    onToast: () => {},
    onRenderPage: () => {}
  };

  function readJSON(key, fb) {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? fb; }
    catch { return fb; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch { /* ignore */ }
  }

  const defaultPrefs = {
    preset: "sleep",
    rate: 0.84,
    pitch: 0.94,
    volume: 0.9,
    pauseSec: 2.5,
    repeat2x: false,
    shuffle: false,
    loop: true,
    voiceURI: "",
    ambient: "rain",
    ambientVol: 0.14,
    timerMin: 30
  };

  const state = {
    prefs: { ...defaultPrefs, ...readJSON(PREFS_KEY, {}) },
    pos: readJSON(POS_KEY, { playlistId: "all", index: 0 }),
    playing: false,
    paused: false,
    customTrack: null,
    sleepOpen: false,
    playToken: 0,
    pauseTimer: 0,
    timerEndAt: 0,
    timerInterval: 0,
    timerBaseAmbientVol: 0.14,
    voices: [],
    order: [],
    currentRepeat: 0,
    wakeLock: null,
    audioCtx: null,
    ambientGain: null,
    ambientNodes: []
  };

  function savePrefs() { writeJSON(PREFS_KEY, state.prefs); }
  function savePos() { writeJSON(POS_KEY, state.pos); }

  /* ======================== NORMALISATION VOCALE ======================== */
  function cleanForSpeech(raw = "") {
    return String(raw ?? "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/≥/g, " supérieur ou égal à ")
      .replace(/≤/g, " inférieur ou égal à ")
      .replace(/↔/g, " et ")
      .replace(/→/g, " vers ")
      .replace(/°C/g, " degrés Celsius")
      .replace(/\bCHF\b/g, "francs suisses")
      .replace(/\bVD\/GE\b/g, "Vaud et Genève")
      .replace(/\bVD\b/g, "Vaud")
      .replace(/\bGE\b/g, "Genève")
      .replace(/[·•]/g, ", ")
      .replace(/\s*\/\s*/g, ", ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function splitIntoChunks(text, maxLen = 180) {
    const clean = cleanForSpeech(text);
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const sentences = clean.match(/[^.!?;:]+[.!?;:]*/g) || [clean];
    const chunks = [];
    let buf = "";
    for (const part of sentences) {
      const s = part.trim();
      if (!s) continue;
      if ((buf + " " + s).trim().length <= maxLen) {
        buf = (buf + " " + s).trim();
      } else {
        if (buf) chunks.push(buf);
        if (s.length <= maxLen) {
          buf = s;
        } else {
          // Découpe douce sur virgule ou espace
          const words = s.split(/\s+/);
          let line = "";
          for (const w of words) {
            if ((line + " " + w).trim().length <= maxLen) line = (line + " " + w).trim();
            else { if (line) chunks.push(line); line = w; }
          }
          buf = line;
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks;
  }

  /* ======================== 11 PLAYLISTS COMPLÈTES ======================== */
  function buildPlaylists(D = window.SUISSE_DATA || {}) {
    const bridge = (D.FR_CH_BRIDGE || []).map((b, i) => ({
      id: `aud-br-${i}`, cat: "Pont FR → CH", title: `${b.fr}`,
      text: `En France : ${b.fr}. En Suisse, sur ${b.canton} : ${b.ch}. Piège à éviter : ${b.trap}`
    }));

    const etablissements = (D.ESTABLISHMENTS || []).map(e => ({
      id: `aud-est-${e.id}`, cat: `Établissement · ${e.canton}`, title: e.name,
      text: `${e.name}, canton de ${e.canton}. ${e.definition} Financement : ${e.funding}. Pour un directeur adjoint : ${e.manager}`
    }));

    const annuaire = (D.DIRECTORY_ESTABLISHMENTS || []).map(d => ({
      id: `aud-dir-${d.id}`, cat: `Annuaire · ${d.canton}`, title: d.name,
      text: `${d.name}, à ${d.city}, canton de ${d.canton}. Domaine : ${d.domain}. ${d.summary} CCT : ${d.cct}. Postes à viser : ${(d.targetRoles || []).join(", ")}. Conseil : ${d.careerTip}`
    }));

    const fin = D.FINANCING || {};
    const financement = [
      ...(fin.emsThreeTiers || []).map((t, i) => ({
        id: `aud-fin-ems-${i}`, cat: "Financement EMS", title: t.tier,
        text: `${t.tier}. Payeur : ${t.payer}. Outil : ${t.tools}. ${t.details}`
      })),
      ...(fin.hospitalSystems || []).map((h, i) => ({
        id: `aud-fin-hop-${i}`, cat: "Tarification hôpital", title: h.code,
        text: `${h.code}, périmètre ${h.scope}. Clé de financement : ${h.split}. ${h.note}`
      })),
      ...(fin.efas ? [{
        id: "aud-fin-efas", cat: "Réforme EFAS", title: fin.efas.title,
        text: `${fin.efas.title}. ${fin.efas.timeline}. ${fin.efas.summary} ${fin.efas.formula} ${fin.efas.impact}`
      }] : []),
      ...(fin.lippiHandicap ? [{
        id: "aud-fin-lippi", cat: "Financement LIPPI", title: fin.lippiHandicap.title,
        text: `${fin.lippiHandicap.title}. ${fin.lippiHandicap.summary} ${(fin.lippiHandicap.points || []).join(" ")}`
      }] : []),
      ...(fin.threePillars || []).map((p, i) => ({
        id: `aud-fin-pil-${i}`, cat: "3 Piliers suisses", title: p.pillar,
        text: `${p.pillar}. ${p.role}. ${p.detail}`
      })),
      ...(fin.frontalierCompare || []).map((c, i) => ({
        id: `aud-fin-front-${i}`, cat: "Frontalier VD vs GE", title: c.criterion,
        text: `Frontalier, ${c.criterion}. Pour Vaud : ${c.vd}. Pour Genève : ${c.ge}`
      }))
    ];

    const R = D.RESTAURATION_DATA || {};
    const restauration = [
      ...(R.models || []).map(m => ({
        id: `aud-res-mod-${m.id}`, cat: "Modèle restauration", title: m.name,
        text: `${m.name}. Coût indicatif : ${m.costRange}. Vigilance directeur adjoint : ${m.daClauses}`
      })),
      ...(R.legalFramework || []).map((l, i) => ({
        id: `aud-res-law-${i}`, cat: "Droit alimentaire", title: `${l.code} — ${l.name}`,
        text: `${l.code}, ${l.name}. ${l.role}`
      })),
      ...(R.haccpPrinciples || []).map(p => ({
        id: `aud-res-hac-${p.num}`, cat: "HACCP", title: `Principe ${p.num} : ${p.title}`,
        text: `Principe HACCP numéro ${p.num}, ${p.title}. ${p.desc}`
      })),
      ...(R.temperatures || []).map(t => ({
        id: `aud-res-tmp-${t.id}`, cat: "Température OHyg", title: `${t.label} : ${t.value}`,
        text: `${t.label}. Seuil imposé : ${t.value}. ${t.detail}`
      })),
      ...(R.iddsiLevels || []).map(l => ({
        id: `aud-res-iddsi-${l.level}`, cat: "Standard IDDSI", title: `IDDSI niveau ${l.level} : ${l.name}`,
        text: `IDDSI niveau ${l.level}, ${l.type}, ${l.name}. Test terrain : ${l.test} Indication : ${l.indication} Erreur critique à éviter : ${l.trap}`
      })),
      ...(R.nutritionSpecials || []).map((n, i) => ({
        id: `aud-res-nut-${i}`, cat: "Nutrition & Crise", title: n.title,
        text: `${n.title}. ${n.detail}`
      })),
      ...(R.labelsAndManagement || []).map((l, i) => ({
        id: `aud-res-lab-${i}`, cat: "Labels & Ratios", title: l.title,
        text: `${l.title}. ${l.detail}`
      }))
    ];

    const metiers = [
      ...(D.JOBS || []).map(j => ({
        id: `aud-job-${j.id}`, cat: "Poste Direction / DA", title: j.name,
        text: `${j.name}, ${j.canton}. Niveau : ${j.level}. Salaire indicatif : ${j.salary}. ${j.placement} Diplôme : ${j.diploma}`
      })),
      ...(D.SUPPORT_JOBS || []).map(s => ({
        id: `aud-sup-${s.id}`, cat: `Métier support · ${s.family}`, title: s.name,
        text: `${s.name}. Rattachement : ${s.reportingTo}. Diplôme : ${s.diploma}. Missions : ${(s.missions || []).join(". ")}. Piège : ${s.traps}`
      })),
      ...(D.SUPPORT_MATRIX || []).map((m, i) => ({
        id: `aud-mat-${i}`, cat: "Scénario transversal", title: m.scenario,
        text: `Scénario : ${m.scenario}. Pilote : ${m.lead}. Acteurs : ${m.actors}. Risque majeur : ${m.keyRisk}`
      }))
    ];

    const fi = D.FORMEL_INFORMEL || {};
    const reunions = [
      ...(D.MEETINGS || []).map(m => ({
        id: `aud-meet-${m.id}`, cat: `Réunion · ${m.formality}`, title: m.name,
        text: `${m.name}, format ${m.formality}, fréquence ${m.frequency}. Objet : ${m.purpose}. Règle de procès-verbal : ${m.pvRule}. Vigilance : ${m.caution}`
      })),
      ...(fi.formalRules || []).map((r, i) => ({
        id: `aud-fi-f-${i}`, cat: "Règle formelle CH", title: r.title,
        text: `Règle formelle suisse : ${r.title}. ${r.detail}`
      })),
      ...(fi.informalLevers || []).map((r, i) => ({
        id: `aud-fi-i-${i}`, cat: "Levier informel CH", title: r.title,
        text: `Levier informel suisse : ${r.title}. ${r.detail}`
      })),
      ...(fi.frenchManagerTraps || []).map((t, i) => ({
        id: `aud-fi-t-${i}`, cat: "Piège manager FR", title: t.trap,
        text: `Piège à éviter : ${t.trap}. Posture attendue en Suisse : ${t.fix}`
      })),
      ...(fi.subtextDecoder || []).map(s => ({
        id: `aud-fi-s-${s.id}`, cat: `Sous-entendu · ${s.context}`, title: s.phrase,
        text: `Dans un contexte ${s.context}, quand on vous dit ${s.phrase}, cela veut vraiment dire : ${s.realMeaning}. Bonne réaction : ${s.goodReaction}`
      }))
    ];

    const qualite = [
      ...(D.QUALITY_TOOLS || []).map(q => ({
        id: `aud-q-${q.id}`, cat: `Qualité · ${q.canton}`, title: q.name,
        text: `${q.name}. ${q.role} Audit : ${q.howTo} Focus directeur adjoint : ${q.daFocus}`
      })),
      ...(D.ADVERSE_EVENTS?.levels || []).map(l => ({
        id: `aud-cirs-${l.level}`, cat: "CIRS", title: `CIRS niveau ${l.level} : ${l.title}`,
        text: `CIRS niveau ${l.level}, ${l.title}. Délai interne : ${l.deadline}. Déclarations externes : ${l.external}`
      })),
      ...(D.REX_GUIDE || []).map(r => ({
        id: `aud-rex-${r.step}`, cat: "Méthode REX", title: `Étape ${r.step} : ${r.title}`,
        text: `Retour d'expérience, étape ${r.step}, ${r.title}. ${r.detail}`
      })),
      ...(D.HEALTH_POLICY?.nationalLaws || []).map(l => ({
        id: `aud-law-${l.id}`, cat: `Loi · ${l.canton}`, title: `${l.title} (${l.year})`,
        text: `${l.title}, ${l.subtitle}. ${l.summary} Impact manager : ${l.managerImpact}`
      })),
      ...(D.DOCUMENTS || []).map(d => ({
        id: `aud-doc-${d.id}`, cat: "Document pilotage", title: d.name,
        text: `${d.name}, catégorie ${d.category}. ${d.purpose} Rythme : ${d.when}`
      })),
      ...(D.SOFTWARES || []).map(s => ({
        id: `aud-sw-${s.id}`, cat: "Logiciel suisse", title: s.name,
        text: `${s.name}, ${s.group}. ${s.desc}`
      }))
    ];

    const rhData = D.RH_DATA || {};
    const rh = [
      ...(rhData.coRules || []).map((r, i) => ({
        id: `aud-co-${i}`, cat: "Code des obligations / LTr", title: r.topic,
        text: `${r.topic}. ${r.rule}`
      })),
      ...(rhData.workCertificateCodes || []).map((c, i) => ({
        id: `aud-cert-${i}`, cat: "Certificat de travail codé", title: c.wording,
        text: `Formulation : ${c.wording}. Appréciation réelle : ${c.rating}. ${c.meaning}`
      })),
      ...(rhData.cctList || []).map((c, i) => ({
        id: `aud-cct-${i}`, cat: "CCT & Statut", title: c.name,
        text: `${c.name}. Horaire : ${c.hours}. Périmètre : ${c.scope}. ${c.highlights}`
      })),
      ...(rhData.faq || []).map((f, i) => ({
        id: `aud-faq-${i}`, cat: "FAQ RH Suisse", title: f.q,
        text: `Question : ${f.q}. Réponse : ${f.a}`
      })),
      ...(rhData.interviewQuestions || []).map((q, i) => ({
        id: `aud-int-${i}`, cat: "Question d'entretien", title: q.q,
        text: `Question d'entretien : ${q.q}. Stratégie gagnante : ${q.strat}`
      })),
      ...(rhData.plan306090 || []).map((p, i) => ({
        id: `aud-3060-${i}`, cat: "Plan 30/60/90 jours", title: p.phase,
        text: `${p.phase}. ${(p.points || []).join(". ")}`
      }))
    ];

    const glossaire = (D.GLOSSARY_TERMS || []).map(g => ({
      id: `aud-gl-${g.id}`, cat: `Glossaire · ${g.category}`, title: `${g.term} — ${g.full}`,
      text: `${g.term} : ${g.full}. ${g.definition} Équivalent en France : ${g.franceEquiv}.`
    }));

    const c25 = D.COURS_2541 || {};
    const poste2541 = [
      ...(c25.mch2Finance?.bridge || []).map((b, i) => ({
        id: `aud-2541-br-${i}`, cat: "Poste 2541 · MCH2", title: `${b.fr} vers ${b.ch}`,
        text: `En France, ${b.fr}. À l'État de Genève, ${b.ch}. ${b.detail}`
      })),
      ...(c25.mch2Finance?.classes || []).map((c, i) => ({
        id: `aud-2541-cls-${i}`, cat: "Plan comptable MCH2", title: `${c.cls} : ${c.name}`,
        text: `MCH2, ${c.cls}, ${c.name}. ${c.desc}`
      })),
      ...(c25.mch2Finance?.lgafPrinciples || []).map((p, i) => ({
        id: `aud-2541-lgaf-${i}`, cat: "Loi LGAF (GE)", title: p.title,
        text: `Principe LGAF : ${p.title}. ${p.detail}`
      })),
      ...(c25.budgetControl?.coreFormulas || []).map((f, i) => ({
        id: `aud-2541-bud-${i}`, cat: "Contrôle budgétaire", title: f.name,
        text: `Formule ${f.name} : ${f.formula}. ${f.note}`
      })),
      ...(c25.sciAndProcesses?.cosoComponents || []).map(c => ({
        id: `aud-2541-coso-${c.num}`, cat: "SCI / COSO", title: `Composante ${c.num} : ${c.name}`,
        text: `Contrôle interne COSO, composante ${c.num}, ${c.name}. ${c.detail}`
      })),
      ...(c25.sciAndProcesses?.aimpThresholds || []).map((a, i) => ({
        id: `aud-2541-aimp-${i}`, cat: "Marchés publics AIMP", title: a.proc,
        text: `Marché public AIMP, ${a.proc}. Fournitures : ${a.goods}. Services : ${a.services}. ${a.rule}`
      })),
      ...(c25.ocejAndSi?.core4 || []).map(s => ({
        id: `aud-2541-srv-${s.code}`, cat: "OCEJ · Périmètre 2541", title: `${s.code} — ${s.name}`,
        text: `${s.code}, ${s.name}. Mission : ${s.mission} Focus financier : ${s.financeFocus}`
      })),
      ...(c25.ocejAndSi?.siAndSupport || []).map((s, i) => ({
        id: `aud-2541-si-${i}`, cat: "SI & Support DIP", title: s.actor,
        text: `${s.actor}, ${s.full}. ${s.role}`
      })),
      ...(c25.publicRhAndInterview?.publicLaw || []).map((l, i) => ({
        id: `aud-2541-law-${i}`, cat: "Droit public GE", title: l.law,
        text: `${l.law}, ${l.title}. ${l.detail}`
      })),
      ...(c25.publicRhAndInterview?.interviewQuestions || []).map((q, i) => ({
        id: `aud-2541-q-${i}`, cat: "Entretien Jury 2541", title: q.q,
        text: `Question jury DIP DGOCEJ : ${q.q}. Stratégie : ${q.strat}`
      })),
      ...(c25.day1Kit?.roadmap306090 || []).map((st, i) => ({
        id: `aud-2541-d1-${i}`, cat: "Kit Day 1 · 30/60/90j", title: `${st.phase} : ${st.title}`,
        text: `Plan Day 1, ${st.phase}, ${st.title}. ${st.goals.join(" ")} Livrable attendu : ${st.deliverable}`
      })),
      ...(c25.day1Kit?.sapPlaybook?.concepts || []).map((c, i) => ({
        id: `aud-2541-sap-${i}`, cat: "Kit Day 1 · SAP État", title: `${c.code} — ${c.name}`,
        text: `SAP secteur public, ${c.code}, ${c.name}. ${c.role}`
      })),
      ...(c25.day1Kit?.crisisScenarios || []).map((cr, i) => ({
        id: `aud-2541-cr-${i}`, cat: "Kit Day 1 · Crises", title: `${cr.service} — ${cr.title}`,
        text: `Scénario de crise Day 1, ${cr.service} : ${cr.title}. ${cr.situation} Réflexes : ${cr.reflexes.join(" ")} Erreur à éviter : ${cr.fatalMistake}`
      }))
    ];

    const emsM = D.COURS_EMS_MANDEMENT || {};
    const posteEmsMandement = [
      ...(emsM.smqCourse?.bridge || []).map((b, i) => ({
        id: `aud-ems-br-${i}`, cat: "EMS Mandement · SMQ", title: `${b.fr} vers ${b.ch}`,
        text: `En France, ${b.fr}. En EMS genevois, ${b.ch}. ${b.detail}`
      })),
      ...(emsM.smqCourse?.auditSteps || []).map(st => ({
        id: `aud-ems-aud-${st.num}`, cat: "Audit ISO 19011", title: `Étape ${st.num} : ${st.title}`,
        text: `Audit interne EMS, étape ${st.num}, ${st.title}. ${st.detail}`
      })),
      ...(emsM.accueilCctCourse?.threeTiers || []).map((t, i) => ({
        id: `aud-ems-t-${i}`, cat: "Financement 3 étages", title: t.tier,
        text: `${t.tier}. Payeur : ${t.who}. ${t.detail}`
      })),
      ...(emsM.accueilCctCourse?.cctRules || []).map((r, i) => ({
        id: `aud-ems-cct-${i}`, cat: "CCT FEGEMS / CO", title: r.rule,
        text: `${r.rule}. ${r.detail}`
      })),
      ...(emsM.day1Ems?.roadmap306090 || []).map((st, i) => ({
        id: `aud-ems-d1-${i}`, cat: "Kit Day 1 · 3 Sites", title: `${st.phase} : ${st.title}`,
        text: `Plan Day 1 EMS du Mandement, ${st.phase}, ${st.title}. ${st.goals.join(" ")} Livrable : ${st.deliverable}`
      })),
      ...(emsM.day1Ems?.crisisScenarios || []).map((cr, i) => ({
        id: `aud-ems-cr-${i}`, cat: "Crises terrain EMS", title: `${cr.site} — ${cr.title}`,
        text: `Crise EMS, ${cr.site} : ${cr.title}. ${cr.situation} Réflexes : ${cr.reflexes.join(" ")} Erreur à éviter : ${cr.fatalMistake}`
      })),
      ...(emsM.interviewAndQuiz?.questions || []).map((q, i) => ({
        id: `aud-ems-q-${i}`, cat: "Entretien DG EMS", title: q.q,
        text: `Question entretien Les EMS du Mandement : ${q.q}. Stratégie : ${q.strat}`
      }))
    ];

    const all = [
      ...posteEmsMandement, ...poste2541, ...bridge, ...restauration, ...reunions, ...financement, ...metiers,
      ...rh, ...qualite, ...etablissements, ...glossaire, ...annuaire
    ];

    return [
      { id: "all", label: "Mix complet de l'application", desc: "Toutes les notions enchaînées pour une immersion totale", accent: "#2dd4bf", tracks: all },
      { id: "poste-ems-mandement", label: "Poste FEGEMS · EMS Mandement", desc: "SMQ, audits internes, 3 étages, CCT, Kit Day 1 & entretien DG", accent: "#a78bfa", tracks: posteEmsMandement },
      { id: "poste-2541", label: "Cours Poste 2541 · Finances GE", desc: "MCH2, LGAF, contrôle budgétaire, SCI, AIMP, OCEJ & LPAC", accent: "#ef4444", tracks: poste2541 },
      { id: "bridge", label: "Pont France → Suisse (24)", desc: "Les 24 réflexes immédiats à ancrer", accent: "#f97316", tracks: bridge },
      { id: "restauration", label: "Restauration, HACCP & IDDSI", desc: "LDAl, SCAV/OFCO, températures & textures 0–7", accent: "#fb7185", tracks: restauration },
      { id: "reunions", label: "Réunions, Formel & Sous-entendus", desc: "22 instances, 12 pièges FR & 14 sous-entendus romands", accent: "#38bdf8", tracks: reunions },
      { id: "financement", label: "Financement, EFAS & Frontalier", desc: "3 étages EMS, SwissDRG, LIPPI, 3 piliers", accent: "#fbbf24", tracks: financement },
      { id: "metiers", label: "Direction & 19 Métiers support", desc: "Postes cibles, diplômes, KPIs & 8 scénarios", accent: "#a78bfa", tracks: metiers },
      { id: "rh", label: "RH, CO, CCT & Entretien", desc: "Certificat codé, FAQ RH & 20 questions clés", accent: "#10b981", tracks: rh },
      { id: "qualite", label: "Qualité, CIRS, Lois & Logiciels", desc: "SQS, Qualivista, REX, 12 lois, 20 docs, 16 outils", accent: "#60a5fa", tracks: qualite },
      { id: "etablissements", label: "Établissements VD & GE (22)", desc: "Structures, financement & rôle manager", accent: "#34d399", tracks: etablissements },
      { id: "glossaire", label: "Glossaire FR ↔ CH (160)", desc: "Tous les sigles et helvétismes romands", accent: "#f472b6", tracks: glossaire },
      { id: "annuaire", label: "Annuaire VD & GE (64)", desc: "Établissements réels, CCT & conseils d'approche", accent: "#f59e0b", tracks: annuaire }
    ];
  }

  function getActivePlaylist() {
    const pls = buildPlaylists();
    return pls.find(p => p.id === state.pos.playlistId) || pls[0];
  }
  function ensureOrder(pl) {
    if (state.order.length === pl.tracks.length) return state.order;
    state.order = pl.tracks.map((_, i) => i);
    if (state.prefs.shuffle) {
      for (let i = state.order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
      }
    }
    return state.order;
  }
  function getCurrentTrack() {
    if (state.customTrack) return state.customTrack;
    const pl = getActivePlaylist();
    const ord = ensureOrder(pl);
    const idx = Math.min(Math.max(0, state.pos.index || 0), Math.max(0, ord.length - 1));
    state.pos.index = idx;
    return pl.tracks[ord[idx]] || null;
  }

  /* ======================== VOIX (WEB SPEECH API) ======================== */
  function loadVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { state.voices = []; return; }
    const all = window.speechSynthesis.getVoices() || [];
    const fr = all.filter(v => /^fr/i.test(v.lang || ""));
    fr.sort((a, b) => {
      const score = v => (/fr-ch/i.test(v.lang) ? 4 : 0) + (/natural|online|google|denise|henri|vivienne/i.test(v.name) ? 2 : 0) + (/fr-fr/i.test(v.lang) ? 1 : 0);
      return score(b) - score(a);
    });
    state.voices = fr;
    if (!state.prefs.voiceURI && fr[0]) {
      state.prefs.voiceURI = fr[0].voiceURI;
    }
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", () => {
      loadVoices();
      const sel = document.getElementById("audio-voice-select");
      if (sel) sel.innerHTML = voiceOptionsHtml();
    });
  }
  function pickVoice() {
    if (!state.voices.length) loadVoices();
    return state.voices.find(v => v.voiceURI === state.prefs.voiceURI) || state.voices[0] || null;
  }
  function voiceOptionsHtml() {
    if (!state.voices.length) return `<option value="">Voix système par défaut (FR)</option>`;
    return state.voices.map(v => `<option value="${cfg.esc(v.voiceURI)}"${v.voiceURI === state.prefs.voiceURI ? " selected" : ""}>${cfg.esc(v.name)} (${cfg.esc(v.lang)})</option>`).join("");
  }

  /* ======================== AMBIANCE WEB AUDIO API ======================== */
  function stopAmbient() {
    state.ambientNodes.forEach(n => {
      try { n.stop?.(); } catch { /* ignore */ }
      try { n.disconnect?.(); } catch { /* ignore */ }
    });
    state.ambientNodes = [];
    if (state.ambientGain) {
      try { state.ambientGain.disconnect(); } catch { /* ignore */ }
      state.ambientGain = null;
    }
  }
  function startAmbient(type = state.prefs.ambient) {
    stopAmbient();
    if (!type || type === "none" || typeof window === "undefined") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});
      const ctx = state.audioCtx;
      const gain = ctx.createGain();
      const vol = Math.max(0, Math.min(0.4, Number(state.prefs.ambientVol) || 0.14));
      state.timerBaseAmbientVol = vol;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 1.5);
      gain.connect(ctx.destination);
      state.ambientGain = gain;

      if (type === "drone") {
        [110, 164.81].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const f = ctx.createBiquadFilter();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          f.type = "lowpass"; f.frequency.value = 280;
          g.gain.value = i === 0 ? 0.45 : 0.25;
          osc.connect(f); f.connect(g); g.connect(gain);
          osc.start();
          state.ambientNodes.push(osc, f, g);
        });
      } else {
        // Bruit rose synthétisé pour pluie douce ou vagues du Lac Léman
        const len = ctx.sampleRate * 4;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          data[i] = (b0 + b1 + b2 + w * 0.02) * 1.1;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = type === "rain" ? 780 : 420;
        src.connect(filter);
        if (type === "lake") {
          const waveGain = ctx.createGain();
          waveGain.gain.value = 0.55;
          const lfo = ctx.createOscillator();
          const lfoDepth = ctx.createGain();
          lfo.frequency.value = 0.11; // vagues lentes (~9 s)
          lfoDepth.gain.value = 0.35;
          lfo.connect(lfoDepth); lfoDepth.connect(waveGain.gain);
          filter.connect(waveGain); waveGain.connect(gain);
          lfo.start();
          state.ambientNodes.push(lfo, lfoDepth, waveGain);
        } else {
          filter.connect(gain);
        }
        src.start();
        state.ambientNodes.push(src, filter);
      }
    } catch { /* ignore Web Audio errors */ }
  }
  function updateAmbientVolume(vol) {
    if (state.ambientGain && state.audioCtx) {
      state.ambientGain.gain.setTargetAtTime(Math.max(0.0001, vol), state.audioCtx.currentTime, 0.25);
    }
  }

  /* ======================== WAKE LOCK ======================== */
  async function requestWakeLock() {
    try {
      if ("wakeLock" in navigator && !state.wakeLock) {
        state.wakeLock = await navigator.wakeLock.request("screen");
        state.wakeLock.addEventListener?.("release", () => { state.wakeLock = null; });
      }
    } catch { /* ignore */ }
  }
  function releaseWakeLock() {
    try { state.wakeLock?.release?.(); } catch { /* ignore */ }
    state.wakeLock = null;
  }

  /* ======================== MINUTERIE SOMMEIL ======================== */
  function clearTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = 0;
    state.timerEndAt = 0;
  }
  function startTimerIfNeeded() {
    clearTimer();
    const mins = Number(state.prefs.timerMin) || 0;
    if (mins <= 0) return;
    state.timerEndAt = Date.now() + mins * 60000;
    state.timerBaseAmbientVol = Number(state.prefs.ambientVol) || 0.14;
    state.timerInterval = setInterval(() => {
      const rem = state.timerEndAt - Date.now();
      if (rem <= 0) {
        stopPlayback(true);
        cfg.onToast("Minuterie sommeil terminée. Bonne nuit 🌙");
        return;
      }
      // Fade-out progressif sur les 30 dernières secondes
      if (rem < 30000) {
        const ratio = Math.max(0.05, rem / 30000);
        updateAmbientVolume(state.timerBaseAmbientVol * ratio);
      }
      syncFloatingUI();
    }, 1000);
  }
  function formatTimerRemaining() {
    if (!state.timerEndAt) return state.prefs.timerMin > 0 ? `${state.prefs.timerMin} min` : "Illimité";
    const sec = Math.max(0, Math.ceil((state.timerEndAt - Date.now()) / 1000));
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /* ======================== LECTURE SÉQUENTIELLE ======================== */
  function speakTrack(track) {
    if (!track || typeof window === "undefined" || !("speechSynthesis" in window)) {
      cfg.onToast("Synthèse vocale non prise en charge sur ce navigateur.");
      return;
    }
    const token = ++state.playToken;
    clearTimeout(state.pauseTimer);
    window.speechSynthesis.cancel();

    const chunks = splitIntoChunks(`${track.cat ? track.cat + ". " : ""}${track.text}`);
    if (!chunks.length) { nextTrack(); return; }

    const voice = pickVoice();
    let idx = 0;

    const speakChunk = () => {
      if (token !== state.playToken || !state.playing) return;
      if (idx >= chunks.length) {
        if (!state.customTrack && state.prefs.repeat2x && state.currentRepeat === 0) {
          state.currentRepeat = 1;
          state.pauseTimer = setTimeout(() => {
            if (token === state.playToken && state.playing) speakTrack(track);
          }, 1200);
          return;
        }
        state.currentRepeat = 0;
        if (state.customTrack) {
          state.customTrack = null;
          stopPlayback(false);
          return;
        }
        const delayMs = Math.max(500, (Number(state.prefs.pauseSec) || 2) * 1000);
        state.pauseTimer = setTimeout(() => {
          if (token === state.playToken && state.playing) nextTrack();
        }, delayMs);
        return;
      }

      const utter = new SpeechSynthesisUtterance(chunks[idx++]);
      utter.lang = voice?.lang || "fr-FR";
      if (voice) utter.voice = voice;
      utter.rate = Math.max(0.6, Math.min(1.4, Number(state.prefs.rate) || 0.84));
      utter.pitch = Math.max(0.7, Math.min(1.2, Number(state.prefs.pitch) || 0.94));
      // Fade-out voix si minuteur < 30 s
      let vol = Math.max(0.1, Math.min(1, Number(state.prefs.volume) || 0.9));
      if (state.timerEndAt) {
        const rem = state.timerEndAt - Date.now();
        if (rem < 30000) vol *= Math.max(0.1, rem / 30000);
      }
      utter.volume = vol;
      utter.onend = () => { if (token === state.playToken) speakChunk(); };
      utter.onerror = () => { if (token === state.playToken && state.playing) speakChunk(); };
      window.speechSynthesis.speak(utter);
    };

    speakChunk();
    syncFloatingUI();
    syncNowPlayingInPage();
  }

  function startPlayback() {
    state.customTrack = null;
    state.playing = true;
    state.paused = false;
    state.currentRepeat = 0;
    if (!state.timerEndAt) startTimerIfNeeded();
    if (state.prefs.ambient !== "none") startAmbient(state.prefs.ambient);
    requestWakeLock();
    const t = getCurrentTrack();
    speakTrack(t);
    syncFloatingUI();
  }
  function togglePlay() {
    if (!state.playing) { startPlayback(); return; }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (state.paused) {
        state.paused = false;
        window.speechSynthesis.resume();
        if (state.prefs.ambient !== "none") startAmbient(state.prefs.ambient);
      } else {
        state.paused = true;
        window.speechSynthesis.pause();
        stopAmbient();
      }
    }
    syncFloatingUI();
    syncNowPlayingInPage();
  }
  function stopPlayback(closeSleep = false) {
    state.playToken++;
    clearTimeout(state.pauseTimer);
    clearTimer();
    state.playing = false;
    state.paused = false;
    state.customTrack = null;
    state.currentRepeat = 0;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    stopAmbient();
    releaseWakeLock();
    if (closeSleep) state.sleepOpen = false;
    syncFloatingUI();
    syncNowPlayingInPage();
  }
  function nextTrack() {
    state.customTrack = null;
    const pl = getActivePlaylist();
    const ord = ensureOrder(pl);
    if (!ord.length) return;
    if (state.pos.index + 1 < ord.length) state.pos.index += 1;
    else if (state.prefs.loop) state.pos.index = 0;
    else { stopPlayback(false); cfg.onToast("Fin de la playlist atteinte."); return; }
    state.currentRepeat = 0;
    savePos();
    if (state.playing) speakTrack(getCurrentTrack());
    else { syncFloatingUI(); syncNowPlayingInPage(); }
  }
  function prevTrack() {
    state.customTrack = null;
    state.pos.index = Math.max(0, (state.pos.index || 0) - 1);
    state.currentRepeat = 0;
    savePos();
    if (state.playing) speakTrack(getCurrentTrack());
    else { syncFloatingUI(); syncNowPlayingInPage(); }
  }
  function speakCustom(title, text) {
    state.customTrack = { id: "custom", cat: "Lecture de fiche", title: title || "Fiche", text: text || "" };
    state.playing = true;
    state.paused = false;
    speakTrack(state.customTrack);
    cfg.onToast("Lecture audio lancée 🎧");
  }

  /* ======================== RENDU MINI-BARRE & ÉCRAN NUIT ======================== */
  function syncFloatingUI() {
    const bar = document.getElementById("audio-mini-bar");
    const sleep = document.getElementById("sleep-screen");
    const track = getCurrentTrack();
    const timerTxt = formatTimerRemaining();

    if (bar) {
      if (!state.playing || state.sleepOpen) {
        bar.hidden = true;
      } else {
        bar.hidden = false;
        bar.innerHTML = `<div class="audio-mini-info" data-nav="audio" role="button" tabindex="0">
          <span class="audio-mini-dot"></span>
          <div>
            <strong>${cfg.esc(track?.title || "Audio actif")}</strong>
            <small>${cfg.esc(track?.cat || "")} · Minuteur ${cfg.esc(timerTxt)}</small>
          </div>
        </div>
        <div class="audio-mini-actions">
          <button type="button" class="button subtle" data-audio-action="prev" aria-label="Précédent">⏮</button>
          <button type="button" class="button primary" data-audio-action="toggle" aria-label="Pause / Lecture">${state.paused ? "▶" : "⏸"}</button>
          <button type="button" class="button subtle" data-audio-action="next" aria-label="Suivant">⏭</button>
          <button type="button" class="button subtle" data-audio-action="open-sleep" aria-label="Écran nuit">🌙</button>
          <button type="button" class="button subtle" data-audio-action="stop" aria-label="Arrêter">✕</button>
        </div>`;
      }
    }

    if (sleep) {
      if (!state.sleepOpen) {
        sleep.hidden = true;
      } else {
        sleep.hidden = false;
        sleep.innerHTML = `<div class="sleep-inner">
          <div class="sleep-top">
            <span>MODE ÉCRAN NUIT · ANTI-LUMIÈRE BLEUE</span>
            <button type="button" class="sleep-btn" data-audio-action="close-sleep">Fermer ✕</button>
          </div>
          <div class="sleep-timer-big">${cfg.esc(timerTxt)}</div>
          <div class="sleep-cat">${cfg.esc(track?.cat || "")}</div>
          <h2 class="sleep-title">${cfg.esc(track?.title || "Prêt à démarrer")}</h2>
          <p class="sleep-text">${cfg.esc(cleanForSpeech(track?.text || ""))}</p>
          <div class="sleep-controls">
            <button type="button" class="sleep-btn" data-audio-action="prev">⏮ Préc.</button>
            <button type="button" class="sleep-btn is-main" data-audio-action="toggle">${state.playing && !state.paused ? "⏸ Pause" : "▶ Lire"}</button>
            <button type="button" class="sleep-btn" data-audio-action="next">Suiv. ⏭</button>
          </div>
          <button type="button" class="sleep-btn" data-audio-action="stop" style="margin-top:16px">Arrêter &amp; quitter</button>
        </div>`;
      }
    }
  }

  function syncNowPlayingInPage() {
    const np = document.getElementById("audio-now-playing");
    const btn = document.getElementById("audio-main-play");
    const tm = document.getElementById("audio-timer-badge");
    const track = getCurrentTrack();
    const pl = getActivePlaylist();
    if (np) {
      np.innerHTML = `<span class="tag mint">${cfg.esc(track?.cat || pl.label)}</span>
        <span class="tag sky">${state.pos.index + 1} / ${pl.tracks.length}</span>
        <h2>${cfg.esc(track?.title || "Sélectionnez une playlist")}</h2>
        <p>${cfg.esc(cleanForSpeech(track?.text || ""))}</p>`;
    }
    if (btn) btn.innerHTML = state.playing && !state.paused ? "⏸ Pause" : "▶ Écouter";
    if (tm) tm.textContent = formatTimerRemaining();
    document.querySelectorAll(".audio-queue-item").forEach(el => {
      el.classList.toggle("is-active", Number(el.dataset.audioIdx) === state.pos.index && !state.customTrack);
    });
  }

  /* ======================== PAGE #AUDIO ======================== */
  function renderPage() {
    const pls = buildPlaylists();
    const activePl = getActivePlaylist();
    const ord = ensureOrder(activePl);
    const track = getCurrentTrack();
    const supported = typeof window !== "undefined" && "speechSynthesis" in window;
    const esc = cfg.esc;
    const totalUnique = pls.find(p => p.id === "all")?.tracks.length || 0;

    return `<section class="page" aria-labelledby="audio-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">APPRENTISSAGE PASSIF &amp; MODE SOMMEIL · ${totalUnique} NOTIONS AUDIO</span>
          <h1 id="audio-title">Audio &amp; <span class="text-gradient">Mode Sommeil.</span></h1>
          <p class="lede">Écoutez l'intégralité de l'application (VD &amp; GE, restauration, IDDSI, métiers support, réunions, RH, glossaire, annuaire) avec voix douce, ambiance pluie ou lac Léman et extinction automatique.</p>
        </div>
        <div class="head-actions">
          <button type="button" class="button primary" data-audio-action="open-sleep">🌙 Mode Écran Nuit</button>
        </div>
      </div>

      ${!supported ? `<div class="notice">${cfg.icon("info", 18)}<span><strong>Synthèse vocale non détectée</strong> dans ce navigateur. Essayez Chrome, Edge ou Safari pour activer la lecture audio.</span></div>` : ""}

      <div class="audio-player-card glass-panel">
        <div class="audio-presets">
          <button type="button" class="pill${state.prefs.preset === "sleep" ? " is-selected" : ""}" data-audio-action="preset" data-preset="sleep">🌙 Préréglage Sommeil (0.84× · doux)</button>
          <button type="button" class="pill${state.prefs.preset === "active" ? " is-selected" : ""}" data-audio-action="preset" data-preset="active">🎧 Préréglage Trajet / Actif (1.0×)</button>
          <span class="tag gold" style="margin-left:auto">Minuteur : <strong id="audio-timer-badge">${esc(formatTimerRemaining())}</strong></span>
        </div>

        <div class="audio-now-playing" id="audio-now-playing">
          <span class="tag mint">${esc(track?.cat || activePl.label)}</span>
          <span class="tag sky">${state.pos.index + 1} / ${activePl.tracks.length}</span>
          <h2>${esc(track?.title || activePl.label)}</h2>
          <p>${esc(cleanForSpeech(track?.text || ""))}</p>
        </div>

        <div class="audio-controls-row">
          <button type="button" class="button subtle" data-audio-action="prev">⏮ Précédent</button>
          <button type="button" class="button primary audio-play-btn" id="audio-main-play" data-audio-action="toggle">${state.playing && !state.paused ? "⏸ Pause" : "▶ Écouter"}</button>
          <button type="button" class="button subtle" data-audio-action="next">Suivant ⏭</button>
          <button type="button" class="button subtle" data-audio-action="stop">⏹ Arrêter</button>
        </div>

        <div class="audio-settings-grid">
          <label class="calc-field">Voix française
            <select class="form-control" id="audio-voice-select">${voiceOptionsHtml()}</select>
          </label>
          <label class="calc-field">Minuterie sommeil
            <select class="form-control" id="audio-timer-select">
              ${[0, 15, 30, 45, 60, 90].map(m => `<option value="${m}"${Number(state.prefs.timerMin) === m ? " selected" : ""}>${m === 0 ? "Illimité" : `${m} minutes`}</option>`).join("")}
            </select>
          </label>
          <label class="calc-field">Ambiance sonore (Web Audio)
            <select class="form-control" id="audio-ambient-select">
              <option value="none"${state.prefs.ambient === "none" ? " selected" : ""}>Aucune</option>
              <option value="rain"${state.prefs.ambient === "rain" ? " selected" : ""}>Pluie douce nocturne</option>
              <option value="lake"${state.prefs.ambient === "lake" ? " selected" : ""}>Vagues du Lac Léman</option>
              <option value="drone"${state.prefs.ambient === "drone" ? " selected" : ""}>Nappe ambiante chaude</option>
            </select>
          </label>
          <label class="calc-field">Volume ambiance (<span id="audio-amb-val">${Math.round(state.prefs.ambientVol * 100)}</span> %)
            <input type="range" id="audio-amb-vol" min="0" max="0.4" step="0.02" value="${state.prefs.ambientVol}">
          </label>
          <label class="calc-field">Vitesse voix (<span id="audio-rate-val">${Number(state.prefs.rate).toFixed(2)}</span>×)
            <input type="range" id="audio-rate" min="0.65" max="1.35" step="0.02" value="${state.prefs.rate}">
          </label>
          <label class="calc-field">Pause entre notions (<span id="audio-pause-val">${Number(state.prefs.pauseSec).toFixed(1)}</span> s)
            <input type="range" id="audio-pause" min="0.5" max="5" step="0.5" value="${state.prefs.pauseSec}">
          </label>
          <label class="calc-field">Tonalité (<span id="audio-pitch-val">${Number(state.prefs.pitch).toFixed(2)}</span>)
            <input type="range" id="audio-pitch" min="0.75" max="1.15" step="0.02" value="${state.prefs.pitch}">
          </label>
          <label class="calc-field">Volume voix (<span id="audio-vol-val">${Math.round(state.prefs.volume * 100)}</span> %)
            <input type="range" id="audio-vol" min="0.1" max="1" step="0.05" value="${state.prefs.volume}">
          </label>
        </div>

        <div class="audio-toggles">
          <label class="roadmap-task" style="padding:7px 12px"><input type="checkbox" id="audio-repeat2x" ${state.prefs.repeat2x ? "checked" : ""}><span>Répéter chaque notion ×2 (ancrage sommeil)</span></label>
          <label class="roadmap-task" style="padding:7px 12px"><input type="checkbox" id="audio-shuffle" ${state.prefs.shuffle ? "checked" : ""}><span>Ordre aléatoire</span></label>
          <label class="roadmap-task" style="padding:7px 12px"><input type="checkbox" id="audio-loop" ${state.prefs.loop ? "checked" : ""}><span>Boucler la playlist</span></label>
        </div>
      </div>

      <div class="section-block">
        <div class="section-title-row"><div><h2>Choisir une playlist (${pls.length})</h2><p>Tout le contenu de Mosaïque Suisse découpé en pistes digestes.</p></div></div>
        <div class="audio-playlist-grid">
          ${pls.map(p => `<button type="button" class="audio-playlist-btn${p.id === activePl.id ? " is-active" : ""}" style="--pl-accent:${p.accent}" data-audio-action="playlist" data-playlist="${esc(p.id)}">
            <strong>${esc(p.label)}</strong>
            <small>${esc(p.desc)}</small>
            <span class="tag sky" style="align-self:flex-start;margin-top:4px">${p.tracks.length} pistes</span>
          </button>`).join("")}
        </div>
      </div>

      <div class="section-block">
        <div class="section-title-row"><div><h2>File d'attente : ${esc(activePl.label)}</h2><p>Cliquez sur n'importe quelle notion pour lancer la lecture à partir de ce point (${activePl.tracks.length} pistes).</p></div></div>
        <div class="audio-queue">
          ${ord.slice(0, 80).map((realIdx, posIdx) => {
            const t = activePl.tracks[realIdx];
            return `<button type="button" class="audio-queue-item${posIdx === state.pos.index && !state.customTrack ? " is-active" : ""}" data-audio-action="jump" data-audio-idx="${posIdx}">
              <span class="q-num">${posIdx + 1}</span>
              <div><strong>${esc(t.title)}</strong><small>${esc(t.cat)}</small></div>
            </button>`;
          }).join("")}
          ${ord.length > 80 ? `<p class="small-note" style="padding:10px">… et ${ord.length - 80} autres pistes dans cette playlist (toutes seront lues automatiquement en continu).</p>` : ""}
        </div>
      </div>
    </section>`;
  }

  /* ======================== ÉVÉNEMENTS AUTO-CONTENUS ======================== */
  if (typeof document !== "undefined") {
    document.addEventListener("click", e => {
      const btn = e.target.closest("[data-audio-action]");
      if (!btn) return;
      const act = btn.dataset.audioAction;
      if (act === "toggle") togglePlay();
      else if (act === "stop") stopPlayback(true);
      else if (act === "next") nextTrack();
      else if (act === "prev") prevTrack();
      else if (act === "open-sleep") {
        state.sleepOpen = true;
        if (!state.playing) startPlayback();
        else syncFloatingUI();
      }
      else if (act === "close-sleep") {
        state.sleepOpen = false;
        syncFloatingUI();
      }
      else if (act === "preset") {
        const p = btn.dataset.preset;
        state.prefs.preset = p;
        if (p === "sleep") { state.prefs.rate = 0.84; state.prefs.pitch = 0.94; state.prefs.pauseSec = 2.5; state.prefs.repeat2x = true; }
        else { state.prefs.rate = 1.0; state.prefs.pitch = 1.0; state.prefs.pauseSec = 0.9; state.prefs.repeat2x = false; }
        savePrefs();
        cfg.onRenderPage();
      }
      else if (act === "playlist") {
        state.pos.playlistId = btn.dataset.playlist;
        state.pos.index = 0;
        state.order = [];
        state.currentRepeat = 0;
        state.customTrack = null;
        savePos();
        if (state.playing) speakTrack(getCurrentTrack());
        cfg.onRenderPage();
      }
      else if (act === "jump") {
        state.pos.index = Number(btn.dataset.audioIdx) || 0;
        state.currentRepeat = 0;
        state.customTrack = null;
        savePos();
        startPlayback();
      }
    });

    document.addEventListener("input", e => {
      const id = e.target.id;
      if (id === "audio-rate") { state.prefs.rate = Number(e.target.value); const el = document.getElementById("audio-rate-val"); if (el) el.textContent = state.prefs.rate.toFixed(2); savePrefs(); }
      else if (id === "audio-pause") { state.prefs.pauseSec = Number(e.target.value); const el = document.getElementById("audio-pause-val"); if (el) el.textContent = state.prefs.pauseSec.toFixed(1); savePrefs(); }
      else if (id === "audio-pitch") { state.prefs.pitch = Number(e.target.value); const el = document.getElementById("audio-pitch-val"); if (el) el.textContent = state.prefs.pitch.toFixed(2); savePrefs(); }
      else if (id === "audio-vol") { state.prefs.volume = Number(e.target.value); const el = document.getElementById("audio-vol-val"); if (el) el.textContent = Math.round(state.prefs.volume * 100); savePrefs(); }
      else if (id === "audio-amb-vol") { state.prefs.ambientVol = Number(e.target.value); state.timerBaseAmbientVol = state.prefs.ambientVol; const el = document.getElementById("audio-amb-val"); if (el) el.textContent = Math.round(state.prefs.ambientVol * 100); updateAmbientVolume(state.prefs.ambientVol); savePrefs(); }
    });

    document.addEventListener("change", e => {
      const id = e.target.id;
      if (id === "audio-voice-select") { state.prefs.voiceURI = e.target.value; savePrefs(); }
      else if (id === "audio-timer-select") { state.prefs.timerMin = Number(e.target.value); savePrefs(); if (state.playing) startTimerIfNeeded(); syncFloatingUI(); syncNowPlayingInPage(); }
      else if (id === "audio-ambient-select") { state.prefs.ambient = e.target.value; savePrefs(); if (state.playing && !state.paused) startAmbient(state.prefs.ambient); }
      else if (id === "audio-repeat2x") { state.prefs.repeat2x = e.target.checked; savePrefs(); }
      else if (id === "audio-shuffle") { state.prefs.shuffle = e.target.checked; state.order = []; savePrefs(); cfg.onRenderPage(); }
      else if (id === "audio-loop") { state.prefs.loop = e.target.checked; savePrefs(); }
    });
  }

  window.SUISSE_AUDIO = {
    configure(options) { cfg = { ...cfg, ...options }; },
    cleanForSpeech,
    splitIntoChunks,
    buildPlaylists,
    renderPage,
    speakCustom,
    stopPlayback,
    syncFloatingUI
  };
})();
