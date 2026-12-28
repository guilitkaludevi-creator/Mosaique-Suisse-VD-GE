/* ==========================================================================
   Mosaïque Suisse · VD & GE — Données centrales (core.js)
   Sources officielles CH/VD/GE, Navigation, Feuille de route 9 mois,
   Passerelle terminologique France → Suisse, Carte 3D des interactions.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const SOURCES = {
    ofsp: { label: "OFSP · Office fédéral de la santé publique", url: "https://www.bag.admin.ch/bag/fr/home.html" },
    ofas: { label: "OFAS · Office fédéral des assurances sociales", url: "https://www.bsv.admin.ch/bsv/fr/home.html" },
    osav: { label: "OSAV · Sécurité alimentaire et affaires vétérinaires", url: "https://www.blv.admin.ch/blv/fr/home.html" },
    lamal: { label: "Fedlex · Loi fédérale sur l'assurance-maladie (LAMal)", url: "https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/fr" },
    opas: { label: "Fedlex · Ordonnance sur les prestations (OPAS)", url: "https://www.fedlex.admin.ch/eli/cc/1995/4964_4964_4964/fr" },
    lippi: { label: "Fedlex · Loi fédérale institutions handicapées (LIPPI)", url: "https://www.fedlex.admin.ch/eli/cc/2007/808/fr" },
    co: { label: "Fedlex · Code des obligations (CO art. 319–362)", url: "https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr" },
    ltr: { label: "Fedlex · Loi fédérale sur le travail (LTr)", url: "https://www.fedlex.admin.ch/eli/cc/1966/57_57_57/fr" },
    nlpd: { label: "Fedlex · Loi sur la protection des données (nLPD)", url: "https://www.fedlex.admin.ch/eli/cc/2022/491/fr" },
    ldal: { label: "Fedlex · Loi sur les denrées alimentaires (LDAl)", url: "https://www.fedlex.admin.ch/eli/cc/2017/62/fr" },
    odalous: { label: "Fedlex · Ordonnance denrées alimentaires (ODAlOUs)", url: "https://www.fedlex.admin.ch/eli/cc/2017/63/fr" },
    ohyg: { label: "Fedlex · Ordonnance sur l'hygiène (OHyg)", url: "https://www.fedlex.admin.ch/eli/cc/2017/183/fr" },
    oia: { label: "Fedlex · Ordonnance information denrées (OIA)", url: "https://www.fedlex.admin.ch/eli/cc/2017/158/fr" },
    ccPa: { label: "Fedlex · Code civil — Protection de l'adulte (APEA/TPAE)", url: "https://www.fedlex.admin.ch/eli/cc/24/233_245_233/fr" },
    sante2030: { label: "OFSP · Stratégie Santé2030 du Conseil fédéral", url: "https://www.bag.admin.ch/bag/fr/home/strategie-und-politik/strategie-gesundheit2030.html" },
    efas: { label: "OFSP · Financement uniforme des prestations (EFAS)", url: "https://www.bag.admin.ch/bag/fr/home/versicherungen/krankenversicherung/krankenversicherung-revisionsprojekte/parlamentarische-initiative-finanzierung-der-gesundheitsleistungen-aus-einer-hand.html" },
    swissdrg: { label: "SwissDRG SA · Forfaits par cas stationnaires", url: "https://www.swissdrg.org/fr" },
    tardoc: { label: "OTMA SA · Tarif ambulatoire médical TARDOC", url: "https://www.otma.ch/fr" },
    anq: { label: "ANQ · Association nationale développement qualité", url: "https://www.anq.ch/fr/" },
    sqs: { label: "SQS · Association suisse systèmes qualité & management", url: "https://www.sqs.ch/fr" },
    vdDgs: { label: "État de Vaud · Direction générale de la santé (DGS)", url: "https://www.vd.ch/sante-soins-et-handicap" },
    vdDgcs: { label: "État de Vaud · Direction générale cohésion sociale (DGCS)", url: "https://www.vd.ch/etat-droit-finances/departements-et-services/departement-de-la-sante-et-de-laction-sociale/direction-generale-de-la-cohesion-sociale" },
    vdOfco: { label: "État de Vaud · Office consommation / contrôle alimentaire (OFCO)", url: "https://www.vd.ch/economie/securite-alimentaire-et-protection-des-consommateurs" },
    vdLsp: { label: "RSV · Loi sur la santé publique vaudoise (LSP)", url: "https://prestations.vd.ch/pub/blv-publication/actes/consolide/800.01" },
    geDgs: { label: "République et canton de Genève · Santé & autorisations (DGS)", url: "https://www.ge.ch/autorisation-exploiter-institution-sante" },
    geDcs: { label: "Genève · Département de la cohésion sociale (DCS)", url: "https://www.ge.ch/organisation/departement-cohesion-sociale-dcs" },
    geScav: { label: "Genève · Service consommation & affaires vétérinaires (SCAV)", url: "https://www.ge.ch/organisation/service-consommation-affaires-veterinaires" },
    geCctEms: { label: "Genève · CCT EMS genevois (FEGEMS/AGEMS)", url: "https://www.ge.ch/document/cct-ems-etablissements-medico-sociaux-personnes-agees" },
    fegems: { label: "FEGEMS · Fédération genevoise des EMS", url: "https://www.fegems.ch/" },
    avdems: { label: "AVDEMS · Association vaudoise des EMS", url: "https://www.avdems.ch/" },
    heviva: { label: "HévivA · Association vaudoise institutions vieillesse", url: "https://www.heviva.ch/" },
    avop: { label: "AVOP · Associations vaudoises privées (handicap/social)", url: "https://avop.ch/" },
    insosGe: { label: "INSOS Genève · Prestataires pour personnes en situation de handicap", url: "https://insos-geneve.ch/" },
    artiset: { label: "ARTISET · Fédération des prestataires de services (ex-CURAVIVA/INSOS)", url: "https://www.artiset.ch/fr/" },
    fhv: { label: "FHV · Fédération des hôpitaux vaudois", url: "https://www.fhv.ch/" },
    imad: { label: "IMAD · Institution genevoise de maintien à domicile", url: "https://www.imad-ge.ch/" },
    avasad: { label: "AVASAD · Association vaudoise aide et soins à domicile", url: "https://www.avasad.ch/" },
    cctSan21: { label: "CCT Santé 21 · Secteur sanitaire parapublic vaudois", url: "https://www.cctsan-vaud.ch/" },
    espaceComp: { label: "Espace Compétences · Diplôme fédéral directeur·trice OSMS", url: "https://espace-competences.ch/formation/diplome-federal-de-directeur-trice-dorganisations-sociales-et-medico-sociales/" },
    fourchette: { label: "Fourchette verte Suisse · Alimentation équilibrée", url: "https://www.fourchetteverte.ch/" },
    iddsi: { label: "IDDSI · Standard international textures & boissons (0–7)", url: "https://iddsi.org/framework" },
    hpci: { label: "HPCI Vaud · Hygiène, prévention et contrôle de l'infection", url: "https://www.hpci.ch/" },
    cara: { label: "CARA · Dossier électronique du patient romand (DEP)", url: "https://www.cara.ch/" },
    suvaMsst: { label: "SUVA / CFST · Directive MSST sécurité au travail", url: "https://www.suva.ch/fr-ch/prevention/themes-specialises/securite-au-travail-systematique-msst" },
    eca: { label: "ECA Vaud · Établissement d'assurance contre l'incendie", url: "https://www.eca-vaud.ch/" },
    frontaliers: { label: "Ch.ch · Travailler en Suisse comme frontalier", url: "https://www.ch.ch/fr/etrangers-en-suisse/travailler-en-suisse/" },
    geOffre2541: { label: "État de Genève · Offre 2541 (DGOCEJ / DIP — Classe 20)", url: "https://www.ge.ch/offres-emploi-etat-geneve/liste-offres/2541" },
    geLgaF: { label: "SIL Genève · Loi gestion admin & financière (LGAF D 1 05)", url: "https://silgeneve.ch/legis/program/books/rsg/htm/rsg_d1_05.htm" },
    geLpac: { label: "SIL Genève · Personnel administration cantonale (LPAC B 5 05)", url: "https://silgeneve.ch/legis/program/books/rsg/htm/rsg_b5_05.htm" },
    geOcej: { label: "Genève · Office cantonal de l'enfance et de la jeunesse (OCEJ)", url: "https://www.ge.ch/organisation/office-cantonal-enfance-jeunesse-ocej" },
    geOcsin: { label: "Genève · Office cantonal systèmes d'information (OCSIN)", url: "https://www.ge.ch/organisation/office-cantonal-systemes-information-du-numerique-ocsin" },
    geAimp: { label: "Simap.ch · Plateforme suisse des marchés publics (AIMP)", url: "https://www.simap.ch/" },
    fegemsMandement: { label: "FEGEMS · Offre 59220 (Les EMS du Mandement Sàrl)", url: "https://www.fegems.ch/emplois/adjoint-e-de-direction/" }
  };

  const NAV = [
    { id: "accueil", label: "Accueil", icon: "home", group: "Cap Suisse · 9 Mois" },
    { id: "parcours", label: "Feuille de route 9 mois", icon: "target", group: "Cap Suisse · 9 Mois" },
    { id: "cours-finance", label: "Cours Finances & Poste 2541", icon: "chart", group: "Cap Suisse · 9 Mois" },
    { id: "poste-ems-mandement", label: "Poste FEGEMS · EMS Mandement", icon: "building", group: "Cap Suisse · 9 Mois" },
    { id: "flashcards", label: "Flashcards 3D", icon: "layers", group: "Cap Suisse · 9 Mois" },
    { id: "audio", label: "Audio & Mode Sommeil", icon: "headphones", group: "Cap Suisse · 9 Mois" },
    { id: "favoris", label: "Mes favoris", icon: "star", group: "Cap Suisse · 9 Mois" },

    { id: "etablissements", label: "Établissements VD & GE", icon: "building", group: "Système Santé · VD & GE" },
    { id: "annuaire", label: "Annuaire VD & GE", icon: "map", group: "Système Santé · VD & GE" },
    { id: "financement", label: "Financement & Frontalier", icon: "chart", group: "Système Santé · VD & GE" },
    { id: "politique", label: "Lois, EFAS & Santé2030", icon: "clipboard", group: "Système Santé · VD & GE" },
    { id: "acteurs", label: "Acteurs & Employeurs", icon: "network", group: "Système Santé · VD & GE" },
    { id: "carte", label: "Carte 3D des interactions", icon: "map", group: "Système Santé · VD & GE" },

    { id: "restauration", label: "Restauration & IDDSI", icon: "heart", group: "Restauration & Support" },
    { id: "metiers", label: "Postes Direction & DA", icon: "briefcase", group: "Restauration & Support" },
    { id: "metiers-support", label: "Métiers support (19)", icon: "people", group: "Restauration & Support" },

    { id: "reunions", label: "Réunions, Formel & Informel", icon: "calendar", group: "Réunions & Terminologie" },
    { id: "glossaire", label: "Glossaire FR ↔ CH (155+)", icon: "book", group: "Réunions & Terminologie" },

    { id: "qualite", label: "Qualité, CIRS & Inspections", icon: "shield", group: "Qualité, RH & Terrain" },
    { id: "rh", label: "RH, CO, CCT & Entretien", icon: "users", group: "Qualité, RH & Terrain" }
  ];

  const ROADMAP_9M = [
    {
      month: 1,
      period: "Déc. 2026 – Jan. 2027",
      title: "Architecture fédérale & cantonale (VD / GE)",
      objective: "Maîtriser le découpage Confédération / Cantons / Communes et bannir tout réflexe institutionnel français (ARS, HAS, EHPAD, MDPH).",
      competence: "Vision systémique CH",
      deliverable: "Tableau comparatif 1 page VD vs GE annoté (DGS/DGCS vs DGS/DCS, faîtières, lois).",
      tasks: [
        { id: "m1-t1", label: "Lire les 22 fiches d'établissements VD & GE et identifier l'équivalent suisse de ma MAS (Echaud, Clair Bois).", linkPage: "etablissements" },
        { id: "m1-t2", label: "Mémoriser les 24 équivalences clés France → Suisse dans le pont terminologique.", linkPage: "glossaire" },
        { id: "m1-t3", label: "Explorer la carte 3D des interactions (Conseil de fondation, DGS, FAÎTIÈRES, APEA).", linkPage: "carte" },
        { id: "m1-t4", label: "Valider le deck Flashcards « Établissements VD & GE » à 100 %.", linkPage: "flashcards" }
      ]
    },
    {
      month: 2,
      period: "Fév. 2027",
      title: "Financement, LAMal, LIPPI & EFAS",
      objective: "Comprendre au franc près d'où vient l'argent d'un EMS, d'un foyer handicap LIPPI, d'un hôpital et comment fonctionne le statut frontalier.",
      competence: "Pilotage financier CH",
      deliverable: "Simulation brut→net personnelle VD vs GE + LAMal vs CMU (droit d'option irréversible).",
      tasks: [
        { id: "m2-t1", label: "Maîtriser le financement à 3 étages de l'EMS (LAMal max 23 CHF/j, résident, canton/commune + PC/SPC).", linkPage: "financement" },
        { id: "m2-t2", label: "Distinguer SwissDRG (55/45), TARDOC (2026), TARPSY et la réforme EFAS (2028/2032).", linkPage: "financement" },
        { id: "m2-t3", label: "Lancer 3 simulations dans le calculateur Brut→Net frontalier (GE quasi-résident vs VD accord 1983).", linkPage: "financement" },
        { id: "m2-t4", label: "Connaître le modèle LIPPI (mandat de prestations, subventions cantonales, API).", linkPage: "politique" }
      ]
    },
    {
      month: 3,
      period: "Mars 2027",
      title: "Restauration en établissement & Sécurité alimentaire",
      objective: "Parler d'égal à égal avec un chef de cuisine, un·e diététicien·ne ASDD et un inspecteur SCAV (GE) ou OFCO (VD).",
      competence: "Supervision hôtellerie-cuisine",
      deliverable: "Mini-audit fictif de la restauration de ma MAS selon les règles LDAl / OHyg / IDDSI.",
      tasks: [
        { id: "m3-t1", label: "Comparer cuisine sur place, liaison froide et sous-traitance (SV Group, Eldora, Novae, Compass).", linkPage: "restauration" },
        { id: "m3-t2", label: "Mémoriser les 9 seuils de température OHyg (+65 °C chaud, refroidissement ≤ 2h, +70 °C remise).", linkPage: "restauration" },
        { id: "m3-t3", label: "Tester les 8 niveaux IDDSI (0 à 7) et comprendre le binôme logopédiste / ASDD / cuisine.", linkPage: "restauration" },
        { id: "m3-t4", label: "Calculer le coût journée alimentaire et connaître le protocole de crise TIAC.", linkPage: "restauration" }
      ]
    },
    {
      month: 4,
      period: "Avr. 2027",
      title: "Tous les métiers support autour du Directeur & DA",
      objective: "Connaître les missions, diplômes fédéraux (CFC/AFP/Brevet/ES/HES), KPIs et risques des 19 métiers support.",
      competence: "Management transversal",
      deliverable: "Organigramme cible des services support avec délégations écrites Directeur / DA.",
      tasks: [
        { id: "m4-t1", label: "Étudier les pôles Finance/Admin (RAF, REKOLE®, admissions, secrétariat Conseil de fondation).", linkPage: "metiers-support" },
        { id: "m4-t2", label: "Étudier les pôles RH/Formation (salaires, LAA/IJM, praticien formateur CFC ASSC/ASE/GEI).", linkPage: "metiers-support" },
        { id: "m4-t3", label: "Étudier les pôles Intendance, Buanderie RABC, Technique GMAO, PERCO/MSST et SI/nLPD.", linkPage: "metiers-support" },
        { id: "m4-t4", label: "Revoir la matrice des 8 scénarios transversaux (panne légionellose, épidémie HPCI, budget).", linkPage: "metiers-support" }
      ]
    },
    {
      month: 5,
      period: "Mai 2027",
      title: "Réunions, Gouvernance & Codes Formel / Informel",
      objective: "Éviter les impairs culturels du manager français et maîtriser le consensus suisse, le PV décisionnel et l'informel structurant.",
      competence: "Posture & influence CH",
      deliverable: "Trame de CODIR + trame de PV décisionnel suisse + fiche réflexe Conseil de fondation.",
      tasks: [
        { id: "m5-t1", label: "Maîtriser les 22 types de réunions (Conseil de fondation, CODIR, Colloque, CoPe, Commission menus).", linkPage: "reunions" },
        { id: "m5-t2", label: "Tester les 14 phrases du Décodeur de sous-entendus suisses romands.", linkPage: "reunions" },
        { id: "m5-t3", label: "Identifier et corriger les 12 pièges classiques du manager français en Suisse.", linkPage: "reunions" },
        { id: "m5-t4", label: "Préparer ma routine informelle (tour de maison, pré-alignement bilatéral, dix heures).", linkPage: "reunions" }
      ]
    },
    {
      month: 6,
      period: "Juin 2027",
      title: "Qualité, CIRS, Inspections DGS & Logiciels",
      objective: "Devenir opérationnel sur ISO 9001, FEGEMS-SQS, Qualivista, OFAS-AI 2000, ANQ, HPCI/VigiGerme et la gestion de crise.",
      competence: "Qualité & gestion des risques",
      deliverable: "Checklist des 10 pièces du classeur permanent d'inspection DGS + trame REX/CIRS.",
      tasks: [
        { id: "m6-t1", label: "Comparer SQS/FEGEMS (GE), Qualivista (VD), OFAS-AI 2000 et mesures ANQ.", linkPage: "qualite" },
        { id: "m6-t2", label: "Tester le simulateur CIRS 4 niveaux et la matrice des déclarations (Médecin cantonal, APEA, Swissmedic).", linkPage: "qualite" },
        { id: "m6-t3", label: "Repérer l'écosystème logiciel romand (Sadies, CareCoach, PolyPoint, Abacus, CARA, Epack).", linkPage: "qualite" },
        { id: "m6-t4", label: "Réviser le deck Flashcards « Restauration » et « Réunions » sans erreur.", linkPage: "flashcards" }
      ]
    },
    {
      month: 7,
      period: "Juil. 2027",
      title: "Droit du travail suisse (CO), LTr, CCT & Dossier de candidature",
      objective: "Parler couramment Code des obligations, piquet, certificat de travail codé et lancer le dossier de candidature suisse.",
      competence: "RH & droit suisse",
      deliverable: "CV format suisse + lettre ciblée + tableau de suivi de 15–20 cibles VD/GE.",
      tasks: [
        { id: "m7-t1", label: "Maîtriser CO art. 319–362 (essai, congé, art. 336c, heures vs travail supplémentaire, 13e mois).", linkPage: "rh" },
        { id: "m7-t2", label: "Comparer CCT Santé 21 (VD), CCT social parapublic (VD), CCT EMS (GE) et CCT IMAD (GE).", linkPage: "rh" },
        { id: "m7-t3", label: "S'entraîner sur le décodeur du certificat de travail suisse (art. 330a CO).", linkPage: "rh" },
        { id: "m7-t4", label: "Utiliser le calculateur ETP / Dotation suisse (40 h GE vs 41.5–42 h VD).", linkPage: "rh" }
      ]
    },
    {
      month: 8,
      period: "Août 2027",
      title: "Entretiens ciblés, Réseau faîtières & Candidatures actives",
      objective: "Transformer l'expertise accumulée en entretiens convaincants auprès des fondations, EMS, HUG/CHUV et cabinets spécialisés.",
      competence: "Convaincre un jury suisse",
      deliverable: "Réponses rodées à l'oral sur les 20 questions d'entretien + 10 candidatures qualifiées envoyées.",
      tasks: [
        { id: "m8-t1", label: "Répéter à voix haute les 20 questions types d'entretien (directeur adjoint / qualité / support).", linkPage: "rh" },
        { id: "m8-t2", label: "Contacter les acteurs cibles : FEGEMS, AVDEMS, AVOP, INSOS GE, Medicalis, Key Flex.", linkPage: "acteurs" },
        { id: "m8-t3", label: "Passer en revue les 10 pistes métiers cadres et vérifier la question du Diplôme fédéral.", linkPage: "metiers" },
        { id: "m8-t4", label: "Faire une répétition chronométrée sur les decks « Glossaire » et « Entretien ».", linkPage: "flashcards" }
      ]
    },
    {
      month: 9,
      period: "Sept. 2027",
      title: "Atterrissage, Négociation & Plan 30/60/90 jours",
      objective: "Finaliser le contrat, le permis G/B, l'assurance LAMal/CMU et arriver le Jour 1 avec un plan d'intégration irréprochable.",
      competence: "Prise de poste réussie",
      deliverable: "Plan 30/60/90 jours personnalisé + checklist administrative frontalière bouclée.",
      tasks: [
        { id: "m9-t1", label: "Vérifier chaque clause du contrat suisse (délégation écrite, piquet, caisse de pension LPP, 13e, vacances).", linkPage: "rh" },
        { id: "m9-t2", label: "Valider le choix définitif LAMal vs CMU (délai légal de 3 mois — irréversible).", linkPage: "financement" },
        { id: "m9-t3", label: "Adapter le plan 30/60/90 jours au poste signé (écouter avant d'optimiser !).", linkPage: "rh" },
        { id: "m9-t4", label: "Atteindre ≥ 85 % de maîtrise globale sur la jauge de l'accueil.", linkPage: "accueil" }
      ]
    }
  ];

  const FR_CH_BRIDGE = [
    { fr: "MAS (Maison d'Accueil Spécialisée)", ch: "Institution / Foyer pour adultes polyhandicapés (LIPPI)", canton: "VD & GE", trap: "Pas de statut unique national : dépend du mandat cantonal (DGCS Vaud / DCS Genève). Exemples : Fondation Echaud (VD), Clair Bois (GE)." },
    { fr: "EHPAD", ch: "EMS (Établissement médico-social)", canton: "VD & GE", trap: "Ne jamais dire « maison de retraite » ou « EHPAD ». En Suisse romande, le terme universel est EMS (gériatrie ou psychiatrie de l'âge avancé)." },
    { fr: "ARS (Agence régionale de santé)", ch: "DGS / DGCS (VD) · DGS / DCS (GE)", canton: "VD & GE", trap: "En Suisse, la santé est souveraineté cantonale : 26 lois sanitaires, aucune ARS nationale." },
    { fr: "HAS (Haute Autorité de Santé)", ch: "SQS/FEGEMS · Qualivista · ANQ · OFAS-AI 2000", canton: "VD & GE", trap: "Pas d'autorité unique d'évaluation : certification ISO/SQS, Qualivista (VD) ou mesures ANQ (hôpitaux)." },
    { fr: "MDPH / CDAPH", ch: "Office AI (OAI) + DGCS/DAH (VD) · DCS/OCAS (GE)", canton: "VD & GE", trap: "L'AI gère les rentes et mesures pro (fédéral) ; le canton gère le financement de l'hébergement LIPPI." },
    { fr: "CPOM / EPRD / ERRD", ch: "Mandat / Contrat de prestations + Budget cantonal", canton: "VD & GE", trap: "L'équilibre financier et la comptabilité analytique suivent souvent les normes REKOLE® ou le plan comptable CURAVIVA/ARTISET." },
    { fr: "GIR / PATHOS", ch: "PLAISIR (GE/VD) · BESA · RAI-NH", canton: "VD & GE", trap: "Détermine le niveau de soins requis (12 classes OPAS) qui fixe la contribution LAMal par résident et par jour." },
    { fr: "CCN 51 / CCN 66 / FPH", ch: "CCT Santé 21 (VD) · CCT Social VD · CCT EMS (GE)", canton: "VD & GE", trap: "Chaque canton/secteur a sa CCT propre ; les horaires de base varient (souvent 40 h à GE, 41 h 30 à 42 h à VD)." },
    { fr: "Code du travail", ch: "Code des obligations (CO art. 319–362) + LTr", canton: "CH", trap: "Le droit suisse est beaucoup plus libéral (licenciement sans motif requis sauf abusif, pas d'indemnité légale systématique)." },
    { fr: "CSE / Représentants du personnel", ch: "CoPe (Commission du personnel) + Syndicats (SSP/SIT/SYNA)", canton: "VD & GE", trap: "La CoPe a un rôle consultatif et d'information (paix du travail), moins coercitif qu'un CSE français." },
    { fr: "CVS (Conseil de la vie sociale)", ch: "Conseil des résidents / Commission de maison", canton: "VD & GE", trap: "Cadre souple fixé par le concept institutionnel et les exigences cantonales ; ne remplace pas la Commission menus." },
    { fr: "35 heures / RTT", ch: "40 h à 42 h / semaine (taux d'activité en %)", canton: "VD & GE", trap: "Pas de RTT légaux. On parle d'heures supplémentaires ou de postes à 80 % (très courant et valorisé même pour un DA !)." },
    { fr: "Astreinte", ch: "Service de piquet", canton: "CH", trap: "Mot incontournable dans les offres de DA (ex. piquet direction inter-sites). Encadré par la LTr et la CCT." },
    { fr: "Cadre de santé / IDEC", ch: "ICUS (Infirmier·ère chef·fe d'unité de soins) / RSoins", canton: "VD & GE", trap: "Le mot « cadre » est aussi employé, mais ICUS est le sigle terrain roi en EMS et hôpital romand." },
    { fr: "Aide-soignant·e (AS)", ch: "ASSC (CFC) / Aide en soins et accompagnement (ASA AFP)", canton: "CH", trap: "L'ASSC (Assistant·e en soins et santé communautaire) a un périmètre plus large (actes délégués) que l'AS français." },
    { fr: "AMP / AES / Moniteur-éducateur", ch: "ASE (Assistant·e socio-éducatif·ve, CFC) / Éducateur·trice ES ou HES", canton: "CH", trap: "Ne pas confondre CFC (formation duale), ES (école supérieure) et HES (niveau Bachelor)." },
    { fr: "ASH (Agent des services hospitaliers)", ch: "Employé·e d'intendance (AFP) / GEI (CFC)", canton: "CH", trap: "Métier revalorisé avec diplôme fédéral dédié : Gestionnaire en intendance (GEI)." },
    { fr: "Gouvernante / Resp. hôtelier", ch: "Responsable de l'intendance / Gouvernant·e (Brevet fédéral)", canton: "CH", trap: "En Suisse, l'« intendance » regroupe propreté, lingerie, parfois cafétéria et accueil hôtelier." },
    { fr: "Orthophoniste", ch: "Logopédiste", canton: "CH", trap: "Interlocuteur clé de la restauration pour les bilans de déglutition et la prescription des niveaux IDDSI." },
    { fr: "DDPP / DGAL (hygiène alimentaire)", ch: "SCAV (Genève) · OFCO (Vaud) · OSAV (fédéral)", canton: "VD & GE", trap: "Même la terminologie change : on applique la LDAl, l'ODAlOUs et l'OHyg (pas le Paquet Hygiène CE tel quel)." },
    { fr: "ANSM / Matériovigilance", ch: "Swissmedic + Pharmacien cantonal", canton: "CH", trap: "Autorité fédérale de surveillance des produits thérapeutiques et dispositifs médicaux." },
    { fr: "RGPD / CNIL", ch: "nLPD (nouvelle Loi protection des données) + PFPDT", canton: "CH", trap: "En vigueur depuis sept. 2023 : les établissements publics/parapublics suivent souvent la LIPAD (GE) ou la LPrD (VD)." },
    { fr: "Tutelle / Curatelle (Juge des tutelles)", ch: "APEA (Vaud) · TPAE (Genève) — Curatelle", canton: "VD & GE", trap: "La Suisse connaît la représentation thérapeutique (CC art. 378) et le mandat pour cause d'inaptitude." },
    { fr: "CAFDES / D3S / DH", ch: "Diplôme fédéral Directeur·trice OSMS (Espace Compétences)", canton: "CH", trap: "Master MES reconnu pour un poste d'adjoint ; pour diriger seul un EMS, le canton exige souvent le Diplôme fédéral." }
  ];

  const MAP_NODES = [
    { id: "resident", label: "Résident /\nPatient", type: "Participation", x: 500, y: 310, z: 45 },
    { id: "direction", label: "Directeur &\nDir. Adjoint", type: "Gouvernance", x: 500, y: 175, z: 120 },
    { id: "conseil", label: "Conseil de\nfondation", type: "Gouvernance", x: 500, y: 60, z: 40 },
    { id: "equipes", label: "Équipes soins\n& éducatif", type: "Métiers", x: 280, y: 295, z: -45 },
    { id: "support", label: "Services support\n(Cuisine/Int./Tech)", type: "Métiers", x: 720, y: 295, z: -45 },
    { id: "cope", label: "CoPe & Conseil\ndes résidents", type: "Participation", x: 310, y: 445, z: -10 },
    { id: "dgs_vd", label: "DGS / DGCS\n(Vaud)", type: "Tutelles", x: 185, y: 120, z: 30 },
    { id: "dgs_ge", label: "DGS / DCS\n(Genève)", type: "Tutelles", x: 815, y: 120, z: 30 },
    { id: "assureurs", label: "LAMal · AI ·\nPC / SPC", type: "Finances", x: 500, y: 510, z: 110 },
    { id: "faitieres", label: "FEGEMS · AVDEMS\nAVOP · INSOS", type: "Réseau", x: 130, y: 280, z: -110 },
    { id: "hopitaux", label: "CHUV · HUG\n& FHV", type: "Réseau", x: 165, y: 425, z: 95 },
    { id: "domicile", label: "IMAD · AVASAD\n& BRIO", type: "Réseau", x: 835, y: 425, z: 95 },
    { id: "scav_ofco", label: "SCAV (GE) /\nOFCO (VD)", type: "Tutelles", x: 870, y: 270, z: -110 },
    { id: "qualite", label: "SQS · ANQ\nCIRS · HPCI", type: "Qualité", x: 340, y: 135, z: -125 },
    { id: "apea", label: "APEA / TPAE\n& Familles", type: "Participation", x: 675, y: 445, z: 65 },
    { id: "mandat", label: "Mandat · Budget\n& CCT", type: "Documents", x: 660, y: 135, z: -125 }
  ];

  const MAP_EDGES = [
    ["conseil", "direction"],
    ["direction", "equipes"],
    ["direction", "support"],
    ["direction", "mandat"],
    ["direction", "qualite"],
    ["direction", "dgs_vd"],
    ["direction", "dgs_ge"],
    ["direction", "cope"],
    ["equipes", "resident"],
    ["support", "resident"],
    ["support", "scav_ofco"],
    ["equipes", "qualite"],
    ["resident", "apea"],
    ["resident", "assureurs"],
    ["assureurs", "mandat"],
    ["dgs_vd", "faitieres"],
    ["dgs_ge", "faitieres"],
    ["dgs_vd", "mandat"],
    ["dgs_ge", "mandat"],
    ["hopitaux", "resident"],
    ["hopitaux", "domicile"],
    ["domicile", "resident"],
    ["faitieres", "direction"],
    ["qualite", "dgs_vd"],
    ["qualite", "dgs_ge"],
    ["cope", "equipes"],
    ["apea", "direction"]
  ];

  const MAP_DESCRIPTIONS = {
    resident: { title: "Résident / Patient", type: "Au centre du dispositif", copy: "Ses droits (autodétermination, consentement, représentant thérapeutique), son projet d'accompagnement et sa sécurité (nutrition IDDSI, bientraitance, MLML) orientent l'ensemble.", related: ["Équipes soins & éducatif", "Services support", "APEA / TPAE", "LAMal · AI · PC"] },
    direction: { title: "Directeur & Directeur Adjoint", type: "Pilotage exécutif", copy: "Le Directeur porte la stratégie face au Conseil de fondation et au canton. Le DA assure le pilotage opérationnel, la performance des services support, les RH, la qualité et l'intérim via délégation écrite.", related: ["Conseil de fondation", "Services support", "DGS / DGCS", "Mandat · Budget"] },
    conseil: { title: "Conseil de fondation", type: "Organe stratégique suprême", copy: "Bénévole et souvent composé de personnalités civiles/politiques locales. Nomme la direction, valide les comptes révisés, la stratégie immobilière et le concept institutionnel.", related: ["Directeur & Dir. Adjoint", "Mandat · Budget"] },
    equipes: { title: "Équipes soins & éducatif", type: "Cœur de métier (ICUS, ASSC, ASE)", copy: "Met en œuvre le PAI/PIA, les soins OPAS, les évaluations PLAISIR/BESA/RAI-NH et remonte les signaux cliniques (troubles de déglutition, chutes, EI CIRS).", related: ["Résident / Patient", "Services support", "SQS · ANQ · CIRS"] },
    support: { title: "Services support (Cuisine, Intendance, Tech)", type: "Périmètre clé du DA", copy: "Assure restauration (HACCP/IDDSI), hygiène des locaux, lingerie RABC, maintenance GMAO, sécurité MSST/ECA, finances, RH et SI/nLPD. Indispensable à la dignité du résident.", related: ["Directeur & Dir. Adjoint", "SCAV / OFCO", "Résident / Patient"] },
    cope: { title: "CoPe & Conseil des résidents", type: "Dialogue interne & participation", copy: "La Commission du personnel (CoPe) représente les collaborateurs (paix du travail, consultation) ; le Conseil des résidents et la Commission menus recueillent la voix des usagers.", related: ["Directeur & Dir. Adjoint", "Équipes soins & éducatif"] },
    dgs_vd: { title: "DGS / DGCS (Canton de Vaud)", type: "Autorité cantonale vaudoise", copy: "DGS : autorisations d'exploiter/diriger, santé publique, médecine cantonale. DGCS / DAH : cohésion sociale, planification EMS et institutions handicap LIPPI, subventions.", related: ["Directeur & Dir. Adjoint", "AVDEMS / AVOP", "Mandat · Budget"] },
    dgs_ge: { title: "DGS / DCS (Canton de Genève)", type: "Autorité cantonale genevoise", copy: "DGS : autorisations, inspections, médecin cantonal, VigiGerme. DCS : cohésion sociale, EMS, Plan stratégique handicap, contrats de prestations et subventions.", related: ["Directeur & Dir. Adjoint", "FEGEMS / INSOS GE", "Mandat · Budget"] },
    assureurs: { title: "LAMal · AI · PC / SPC", type: "Financeurs sociaux", copy: "Assureurs maladie (part LAMal plafonnée à 23 CHF/j pour soins EMS), AI/API (handicap) et prestations complémentaires (PC Vaud / SPC Genève) garantissent la solvabilité.", related: ["Résident / Patient", "Mandat · Budget"] },
    faitieres: { title: "FEGEMS · AVDEMS · AVOP · INSOS", type: "Associations faîtières", copy: "Négocient les CCT et tarifs avec les cantons, défendent la branche, mutualisent les formations et offrent un réseau précieux entre pairs directeurs et adjoints.", related: ["Directeur & Dir. Adjoint", "DGS / DGCS", "DGS / DCS"] },
    hopitaux: { title: "CHUV · HUG & FHV", type: "Sanitaire aigu & recours", copy: "Hôpitaux universitaires et régionaux (EHC, GHOL, eHnv, HRC). Flux critiques d'entrées/sorties (gestion des lits d'aval, lettres de transfert, CARA DEP).", related: ["Résident / Patient", "IMAD · AVASAD & BRIO"] },
    domicile: { title: "IMAD · AVASAD & BRIO", type: "Maintien à domicile & orientation", copy: "IMAD (GE) et AVASAD/CMS (VD) coordonnent les soins à domicile. BRIO (VD) fluidifie les transferts hôpital-EMS et la gestion des lits d'aval.", related: ["Résident / Patient", "CHUV · HUG & FHV"] },
    scav_ofco: { title: "SCAV (GE) / OFCO (VD)", type: "Contrôle denrées alimentaires", copy: "Inspectent de façon inopinée les cuisines d'EMS et d'institutions handicap (LDAl, ODAlOUs, OHyg). Pouvoir de mise en demeure ou fermeture immédiate.", related: ["Services support", "Directeur & Dir. Adjoint"] },
    qualite: { title: "SQS · ANQ · CIRS · HPCI", type: "Système qualité & prévention", copy: "Référentiels ISO 9001, FEGEMS-SQS (GE), Qualivista (VD), mesures ANQ (hôpitaux), gestion des incidents CIRS et prévention infections HPCI/VigiGerme.", related: ["Directeur & Dir. Adjoint", "Équipes soins & éducatif", "DGS / DGCS"] },
    apea: { title: "APEA / TPAE & Familles", type: "Protection de l'adulte & proches", copy: "Autorité de protection (APEA VD / TPAE GE), curateurs, représentants thérapeutiques et proches aidants. Cadre légal strict pour toute mesure limitant la liberté (MLML).", related: ["Résident / Patient", "Directeur & Dir. Adjoint"] },
    mandat: { title: "Mandat · Budget & CCT", type: "Socle contractuel & financier", copy: "Relie le contrat de prestations cantonal, le budget annuel (dotations ETP, tarifs pension), les comptes révisés et la convention collective (CCT).", related: ["Directeur & Dir. Adjoint", "Conseil de fondation", "DGS / DGCS", "LAMal · AI · PC"] }
  };

  D.SOURCES = SOURCES;
  D.NAV = NAV;
  D.ROADMAP_9M = ROADMAP_9M;
  D.FR_CH_BRIDGE = FR_CH_BRIDGE;
  D.MAP_NODES = MAP_NODES;
  D.MAP_EDGES = MAP_EDGES;
  D.MAP_DESCRIPTIONS = MAP_DESCRIPTIONS;
})();
