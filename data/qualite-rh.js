/* ==========================================================================
   Mosaïque Suisse · VD & GE — Qualité, CIRS, Inspections & RH (qualite-rh.js)
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const QUALITY_TOOLS = [
    {
      id: "iso9001", name: "ISO 9001:2015", canton: "CH", scope: "Universel (EMS, Handicap, Cliniques)",
      role: "Norme internationale de management par les processus, la maîtrise des risques, la satisfaction client/résident et l'amélioration continue (PDCA).",
      howTo: "Audit de certification par SQS ou SGS (cycle 3 ans avec audits de surveillance annuels). Exige une **revue de direction annuelle**.",
      daFocus: "Piloter les indicateurs clés, les non-conformités, la gestion documentaire et préparer le Conseil de fondation.",
      sources: ["sqs"]
    },
    {
      id: "fegems-sqs", name: "Certificat FEGEMS-SQS", canton: "Genève", scope: "EMS genevois",
      role: "Référentiel qualité spécifique développé par la FEGEMS et certifié par SQS, parfaitement adapté à la réalité médico-sociale genevoise.",
      howTo: "Audits externes réguliers couvrant droits des résidents, soins, hôtellerie/restauration, gouvernance, RH et prévention des risques.",
      daFocus: "Vérifier la cohérence entre le manuel qualité, les pratiques sur les étages et les preuves terrain (CIRS, PV, Commission menus).",
      sources: ["fegems", "sqs"]
    },
    {
      id: "qualivista", name: "Qualivista", canton: "Vaud", scope: "EMS & Institutions vaudoises",
      role: "Système qualité sectoriel de référence porté par **HévivA** (Vaud). Approche pragmatique, visuelle et centrée sur le vécu du résident.",
      howTo: "Auto-évaluation structurée, indicateurs de qualité de vie, audits internes croisés et suivi externe.",
      daFocus: "Animer les groupes qualité interdisciplinaires (soins + cuisine + intendance + animation) pour éviter le syndrome « papier ».",
      sources: ["heviva"]
    },
    {
      id: "ofas-ai", name: "OFAS-AI 2000 / SODK Ost+", canton: "VD & GE", scope: "Institutions handicap (LIPPI)",
      role: "Exigences fédérales et cantonales pour la reconnaissance et le subventionnement des institutions handicap (concepts d'accompagnement, sécurité, droits).",
      howTo: "Vérifié par les cantons (DGCS/DAH Vaud, DCS Genève) lors du renouvellement du mandat/contrat de prestations.",
      daFocus: "Tenir à jour le concept institutionnel, le concept bientraitance/MLML et les enquêtes de satisfaction résidents/proches.",
      sources: ["ofas", "lippi"]
    },
    {
      id: "anq", name: "Mesures nationales ANQ", canton: "CH", scope: "Hôpitaux aigus, psychiatrie, réadaptation",
      role: "Évaluations nationales **obligatoires** : satisfaction patients, taux de réhospitalisation, infections du site opératoire, chutes/escarres, mesures limitatives (psy).",
      howTo: "Publications comparatives publiques permettant le benchmarking entre CHUV, HUG, FHV et cliniques privées.",
      daFocus: "Analyser les écarts aux moyennes suisses et transformer les résultats en plans d'actions cliniques concrets.",
      sources: ["anq"]
    },
    {
      id: "hpci-vigi", name: "HPCI (Vaud) & VigiGerme (Genève)", canton: "VD & GE", scope: "Prévention et contrôle de l'infection",
      role: "Dispositifs cantonaux de référence pour l'hygiène des mains, isolements, épidémies (gastro/grippe/COVID/gale) et hygiène environnementale.",
      howTo: "Protocoles officiels consultables en ligne, formations régulières et cellule d'appui en cas de flambée épidémique en EMS.",
      daFocus: "S'assurer que gouvernante, buanderie RABC, cuisine et soins appliquent tous le même protocole lors d'un isolement.",
      sources: ["hpci", "geDgs"]
    },
    {
      id: "audits-internes", name: "Audits internes & traceurs", canton: "CH", scope: "Tous établissements",
      role: "Vérifications terrain courtes et bienveillantes (hygiène cuisine HACCP, dossier résident, circuit médicament, IDDSI, gestion clés/nLPD).",
      howTo: "Plan annuel d'audits validé en CODIR, grille factuelle simple, restitution constructive sous 7 jours et action corrective datée.",
      daFocus: "Privilégier le « patient/résident traceur » : suivre le vrai parcours d'une personne de l'admission au repas du midi.",
      sources: ["sqs"]
    },
    {
      id: "mlml-bientraitance", name: "Concept Bientraitance & MLML", canton: "VD & GE", scope: "EMS PAA, Handicap, Psychiatrie",
      role: "Encadre la prévention de la maltraitance (signalement interne/externe confidentiel) et l'usage exceptionnel des **Mesures Limitant la Liberté** (barrières, portes codées, contentions).",
      howTo: "Conformité stricte au Code civil (art. 383–385 CC) : base médicale, proportionnalité, information au représentant, réévaluation régulière et registre !",
      daFocus: "Risque juridique et médiatique n°1 : auditer trimestriellement le registre MLML avec le médecin répondant et l'ICUS.",
      sources: ["ccPa"]
    }
  ];

  const ADVERSE_EVENTS = {
    levels: [
      {
        level: 1, title: "Presque-accident (Near Miss)", color: "mint",
        examples: "Plateau IDDSI 4 presque servi avec du pain normal mais bloqué par l'ASSC ; erreur de pilulier détectée avant prise.",
        deadline: "Sous 48–72 h dans le CIRS",
        actions: ["Remercier le déclarant (culture juste !)", "Analyser brièvement la barrière qui a fonctionné", "Informer l'équipe en colloque si risque récurrent"],
        external: "Aucune déclaration externe requise."
      },
      {
        level: 2, title: "Incident sans conséquence grave", color: "sky",
        examples: "Chute sans blessure grave, retard de livraison repas, erreur de facturation corrigée, panne sonnette réparée dans l'heure.",
        deadline: "Sous 24–48 h dans le CIRS",
        actions: ["Sécuriser immédiatement le résident/lieu", "Documenter dans le DPI + fiche CIRS", "Revue mensuelle en CREX / CODIR pour tendance"],
        external: "Information famille selon transparence clinique ; pas d'autorité externe sauf répétition systémique."
      },
      {
        level: 3, title: "Événement indésirable sérieux", color: "gold",
        examples: "Chute avec fracture, suspicion de TIAC isolée/2 cas, erreur médicamenteuse avec surveillance hospitalière, fugue retrouvée, accident travail LAA.",
        deadline: "Imméd. direction + fiche CIRS le jour même",
        actions: ["Prise en charge médicale immédiate + information famille transparente", "Gel des preuves (médicament, plat témoin, matériel)", "Débriefing équipe à chaud + REX structuré (ALARM) sous 15 jours", "Information au Président du Conseil de fondation si risque réputationnel"],
        external: "Selon nature : **Assureur LAA/SUVA** (accident salarié), **SCAV/OFCO + Médecin cantonal** (TIAC ≥ 2 cas), **Swissmedic** (effet indésirable/dispositif)."
      },
      {
        level: 4, title: "Événement grave / Crise majeure", color: "coral",
        examples: "Décès évitable / fausse route fatale, maltraitance suspectée, incendie, légionellose avérée, fuite massive données nLPD, TIAC étendue.",
        deadline: "Alerte IMMÉDIATE Directeur + Président CF",
        actions: ["Activer cellule de crise (Direction, DA, RSoins, Médecin répondant, Com.)", "Sauvegarder toutes les preuves et dossiers (ne rien modifier !)", "Soutien psychologique immédiat aux équipes et proches", "Réunion d'urgence du Bureau du Conseil de fondation"],
        external: "Déclarations obligatoires immédiates : **DGS / Médecin cantonal**, **Ministère public / Police** (si suspicion pénale/décès non naturel), **APEA/TPAE** (protection adulte), **SCAV/OFCO** (TIAC), **ECA/OCIRT** (incendie/accident grave), **PFPDT/Préposé cantonal** (violation grave nLPD)."
      }
    ],
    externalMatrix: [
      { authority: "Médecin cantonal (DGS VD / GE)", trigger: "Maladie à déclaration obligatoire, épidémie nosocomiale (grippe/gastro sévère), TIAC, décès inhabituel", timing: "Imméd. à 24 h" },
      { authority: "SCAV (GE) / OFCO (VD)", trigger: "Suspicion TIAC, rappel produit contaminé, défaillance grave hygiène/chaîne froid", timing: "Imméd." },
      { authority: "Swissmedic / Pharmacien cantonal", trigger: "Incident grave lié à un médicament ou dispositif médical (matériovigilance)", timing: "Dès détection" },
      { authority: "APEA (VD) / TPAE (GE)", trigger: "Abus suspecté, danger grave pour adulte vulnérable, contestation MLML", timing: "Sans délai" },
      { authority: "SUVA / Assureur LAA", trigger: "Tout accident professionnel ou trajet (selon couverture) entraînant soin/arrêt", timing: "Sans délai (LAA)" },
      { authority: "PFPDT / Préposé cantonal nLPD", trigger: "Violation de sécurité données personnelles à risque élevé (ransomware, vol dossier)", timing: "Dès que possible" },
      { authority: "ECA (VD) / Pompiers / OCIRT (GE)", trigger: "Départ de feu, défaillance sécurité incendie grave, accident de travail mortel/grave", timing: "Imméd." }
    ]
  };

  const REX_GUIDE = [
    { step: 1, title: "Garantir la sécurité psychologique", detail: "Rappeler en ouverture la **culture juste** : on cherche à comprendre *pourquoi le système a failli*, pas *qui blâmer*. Distinguer erreur humaine involontaire et faute délibérée." },
    { step: 2, title: "Reconstruire la chronologie factuelle", detail: "Qui, quoi, quand, où — faits vérifiables issus du DPI, du CIRS, des relevés températures ou des témoignages, sans interprétation." },
    { step: 3, title: "Analyser les causes profondes (grille ALARM)", detail: "Explorer les 7 familles : Patient/résident, Tâches/protocoles, Individuel, Équipe/transmissions, Environnement travail (effectifs, outils), Organisation/management, Contexte externe." },
    { step: 4, title: "Identifier les barrières défaillantes", detail: "Quelles protections (prévention, récupération, atténuation) ont manqué ou été contournées, et pourquoi ?" },
    { step: 5, title: "Définir max 2–3 actions réalistes", detail: "Éviter la liste de 15 rappels à la règle ! Privilégier des barrières physiques/systémiques (ex. double contrôle couleur IDDSI, alarme sonde frigo) avec pilote et date." },
    { step: 6, title: "Boucler et partager l'apprentissage", detail: "Vérifier l'efficacité à J+30/J+90, partager les leçons anonymisées en colloque des cadres et inscrire dans le PAQ pour les auditeurs SQS/Qualivista." }
  ];

  const INSPECTION_GUIDE = {
    types: [
      { name: "Autorisation d'exploiter & de diriger (DGS)", detail: "Obligatoire avant ouverture et à chaque changement de direction ou de capacité. Vérifie : locaux, dotation minimale ETP, diplômes (Diplôme fédéral OSMS pour diriger), casier judiciaire, assurance RC." },
      { name: "Inspection sanitaire DGS (annoncée ou inopinée)", detail: "Examine soins, médicaments, dossiers résidents, registre MLML, respect des droits, hygiène HPCI/VigiGerme, qualifications du personnel et plaintes." },
      { name: "Inspection hygiène alimentaire SCAV / OFCO", detail: "Toujours inopinée. Cuisine, offices, frigos, plats témoins, traçabilité, PND, allergènes, étiquetage et fiches HACCP." },
      { name: "Contrôle financier DGCS / DCS", detail: "Audite l'utilisation des subventions, la comptabilité analytique, le respect des ratios ETP et des réserves autorisées." }
    ],
    binder10: [
      "1. Autorisation cantonale d'exploiter & autorisation de diriger à jour + organigramme nominatif",
      "2. Mandat / Contrat de prestations cantonal + dernier budget/comptes révisés",
      "3. Concept institutionnel, concept d'accompagnement et concept bientraitance / MLML",
      "4. Registre actualisé des mesures limitant la liberté (MLML) validées médicalement",
      "5. Liste du personnel avec taux, diplômes vérifiés (équivalences Croix-Rouge/SEFRI si besoin) et extrait casier si requis",
      "6. Preuve des formations continues obligatoires (incendie, BLS-AED, hygiène, bientraitance, IDDSI)",
      "7. Manuel qualité (ISO/SQS/Qualivista), dernière revue de direction et suivi des actions CIRS",
      "8. Concept d'autocontrôle HACCP complet, relevés températures, contrats nuisibles & rapports SCAV/OFCO",
      "9. Concept sécurité au travail MSST (PERCO), rapport d'exercice d'évacuation incendie (ECA/OCIRT) et relevés légionellose ECS",
      "10. Registre des traitements de données nLPD + procédure de gestion de plainte/crise"
    ]
  };

  const DOCUMENTS = [
    { id: "doc-mandat", name: "Mandat / Contrat de prestations", category: "Gouvernance & Finance", status: "Obligatoire", purpose: "Contrat pluriannuel liant la fondation au canton (DGCS/DCS) : mission, places, financement, qualité.", when: "Tous les 3 à 5 ans (+ avenants annuels)." },
    { id: "doc-budget", name: "Budget annuel & Comptes révisés", category: "Gouvernance & Finance", status: "Obligatoire", purpose: "Budget prévisionnel et comptes annuels audités selon CURAVIVA/REKOLE®.", when: "Budget T3/T4 N-1 ; comptes T1/T2 N+1." },
    { id: "doc-rapport-act", name: "Rapport d'activité annuel", category: "Gouvernance & Finance", status: "Obligatoire", purpose: "Bilan qualitatif et chiffré présenté au Conseil de fondation, familles et canton.", when: "Annuel (printemps)." },
    { id: "doc-pv-cf", name: "PV du Conseil de fondation", category: "Gouvernance & Finance", status: "Obligatoire", purpose: "Trace juridique souveraine des décisions stratégiques, signatures et mandats.", when: "À chaque séance (4–6×/an)." },
    { id: "doc-tdb", name: "Tableau de bord mensuel Direction", category: "Gouvernance & Finance", status: "Pilotage interne", purpose: "Occupation, ETP, heures sup, absentéisme, coût denrées, trésorerie et CIRS.", when: "Mensuel (J+10)." },
    { id: "doc-concept-inst", name: "Concept institutionnel", category: "Stratégie & Qualité", status: "Obligatoire (LIPPI/EMS)", purpose: "Identité, valeurs, public accueilli, méthodes d'accompagnement et participation.", when: "Révision tous les 5 ans." },
    { id: "doc-manuel-q", name: "Manuel qualité (ISO / SQS / Qualivista)", category: "Stratégie & Qualité", status: "Certification", purpose: "Cartographie des processus, procédures clés, responsabilités et amélioration continue.", when: "Continu + revue annuelle." },
    { id: "doc-mlml", name: "Concept Bientraitance & Registre MLML", category: "Stratégie & Qualité", status: "Obligatoire (CC)", purpose: "Prévention maltraitance et traçabilité légale de toute mesure limitant la liberté.", when: "Continu + audit trimestriel." },
    { id: "doc-plaisir", name: "Évaluations PLAISIR / BESA / RAI-NH", category: "Soins & Admissions", status: "Obligatoire (OPAS)", purpose: "Mesure standardisée de charge en soins fixant les 12 classes LAMal.", when: "À l'entrée, tous les 6 mois ou changement d'état." },
    { id: "doc-contrat-heb", name: "Contrat d'hébergement résident", category: "Soins & Admissions", status: "Obligatoire", purpose: "Tarifs, prestations incluses/exclues, dépôt de garantie, délais de résiliation et représentant légal.", when: "À chaque admission (+ indexation annuelle)." },
    { id: "doc-haccp", name: "Concept d'autocontrôle HACCP", category: "Restauration & Sécurité", status: "Obligatoire (ODAlOUs)", purpose: "Preuve de maîtrise hygiène alimentaire, températures, PND, traçabilité, allergènes et plats témoins.", when: "Quotidien + révision annuelle." },
    { id: "doc-msst", name: "Concept sécurité au travail (MSST)", category: "Restauration & Sécurité", status: "Obligatoire (CFST)", purpose: "Inventaire des dangers, équipements protection, formation PERCO, ergonomie et suivi LAA.", when: "Révision annuelle." },
    { id: "doc-eca", name: "Plan incendie & évacuation (ECA/AEAI)", category: "Restauration & Sécurité", status: "Obligatoire", purpose: "Organisation défense feu, plans de coupe-feu, rapports maintenance et exercice annuel.", when: "Exercice 1×/an." },
    { id: "doc-nlpd", name: "Registre des traitements nLPD", category: "Droit & SI", status: "Obligatoire (nLPD)", purpose: "Inventaire des données personnelles/sensibles, finalités, durées conservation et sous-traitants.", when: "Continu (maj à chaque nouveau logiciel)." },
    { id: "doc-auth-dir", name: "Dossier autorisation d'exploiter / diriger", category: "Droit & SI", status: "Obligatoire (DGS)", purpose: "Autorisation officielle cantonale nominative du responsable et de la structure.", when: "À chaque changement clé." },
    { id: "doc-regl-pers", name: "Règlement du personnel & CCT", category: "RH & Juridique", status: "Obligatoire", purpose: "Complète la CCT applicable (horaires, pauses, vêtements, piquet, usage IT, confidentialité).", when: "Validé avec CoPe / CF." },
    { id: "doc-deleg-da", name: "Cahier des charges & délégation écrite DA", category: "RH & Juridique", status: "Essentiel", purpose: "Définit seuils de signature financière CHF, actes RH autorisés, piquet et suppléance du directeur.", when: "À l'embauche + entretien annuel." },
    { id: "doc-piquet", name: "Plan annuel de piquet (direction & tech)", category: "RH & Juridique", status: "Opérationnel", purpose: "Tour de rôle, délais d'intervention, indemnisations et respect du repos LTr.", when: "Planifié au trimestre/année." },
    { id: "doc-certif", name: "Certificat de travail suisse (art. 330a CO)", category: "RH & Juridique", status: "Obligatoire sur demande", purpose: "Atteste nature, durée, qualité et comportement avec bienveillance mais vérité.", when: "Intermédiaire (ex. changement chef) ou fin de contrat." },
    { id: "doc-plan-form", name: "Plan de formation continue", category: "RH & Juridique", status: "Obligatoire Qualité", purpose: "Recense besoins métiers, obligations légales (feu/BLS/hygiène) et quota apprentis CFC.", when: "Annuel (budget T3)." }
  ];

  const SOFTWARES = [
    { id: "sw-sadies", name: "Sadies", group: "Dossier résident (DPI/DUI)", desc: "Très répandu dans les EMS romands (VD/GE) : soins, transmissions, intégration PLAISIR/RAI, facturation." },
    { id: "sw-carecoach", name: "CareCoach", group: "Dossier résident (DPI/DUI)", desc: "Solution moderne très implantée en EMS et institutions socio-éducatives suisses." },
    { id: "sw-netcare", name: "NetCare / MediData", group: "Dossier & Facturation", desc: "Outils santé et plateforme nationale d'échange de factures électroniques avec assureurs LAMal." },
    { id: "sw-lobos", name: "LOBOS", group: "Dossier & Admin EMS", desc: "Suite complète suisse EMS/foyers (gestion résidents, facturation, comptabilité, RH)." },
    { id: "sw-polypoint", name: "PolyPoint", group: "Planning & Temps", desc: "Référence absolue des hôpitaux (CHUV/HUG/FHV) et grands EMS pour la planification complexe 24/7 et CCT." },
    { id: "sw-pep", name: "PEP (Planning) / Clockodo", group: "Planning & Temps", desc: "Outils de planification horaire, gestion des piquets, compteurs d'heures sup et vacances." },
    { id: "sw-dpi-hop", name: "DPI HUG / Soarian (CHUV)", group: "Sanitaire hospitalier", desc: "Systèmes d'information cliniques majeurs des hôpitaux universitaires romands." },
    { id: "sw-cara", name: "CARA (DEP romand)", group: "Interopérabilité", desc: "Dossier électronique du patient suisse romand, obligatoire pour l'échange inter-institutions." },
    { id: "sw-abacus", name: "Abacus", group: "Finance & Paie (ERP)", desc: "L'ERP roi des fondations et PME suisses : comptabilité analytique, paie certifiée Swissdec, impôt source, E-factures." },
    { id: "sw-cresus", name: "Crésus", group: "Finance & Paie (ERP)", desc: "Logiciel vaudois historique, très populaire dans les petites/moyennes institutions (salaires, compta)." },
    { id: "sw-sap", name: "SAP", group: "Finance & Paie (ERP)", desc: "Utilisé dans les très grandes structures (CHUV, HUG, grands groupes cliniques)." },
    { id: "sw-optimiso", name: "Optimiso / QualiPro / BlueKanGo", group: "Qualité & CIRS", desc: "Pilotage documentaire ISO/SQS/Qualivista, gestion des risques, audits internes et déclarations CIRS." },
    { id: "sw-egmao", name: "GMAO (ex. Carl Source, Mobility Work)", group: "Technique & Maintenance", desc: "Suivi des tickets pannes, maintenance préventive (CVC, lits, ascenseurs, ECS légionellose)." },
    { id: "sw-menusys", name: "MenuSys / Delegate / Necta", group: "Restauration", desc: "Gestion de menus, fiches recettes, allergènes OIA, calculs coût denrées et étiquetage IDDSI." },
    { id: "sw-epack", name: "Epack Hygiène / HygiControl", group: "HACCP digital", desc: "Relevés températures connectés, traçabilité étiquettes DLC, plan de nettoyage digitalisé pour SCAV/OFCO." },
    { id: "sw-powerbi", name: "Power BI / Excel avancé", group: "Data & Pilotage", desc: "Ton atout différenciant ! Tableaux de bord direction : occupation, ETP, masse salariale, absences, coût denrées." }
  ];

  const RH_DATA = {
    coRules: [
      { topic: "Temps d'essai (art. 335b CO)", rule: "1 mois par défaut, prolongeable par écrit jusqu'à **3 mois max**. Délai de congé : 7 jours civils pendant l'essai." },
      { topic: "Délais de congé (art. 335c CO)", rule: "Par défaut : 1 mois (1re année), 2 mois (2e–9e année), 3 mois (dès 10e année), pour la **fin d'un mois**. Souvent allongé pour les cadres (3–6 mois par contrat/CCT)." },
      { topic: "Congé en temps inopportun (art. 336c CO)", rule: "Protection absolue contre le licenciement pendant maladie/accident (**30 j** 1re année, **90 j** 2e–5e, **180 j** dès 6e), grossesse + 16 sem. après accouchement, service militaire." },
      { topic: "Heures sup (CO) vs Travail sup (LTr)", rule: "**Heures supplémentaires** = entre horaire contractuel (ex. 40 h) et max légal LTr (45/50 h) : compensées ou payées 125 % sauf renonciation écrite cadre ! **Travail supplémentaire** = au-delà de 45/50 h : strictement encadré par LTr." },
      { topic: "Repos quotidien & hebdomadaire (LTr)", rule: "11 h de repos consécutif par 24 h (réductible à 9 h 1×/sem. en moyenne sur 2 sem.). Pause obligatoire dès 5 h 30 travaillées. Dispositions spéciales santé dans **OLT 2**." },
      { topic: "Service de piquet (LTr / OLT 1)", rule: "Maximum 7 jours de piquet par période de 4 semaines (sauf exceptions). Le temps d'intervention + trajet compte intégralement comme temps de travail ! Prime de piquet selon CCT." },
      { topic: "Vacances & 13e salaire", rule: "Minimum légal CO : **4 semaines** (5 sem. jusqu'à 20 ans). Les CCT santé/social offrent généralement **5 à 6 semaines**. Le **13e salaire** est très courant (versé en nov./déc. ou en 2×)." },
      { topic: "Certificat de travail (art. 330a CO)", rule: "Obligatoire à tout moment sur demande (intermédiaire ou final). Doit être **véridique ET bienveillant** : les codes implicites suisses sont scrupuleusement lus par les recruteurs !" }
    ],
    workCertificateCodes: [
      { wording: "« À notre entière / pleine satisfaction »", rating: "Excellent", meaning: "Top performance (équivalent 18–20/20). L'adjectif « entière » ou « très grande » doit figurer dans le texte." },
      { wording: "« À notre bonne satisfaction »", rating: "Bon", meaning: "Travail solide et fiable, sans réserve majeure (équivalent 14–16/20)." },
      { wording: "« À notre satisfaction »", rating: "Moyen / Insuffisant", meaning: "Signal d'alerte ! Pour un cadre suisse, l'absence d'adjectif (« bonne »/« entière ») sous-entend des réserves." },
      { wording: "« S'est efforcé·e de remplir ses tâches… »", rating: "Très négatif", meaning: "Signifie poliment que la personne **n'y est pas parvenue**. Formule quasi rédhibitoire !" },
      { wording: "« Par son dynamisme / sa sociabilité appréciée » (seul)", rating: "Signal faible", meaning: "Souvent utilisé pour masquer un manque de rigueur ou de compétences techniques." },
      { wording: "« Nous lui souhaitons plein succès pour son avenir » (sans « regrets »)", rating: "Neutre / Froid", meaning: "L'employeur ne regrette pas le départ. Un très bon certificat ajoute : « Nous regrettons vivement son départ… »." }
    ],
    cctList: [
      { name: "CCT Santé 21 (Vaud)", scope: "Hôpitaux FHV, EMS AVDEMS, AVASAD/CMS", hours: "41 h 30 – 42 h / sem. (selon statut)", highlights: "Grille salariale publique/parapublique solide, 13e mois, 5 sem. vacances (davantage dès 50–60 ans), congés maternité/paternité étendus, prime nuit/dimanche/piquet." },
      { name: "CCT secteur social parapublic vaudois", scope: "Fondations AVOP / Handicap & Social (ex. Echaud)", hours: "41 h 30 / sem. typique", highlights: "Référence absolue pour le handicap adulte et enfance sur Vaud. Très proche de l'environnement MAS, forte valorisation de la formation continue et piquets encadrés." },
      { name: "CCT EMS genevois (FEGEMS / AGEMS)", scope: "Majorité des EMS privés/associatifs à Genève", hours: "40 h / sem. (100 %)", highlights: "Semaine plus courte que Vaud, salaires attractifs, 13e mois garanti, 5 sem. vacances (6 dès 50 ans), grille par fonctions et annuités." },
      { name: "CCT IMAD (Genève)", scope: "Maintien à domicile genevois (~3 500 collab.)", hours: "40 h / sem.", highlights: "Statut public autonome proche État de Genève, excellente prévoyance (CPEG), mobilités internes nombreuses." },
      { name: "Statuts HUG (GE) & CHUV (VD)", scope: "Hôpitaux universitaires cantonaux", hours: "40 h (HUG) · 41 h 30 (CHUV)", highlights: "Échelles salariales cantonales (ex. classes 14–22 cadres), sécurité de l'emploi élevée, caisses de pension cantonales très avantageuses (CPEG / CPEV)." }
    ],
    faq: [
      { q: "Mon Master MES IAE Paris-Est est-il reconnu en Suisse ?", a: "Oui ! Le métier de directeur adjoint, responsable qualité ou chef de projet n'est **pas une profession réglementée** (contrairement à médecin/infirmier). Votre Master 2 Bac+5 est directement recevable. Pour devenir *Directeur titulaire* d'un EMS, vous compléterez plus tard par le Diplôme fédéral OSMS." },
      { q: "Vaud ou Genève : lequel est le plus intéressant financièrement en frontalier ?", a: "Ça dépend de votre situation familiale ! **Genève** offre des salaires bruts souvent +10 % supérieurs mais prélève l'impôt à la source (optimisable via le statut de **quasi-résident** si ≥ 90 % des revenus du foyer sont en CH). **Vaud** (accord 1983) permet de ne pas payer d'impôt à la source en Suisse et d'être imposé en France (idéal si conjoint en France ou parts familiales)." },
      { q: "LAMal ou CMU frontalier : puis-je changer d'avis plus tard ?", a: "**NON !** Le droit d'option doit être exercé dans les **3 mois** suivant la prise de poste et il est **irréversible** (sauf changement majeur de situation comme déménagement en Suisse ou arrêt activité). Faites une simulation chiffrée précise avant de signer !" },
      { q: "Puis-je travailler à 80 % comme Directeur Adjoint en Suisse ?", a: "Oui, c'est **extrêmement courant et normal** en Suisse romande (ex. l'offre réelle de la Fondation Echaud à 80 % !). Le salaire, les vacances et les cotisations LPP sont simplement proratisés." },
      { q: "Qu'est-ce qu'un « dossier de candidature complet » suisse ?", a: "Toujours fournir en PDF propres : 1) **CV format suisse** (photo pro recommandée, permis G/B précisé, coordonnées, expérience inversée), 2) **Lettre de motivation ciblée** (1 page), 3) **Diplômes**, 4) **Certificats de travail / attestations d'alternance** ! Sans certificats, le dossier est jugé incomplet." },
      { q: "Faut-il un permis de travail avant de postuler ?", a: "Non pour un citoyen UE/AELE : c'est l'employeur suisse qui vous délivre le contrat de travail avec lequel la demande de **Permis G (frontalier)** ou **Permis B (résident)** est effectuée." },
      { q: "Quelle est la règle sur le télétravail frontalier ?", a: "Depuis l'accord franco-suisse pérennisé (2023), un frontalier peut télétravailler jusqu'à **40 %** de son temps de travail annuel depuis la France sans changer de régime fiscal (surtout crucial pour éviter une requalification fiscale/URSSAF). Attention : au-delà de 25 %, vérifier l'impact cotisations sociales si non couvert par l'accord cadre UE !" },
      { q: "Quelle est la différence entre un certificat de travail français et suisse ?", a: "En France, le certificat mentionne juste dates et poste. En Suisse (**art. 330a CO**), il décrit vos missions, évalue vos compétences, votre comportement et le motif de départ — avec un véritable **code sémantique** lu à la loupe par les recruteurs !" },
      { q: "Peut-on négocier le salaire en Suisse dans un EMS/fondation ?", a: "En CCT (Santé 21, EMS GE, sociale VD), le salaire suit une **classe de fonction + années d'expérience (annuités)**. Vous ne négociez pas librement le plafond, mais vous pouvez négocier **la classe d'entrée et la reprise d'annuités** (ex. votre alternance MAS et expérience gestion)." },
      { q: "Quel est l'usage concernant le « piquet » pour un DA ?", a: "Dans les établissements 24/7 (EMS, foyers handicap multi-sites), le DA participe souvent au **tour de piquet direction** (ex. 1 semaine sur 3 ou 4) pour gérer les urgences graves hors horaires de bureau. Le permis de conduire + véhicule personnel sont quasi systématiquement exigés." },
      { q: "Comment réagir si une équipe me demande un certificat intermédiaire ?", a: "C'est un **droit légal** en Suisse (art. 330a CO) et cela ne signifie pas toujours que le collaborateur veut partir (ex. changement de chef, validation de parcours). Ne jamais le prendre personnellement !" },
      { q: "Comment se déroule un entretien annuel en Suisse ?", a: "On parle souvent d'**entretien d'évaluation et de développement (EED)** ou d'entretien périodique : bilan objectifs N, compétences clés, climat de travail, besoins formation continue et fixation de 3–5 objectifs SMART N+1." },
      { q: "Quel préavis respecter quand on est en alternance en France ?", a: "Planifier la fin de contrat d'alternance/M2 (généralement août/septembre 2027) et lancer les candidatures actives dès **janvier–avril 2027** pour viser une prise de poste en **septembre/octobre 2027** (les processus cadres durent 2 à 3 mois en Suisse)." },
      { q: "Comment éviter les conflits lors du rachat ou d'une absence longue maladie ?", a: "En Suisse, dès 30 jours d'arrêt maladie, préparer une **détection précoce AI** (possible avec l'accord du salarié) et coordonner étroitement avec l'assureur **IJM** (médecin-conseil possible) dans le respect strict du secret médical." }
    ],
    interviewQuestions: [
      { q: "1. Pourquoi voulez-vous travailler en Suisse, et précisément dans le canton de Vaud / Genève ?", strat: "Éviter l'argument « salaire ». Valoriser la qualité du système suisse, la culture du consensus, la gouvernance fondation/canton et votre attachement géographique durable (bassin lémanique)." },
      { q: "2. Quelle différence faites-vous entre une MAS française et notre institution (LIPPI / EMS) ?", strat: "Citer précisément : financement LIPPI ou 3 étages LAMal/OPAS, rôle DGS/DGCS vs DCS, CCT cantonale, faîtières (AVOP/INSOS/FEGEMS/AVDEMS) et absence d'ARS/HAS." },
      { q: "3. Comment gérez-vous la transition culturelle France → Suisse dans le management ?", strat: "Humilité, écoute active, respect de la ponctualité, recherche du consensus et pré-alignement bilatéral. Ne jamais dire « en France on fait comme ça »." },
      { q: "4. Que représente pour vous le rôle de Directeur Adjoint face au Directeur ?", strat: "Interprète bidirectionnel et bras droit loyal : exécuter la délégation écrite, sécuriser les services support, remonter les signaux faibles sans court-circuiter ni exposer le Directeur." },
      { q: "5. Comment supervisez-vous des services support que vous ne maîtrisez pas techniquement (cuisine, technique) ?", strat: "Posture de facilitateur et pilote d'indicateurs : écouter les experts (chef cuisine, concierge), maîtriser le cadre légal (LDAl/OHyg/MSST/ECA) et gérer les interfaces avec le soin." },
      { q: "6. Le SCAV (GE) ou l'OFCO (VD) arrive demain à l'improviste en cuisine. Que vérifiez-vous ?", strat: "Citer sans hésiter : concept HACCP vivant, relevés températures (+65 °C chaud, refroidissement ≤ 2 h, ≤ +5 °C frais), **plats témoins**, traçabilité/DLC secondaires, PND et **14 allergènes OIA**." },
      { q: "7. Comment gérez-vous le risque de fausse route et de dénutrition en établissement ?", strat: "Mentionner le standard **IDDSI (0–7)**, la prescription après bilan du **logopédiste**, le rôle de la **diététicienne ASDD**, le dépistage MNA/pesée et le **Finger Food** en PAA." },
      { q: "8. Parlez-nous de votre expérience face à un événement indésirable grave.", strat: "Décrire le réflexe **culture juste / CIRS**, sécurisation immédiate, transparence famille, analyse **ALARM/REX** et connaissance des déclarations cantonales (DGS/APEA/SCAV)." },
      { q: "9. Qu'attendez-vous d'un Conseil de fondation, et comment préparez-vous un dossier ?", strat: "Dossier envoyé 7–10 j avant, concis, chiffré en CHF/ETP, **3 variantes + recommandation**, pas de surprise en séance." },
      { q: "10. Quel est votre rapport à la Commission du personnel (CoPe) et aux syndicats (SSP/SIT) ?", strat: "Partenariat loyal, transparence, consultation anticipée, respect scrupuleux de la CCT et de la paix du travail." },
      { q: "11. Comment pilotez-vous un budget sous contrainte (ex. déficit d'occupation ou hausse énergie) ?", strat: "Suivi mensuel occupation + masse salariale + coût denrées/loyer/énergie, tableaux Power BI, alertes précoces dès T1 et dialogue transparent avec le RAF et la tutelle." },
      { q: "12. Que signifie pour vous la directive MSST / PERCO et votre responsabilité ?", strat: "Sécurité au travail systématique (CFST/SUVA), prévention chutes/TMS/accidents LAA, exercices incendie ECA/OCIRT annuels — responsabilité pénale directe de la direction !" },
      { q: "13. Comment réagissez-vous face à une suspicion de maltraitance ou une mesure MLML ?", strat: "Tolérance zéro, protection immédiate du résident, respect strict du **Code civil (art. 383–385)**, validation médicale, traçabilité et signalement APEA/TPAE/DGS si nécessaire." },
      { q: "14. Un collaborateur performant vous réclame un certificat de travail intermédiaire. Comment réagissez-vous ?", strat: "C'est un droit légal (art. 330a CO) : l'accueillir calmement, rédiger avec véracité et bienveillance (codes suisses exacts) et en profiter pour prendre son pouls." },
      { q: "15. Quelle est votre maîtrise du Code des obligations (CO) et de la LTr ?", strat: "Connaissance solide : essai 1–3 mois, délais congé, protection art. 336c, repos 11 h, piquet (OLT 1/2), heures sup vs travail sup, 13e mois." },
      { q: "16. Que savez-vous de la réforme EFAS et de son impact sur les établissements ?", strat: "Financement uniforme voté nov. 2024 : clé **26,9 % cantons / 73,1 % assureurs LAMal** (2028 stationnaire/ambulatoire, 2032 EMS/domicile) → fort virage ambulatoire et domicile." },
      { q: "17. Comment abordez-vous la nLPD (protection des données) au quotidien ?", strat: "Registre des traitements, gestion stricte des accès DPI/RH (désactivation jour J des départs), confidentialité dossiers papier, sécurité cyber et notification des violations graves." },
      { q: "18. Êtes-vous disponible pour le service de piquet et les déplacements inter-sites ?", strat: "Répondre clairement oui (avec permis + véhicule), en montrant que vous comprenez les règles LTr/OLT et l'organisation de la continuité 24/7." },
      { q: "19. Quelles sont vos prétentions salariales ?", strat: "Donner une fourchette réaliste calée sur la CCT du canton (ex. 100–120k CHF à 100 % sur VD/GE selon poste) et dire que vous êtes ouvert à l'application de la grille institutionnelle et à la reconnaissance de votre parcours." },
      { q: "20. Avez-vous des questions pour nous ?", strat: "Toujours poser 3 questions de niveau cadre : 1) Priorités des 6 premiers mois ? 2) Périmètre exact de la délégation écrite Directeur ↔ DA ? 3) Projets qualité/restauration/travaux à venir (ex. SQS, Qualivista, EFAS) ?" }
    ],
    plan306090: [
      { phase: "Jours 1 – 30 · Observer & Écouter (Zéro réforme !)", points: ["Faire un entretien individuel (30 min) avec chaque responsable support, ICUS, assistante de direction et concierge.", "Faire le tour de maison quotidien : cuisine, buanderie, technique, unités — retenir les prénoms.", "Lire tous les documents clés : mandat cantonal, budget, comptes, délégation écrite DA, manuel qualité, rapport SCAV/OFCO, PV CF.", "Participer aux « dix heures » et observer les colloques sans prendre toute la place."] },
      { phase: "Jours 31 – 60 · Cartographier & Sécuriser", points: ["Établir une synthèse factuelle (forces, irritants, risques critiques HACCP/MSST/ECA/nLPD/MLML) partagée en bilatérale avec le Directeur.", "Lancer 2–3 victoires rapides visibles (ex. un ticket GMAO bloqué depuis 6 mois, un tableau simple d'occupation/denrées, clarification d'une procédure).", "Prendre en main le rythme du CODIR/Coordination support (ODJ anticipé + PV QFQ).", "Nouer les contacts externes : gestionnaire DGCS/DCS, BRIO/Info-EMS, référent faîtière."] },
      { phase: "Jours 61 – 90 · Piloter & Structurer", points: ["Proposer une feuille de route annuelle priorisée (max 3–4 chantiers) alignée avec le Directeur et le Conseil de fondation.", "Mettre en place le tableau de bord mensuel (occupation, ETP, absentéisme, coût denrées, CIRS, maintenance).", "Réaliser un premier audit interne croisé bienveillant (ex. cuisine/IDDSI ou sécurité incendie).", "Demander un feedback formel au Directeur à J+90 pour ajuster la délégation et valider l'essai."] }
    ]
  };

  D.QUALITY_TOOLS = QUALITY_TOOLS;
  D.ADVERSE_EVENTS = ADVERSE_EVENTS;
  D.REX_GUIDE = REX_GUIDE;
  D.INSPECTION_GUIDE = INSPECTION_GUIDE;
  D.DOCUMENTS = DOCUMENTS;
  D.SOFTWARES = SOFTWARES;
  D.RH_DATA = RH_DATA;
})();
