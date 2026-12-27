/* ==========================================================================
   Mosaïque Suisse · VD & GE — Cours complet Poste 2541 État de Genève
   (Adjoint·e de direction finances & RH — SASLP / SASAJ / SPS / SEASP)
   Construit à partir de l'offre officielle ge.ch n°2541 et du parcours
   Master 2 Management des Établissements de Santé / secteur médico-social.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const COURS_2541 = {
    offerSummary: {
      ref: "2541",
      title: "Adjoint·e de direction finances & RH (administrateur·trice SASLP / SASAJ / SPS / SEASP)",
      department: "DIP — Département de l'instruction publique, de la formation et de la jeunesse",
      office: "DGOCEJ — Service des finances et du contrôle de gestion (OCEJ)",
      rate: "80 % à 100 %",
      contract: "CDI",
      salaryClass: "Classe 20 (échelle État de Genève — ordre indicatif ~105'000 à 145'000 CHF brut/an à 100 % selon annuités LTrait)",
      published: "18 décembre 2026",
      deadline: "17 janvier 2027",
      startDate: "1er juin 2027 (disponibilité proposée : 1er juillet 2027 — Scénario B)",
      location: "Route des Jeunes 1E – 1227 Les Acacias (Genève)",
      url: "https://www.ge.ch/offres-emploi-etat-geneve/liste-offres/2541",
      missions: [
        "Fournir à la DGOCEJ et aux directions des 4 services les informations fiables nécessaires au pilotage.",
        "Proposer des solutions aux chef·fe·s de service liées au contrôle et au pilotage.",
        "Relayer les attentes d'élaboration budgétaire et assurer le **contrôle budgétaire** des 4 services.",
        "Garantir l'application des décisions budgétaires et de répartition des ressources fixées par la DGOCEJ.",
        "Mettre en place le **Système de Contrôle Interne (SCI)** en lien avec les fonctions support selon planification validée.",
        "Produire les **indicateurs quantitatifs & qualitatifs** et tenir à jour le **référentiel des processus admin & financiers**.",
        "Veiller au développement et bon usage des outils IT ; être répondant·e auprès de l'**OCSIN** et de la **DOSI**.",
        "Être répondant·e vis-à-vis des prestations support de l'OCEJ et du DIP (**Finances, RH, Direction logistique DIP**).",
        "Assurer l'interface entre **SASLP / SASAJ / SPS / SEASP** et les services centraux du DIP pour l'administration."
      ],
      profile: [
        "Bachelor HEG (finances, contrôle de gestion), Licence universitaire ou formation équivalente en gestion admin/financière.",
        "Expérience de 3 à 5 ans sur poste équivalent (santé/social & administration cantonale appréciés).",
        "Analyse de processus métiers et/ou informatiques complexes, aptitude participative, management d'équipe.",
        "Connaissance de l'administration et de la législation genevoises.",
        "S'affirmer avec doigté, écoute, innovation, identification des dysfonctionnements et priorisation."
      ]
    },

    compatibility: {
      overallScore: 82,
      previousScore: 65,
      summary: "Votre profil actualisé (bilan MAS complet, contrats signés vérifiés et maîtrise documentée de MCH2/LGAF/SCI/AIMP) cumule près de **4,5 ans d'expérience opérationnelle et d'encadrement** et couvre déjà fortement les piliers Finances, SI, RH et Gouvernance. Deux leviers restent à consolider en situation réelle pour atteindre **> 95 % d'opérationnalité Day 1** : la pratique directe du droit public genevois (LPAC/LIPAD/AIMP) et la prise en main de **SAP Secteur public État de Genève**.",
      pillars: [
        { label: "Formation & Diplôme (Licence Éco-Gestion + M2 MES)", score: 95, status: "Très fort", proof: "Adéquation directe avec l'exigence Bachelor HEG / Licence gestion admin & financière (fin cours M2 : 18 juin 2027).", nextStep: "Valoriser l'attestation de scolarité M2 et le relevé M1 dans le dossier PDF.", targetTab: "diagnostic" },
        { label: "Processus, Data & Interface SI (OCSIN / DOSI)", score: 95, status: "Différenciant", proof: "Déploiement NetVie/NetSoins, formation interne 2 h (4 métiers), 9 web apps terrain documentées (SAV/MCO), Power BI, migration FOO vers Teams.", nextStep: "Se familiariser avec la gouvernance AMOA État de GE (tickets OCSIN/DOSI).", targetTab: "ocej" },
        { label: "RH, Plannings & Conduite du changement", score: 90, status: "Très fort", proof: "Planning plateforme (cycles 6 sem., tranches M1/M2/M3, CSE, ~34 vac./m. économisées), immersion 4 jours, absentéisme 26,7 %.", nextStep: "Transposer vos réflexes CCN 51/CSE au cadre statutaire LPAC/EED.", targetTab: "rh-quiz" },
        { label: "Finances, Budget & Contrôle analytique", score: 85, status: "Solide", proof: "Analyse déficit > 1 M€, coût réel ETP/vacants, PPI 5 ans, facturation CEGI, audit Resid-ESMS, obtention effective d'un CNR.", nextStep: "Automatiser la lecture en 6 classes MCH2 et disponible réel (exercices 1–6, 13–14).", targetTab: "mch2" },
        { label: "Qualité, Risques & Reporting (Rapport d'activité)", score: 85, status: "Solide", proof: "Règlement de fonctionnement, DUERP, Ageval, inspection ARS, coordination Rapport d'activité 2025–2026 & responsabilité confiée pour 2027.", nextStep: "Formaliser une matrice RCM COSO et la séparation des 4 fonctions.", targetTab: "sci" },
        { label: "Écosystème OCEJ & Public vulnérable", score: 80, status: "Bon", proof: "Expérience quotidienne handicap/enfance/familles, état des lieux CAA (48 résidents), ActioMas, mémoire conceptuel Vaujany.", nextStep: "Mémoriser les flux financiers et KPIs propres à SASLP, SASAJ, SPS et SEASP.", targetTab: "ocej" },
        { label: "Droit public GE & Marchés publics (LPAC / LIPAD / AIMP)", score: 60, status: "À ancrer", proof: "Bases théoriques acquises (LGAF, LPAC, LTrait Classe 20, LIPAD, seuils AIMP/simap.ch) + culture RGPD/CNIL.", nextStep: "Passer le MOOC CNIL RGPD et réviser les cas AIMP / LIPAD (exos 9 & 15).", targetTab: "rh-quiz" },
        { label: "Pratique directe Administration GE & SAP État", score: 55, status: "Priorité Day 1", proof: "Maîtrise d'Excel avancé, Power BI et bases SAP, mais première expérience dans l'administration cantonale genevoise.", nextStep: "Travailler le Playbook SAP (FM/PSM), le plan 30/60/90 jours et les 5 modèles Day 1.", targetTab: "day1" }
      ]
    },

    folderAudit: {
      acquired: [
        {
          domain: "Comptabilité, Finance & Budget santé (Acquis fort)",
          source: "Licence Éco-Gestion Santé & Master 2 MES (IAE Paris-Est)",
          proof: "EPRD, PGFP, bilan, compte de résultat, CAF, comptabilité analytique, coûts complets/partiels et BFR normatif.",
          pitch: "Vous maîtrisez déjà parfaitement la logique budgétaire, analytique et le contrôle de gestion — il suffit de traduire vos réflexes **PCG/EPRD** en **MCH2/LGAF**."
        },
        {
          domain: "Diagnostic financier, CNR obtenu & Resid-ESMS",
          source: "Expérience Adjoint de direction — secteur médico-social",
          proof: "Diagnostic d'un déficit multi-structures (**> 1 M€**), coût réel des postes vacants, **PPI 5 ans**, facturation **CEGI**, audit/rattrapage **Resid-ESMS** et montage **CNR/PAI ayant abouti à l'obtention effective d'un Crédit Non Reconductible (CNR)**.",
          pitch: "Preuve rare dès le début de carrière : vous savez défendre une ressource publique, fiabiliser une base tutelles et chiffrer un plan de redressement."
        },
        {
          domain: "Pilotage RH, Plannings plateforme & Immersion terrain",
          source: "Expérience Adjoint de direction — RH & planification 24/7",
          proof: "Diagnostic absentéisme (**26,7 %, concentration des arrêts**) + refonte planning **logique de plateforme** (MAS, AJ, MDRA — tranches M1/M2/M3, cycles 6 sem., **passage CSE**, enquête anonyme, ~34 vac./m. économisées) + **immersion 4 jours** en unité AS (travail prescrit vs réel).",
          pitch: "Répond directement à la dimension **RH, allocation des ressources et pilotage participatif** du poste 2541."
        },
        {
          domain: "Pilotage SI NetVie, Formation interne & Migration Teams",
          source: "Master 2 MES (SI) & pilotage applicatif médico-social",
          proof: "Pilotage **NetVie/NetSoins** (lien **SERAPHIN-PH** & **DLU**), **atelier de formation interne de 2 h pour 4 corps de métier**, structuration du plan d'action annuel **FOO** avec **migration d'Excel vers Microsoft Teams** et plans d'accompagnement automatisés.",
          pitch: "Atout majeur pour jouer le rôle d'**interface métier (AMOA) auprès de l'OCSIN et de la DOSI**."
        },
        {
          domain: "Suite applicative terrain & Documentation de passation",
          source: "Portfolio technique & maintenance continue (MCO/SAV)",
          proof: "Conception, déploiement et suivi d'applications web/mobiles sécurisées RGPD (planning temps réel SharePoint, onboarding, heures sup/Octime, stocks pharmacie BDPM/ANSM, repas/compta, don mobilier RSE), **documentées techniquement pour assurer la passation**.",
          pitch: "Preuve concrète d'esprit structuré, d'innovation pragmatique et de **sens de la continuité de service**."
        },
        {
          domain: "Gouvernance, Risques, Inclusion & Rapport d'activité 2027",
          source: "Expérience médico-sociale — Qualité & Instances",
          proof: "Règlement de fonctionnement, **DUERP**, **Ageval** (EI/FOO), préparation **inspection ARS**, instances (CODIR, COPIL, CVS), **état des lieux CAA en 3 volets (48 résidents)**, *ActioMas*, **coordination du Rapport d'activité 2025–2026 et responsabilité confiée de la production du rapport d'activité 2027**.",
          pitch: "Vous savez produire un reporting institutionnel fiable et préparer des contrôles de tutelle sans impro."
        },
        {
          domain: "Conduite du changement & Recherche appliquée M2",
          source: "Master 2 MES — Mémoire conceptuel & Sociologie des organisations",
          proof: "Mémoire conceptuel *« Co-construction et appropriation des outils numériques en établissement médico-social »* (modèle **F.-X. de Vaujany** : rationnel, sociopolitique, psychocognitif), Crozier & Friedberg, TAM.",
          pitch: "Parfait pour **« s'affirmer avec doigté »** face à 4 chef·fe·s de service autonomes."
        },
        {
          domain: "Pilotage de flux nationaux sous KPIs (Agent de Maîtrise)",
          source: "Expérience antérieure vérifiée — TRUSK (sept. 2022 – juin 2025)",
          proof: "**Dispatcher statut Agent de Maîtrise (CDI)** : dispatch national J+1/temps réel, objectifs chiffrés (courses décalées **< 1,5 %**, traitement incidents **< 3–5 min**, respect process **> 90 %**, maîtrise des coûts de subvention, suivi qualité Typeform) et recrutement prestataires.",
          pitch: "Renforce votre légitimité sur la durée (**~4,5 ans cumulés**), la culture KPI et la maîtrise opérationnelle des coûts."
        },
        {
          domain: "Service public, Bilingue Anglais C1 & Gestion documentaire",
          source: "Expériences vérifiées (La Poste, Sitel, PAPREC, McDonald's) & TOEIC",
          proof: "Relation client **bilingue anglais pro (C1 / TOEIC 935)**, accueil d'usagers en difficulté & tenue de caisse/guichet (**La Poste**), courrier multi-sites & **documents comptables fournisseurs** (**PAPREC**), normes hygiène/sécurité HACCP (**McDonald's**).",
          pitch: "Garantit rigueur, confidentialité, polyvalence et aisance face aux publics vulnérables et partenaires internationaux."
        }
      ],
      gaps: [
        {
          topic: "Pratique directe de SAP Secteur public (FI / CO / FM-PSM / MM)",
          urgency: "Priorité Day 1",
          why: "L'État de Genève pilote ses engagements, centres financiers et contrôles de crédit dans **SAP**. Maîtriser la chaîne **DA → BC → GR → IR** et les centres financiers dès le jour 1 accélère immédiatement votre intégration.",
          targetTab: "day1"
        },
        {
          topic: "Comptabilité publique suisse MCH2 & LGAF (D 1 05)",
          urgency: "Critique",
          why: "Traduire définitivement vos automatismes PCG/EPRD en **6 classes MCH2**, compte de résultats à 3 échelons, activation Classe 5 vs fonctionnement Classe 3, **frein au déficit** et **douzièmes provisoires**.",
          targetTab: "mch2"
        },
        {
          topic: "Contrôle budgétaire d'État (Engagé / Disponible / Forecast)",
          urgency: "Critique",
          why: "Maîtriser le **disponible réel** (`Voté − Réalisé − Engagé`), la spécialité LGAF (compensations intra-groupe), la décomposition volume/prix et le forecast corrigé des saisonnalités.",
          targetTab: "budget"
        },
        {
          topic: "Système de Contrôle Interne (SCI / COSO) & Audit public GE",
          urgency: "Critique",
          why: "Savoir bâtir une matrice **RCM** concrète, vérifier la **séparation des 4 fonctions**, auditer une facturation ou des droits d'accès et préparer un passage du **SAI** ou de la **Cour des comptes GE**.",
          targetTab: "sci"
        },
        {
          topic: "Marchés publics suisses (AIMP 2019 / RMP Genève)",
          urgency: "À automatiser",
          why: "Appliquer sans hésiter les seuils cantonaux (gré à gré, invitation, ouverte/sélective `simap.ch`) et repérer tout fractionnement artificiel (notamment achats IT/logistique).",
          targetTab: "sci"
        },
        {
          topic: "Écosystème exact DIP / DGOCEJ / SASLP / SASAJ / SPS / SEASP",
          urgency: "Critique",
          why: "Connaître dès la semaine 1 le mandat, les volumes, les risques financiers et les KPIs de chacun des **4 services** du périmètre ainsi que le rôle exact d'**OCSIN / DOSI / Logistique DIP**.",
          targetTab: "ocej"
        },
        {
          topic: "Droit public genevois (LPAC / LTrait / LIPAD / CPEG)",
          urgency: "Critique",
          why: "Distinguer clairement fonction publique cantonale et droit privé : **LPAC/RPAC** (période probatoire 2 ans, EED, droit d'être entendu), **LTrait Classe 20**, **CPEG**, **IJM/LAA** et protection des données sensibles **LIPAD**.",
          targetTab: "rh-quiz"
        }
      ],
      applicationStrategy: [
        "**Échéance impérative : 17 janvier 2027** — Postulation **exclusivement en ligne sur ge.ch** (dossiers papier, mail ou incomplets automatiquement écartés).",
        "**Dossier PDF complet** : CV suisse **2 pages**, Lettre de motivation **1 page**, **Portfolio des 12 applications live**, copies de diplômes (Licence Éco-Gestion + attestation scolarité M2 + TOEIC 935) et certificats/attestations d'employeurs (**Fondation, TRUSK, Sitel, La Poste, PAPREC, McDonald's**).",
        "**Scénario B validé pour la prise de fonction** : fin des cours M2 le **18 juin 2027**, disponibilité proposée dès le **1er juillet 2027** (rupture amiable anticipée après passation ordonnée de vos dossiers et outils).",
        "**Objectif avant entretiens & Day 1** : viser **> 85 % sur les 18 QCM** et **16 / 16 exercices corrigés**, plus la lecture fluide du **Kit Day 1 (plan 30/60/90, SAP, modèles et crises)**."
      ]
    },

    mch2Finance: {
      intro: "En France (cours Aubert & Tcheng), vous avez travaillé sur le PCG, la M22 (EHPAD/MAS), l'EPRD et le PGFP. À l'État de Genève, la comptabilité et le budget suivent le **Modèle comptable harmonisé 2 (MCH2)** et la **Loi sur la gestion administrative et financière de l'État (LGAF — D 1 05)**.",
      bridge: [
        { fr: "PCG / M22 (plan comptable ESMS)", ch: "MCH2 (plan comptable public suisse)", detail: "Même logique en partie double mais structurée pour la transparence politique et le suivi par nature/fonction." },
        { fr: "EPRD (État prévisionnel recettes & dépenses)", ch: "Budget annuel voté par le Grand Conseil", detail: "Autorisation juridique stricte de dépenser (enveloppe votée par groupe de comptes et mission)." },
        { fr: "PGFP (Plan global financement pluriannuel)", ch: "PFI (Plan financier quadriennal d'investissement)", detail: "Planification à 4 ans des investissements IT, bâtiments, projets et de leur financement." },
        { fr: "ERRD / Compte administratif", ch: "Comptes annuels d'État (rapport de gestion)", detail: "Comparaison obligatoire entre **Budget voté** et **Réalisé** avec justification des écarts significatifs." },
        { fr: "CPOM / Crédits CNR", ch: "Contrat de prestations / Crédits supplémentaires", detail: "Toute dépense imprévue hors enveloppe nécessite une procédure formelle (crédit supplémentaire ou virement autorisé)." },
        { fr: "CAF (Capacité d'autofinancement)", ch: "Autofinancement & Degré d'autofinancement", detail: "Autofinancement = résultat + amortissements + variations provisions. Degré = autofinancement / investissements nets (cible saine ≥ 80–100 %)." },
        { fr: "Dotation aux amortissements (comptable)", ch: "Amortissement linéaire selon durée d'utilité MCH2", detail: "En MCH2, l'investissement passe dans le **compte des investissements** (activé au bilan) puis est amorti linéairement au compte de résultats." },
        { fr: "Contrôle CRC (Chambre régionale comptes)", ch: "Cour des comptes GE + SAI (Audit interne)", detail: "Contrôle financier, légalité, économicité et efficience des politiques publiques." },
        { fr: "Réserve / report à nouveau", ch: "Réserve conjoncturelle / Fortune ou découvert", detail: "Encadré par le mécanisme légal du **frein au déficit**." },
        { fr: "Masse salariale CCN 51/66", ch: "Charges de personnel (Grille LTrait classes 1–33)", detail: "Budget construit en **ETP autorisés** × coût moyen chargé (salaire base + 13e + annuités + CPEG/AVS/LAA)." }
      ],
      classes: [
        { cls: "Classe 1", name: "Actifs (Bilan)", desc: "Patrimoine financier (trésorerie, créances) et **patrimoine administratif** (bâtiments, IT, équipements nécessaires aux missions publiques)." },
        { cls: "Classe 2", name: "Passifs (Bilan)", desc: "Dettes courantes, provisions, emprunts, fonds affectés et capital propre / découvert cumulé." },
        { cls: "Classe 3", name: "Charges de fonctionnement", desc: "30 Personnel (salaires, CPEG, AVS) · 31 Biens & services · 33 Amortissements · 36 Transferts & **subventions versées** (crèches, placements, institutions)." },
        { cls: "Classe 4", name: "Revenus de fonctionnement", desc: "40 Impôts · 42 Taxes & émoluments (ex. autorisations) · 46 Transferts reçus (Confédération/communes) · 49 Imputations internes." },
        { cls: "Classe 5", name: "Dépenses d'investissement", desc: "Achats durables dépassant le seuil d'activation (ex. projets IT OCSIN, aménagements locaux, mobilier lourd)." },
        { cls: "Classe 6", name: "Recettes d'investissement", desc: "Subventions d'investissement reçues, participations ou ventes d'actifs." }
      ],
      resultLevels: [
        { level: "1er échelon — Résultat opérationnel", formula: "Revenus opérationnels (4x) − Charges opérationnelles (3x, hors financier/extraordinaire)", meaning: "Mesure la performance courante de gestion des services (hors effets exceptionnels ou dette)." },
        { level: "2e échelon — Résultat financier", formula: "Revenus financiers (intérêts, participations) − Charges financières (intérêts dette)", meaning: "Reflète le poids du financement et de la dette cantonale." },
        { level: "3e échelon — Résultat extraordinaire & Global", formula: "Opérationnel + Financier + Résultat extraordinaire", meaning: "Solde final présenté au Grand Conseil et soumis aux règles du frein au déficit." }
      ],
      lgafPrinciples: [
        { title: "Annualité", detail: "Le budget est voté pour une année civile (1er janv. – 31 déc.). Les crédits non utilisés tombent en principe en fin d'exercice (sauf report autorisé)." },
        { title: "Spécialité (qualitative & quantitative)", detail: "Un crédit est voté pour un **but précis** et un **montant maximal** : on ne déplace pas librement du budget IT vers des subventions ou des salaires sans autorisation." },
        { title: "Universalité (produit brut)", detail: "Pas de compensation cachée ! On inscrit 100 % des charges et 100 % des recettes séparément (jamais juste le solde net)." },
        { title: "Équilibre & Frein au déficit", detail: "Le Conseil d'État doit présenter un budget équilibré (règles strictes d'assainissement en cas de déficit conjoncturel/structurel)." },
        { title: "Économie, Efficience & Efficacité (les 3E)", detail: "Toute dépense publique doit être justifiée : acheter au juste prix (économie), maximiser le rapport résultat/moyens (efficience), atteindre l'objectif politique (efficacité)." },
        { title: "Douzièmes provisoires", detail: "Si le budget n'est pas voté au 1er janvier, l'administration dépense au max **1/12e par mois** du budget précédent pour les seules dépenses indispensables." }
      ]
    },

    budgetControl: {
      phases: [
        { num: 1, when: "Fév. – Avr. N-1", title: "Cadrage & Lettre de politique budgétaire", detail: "Le Conseil d'État et la Direction générale des finances fixent les plafonds (croissance masse salariale, enveloppe subventions, priorités politiques, ETP)." },
        { num: 2, when: "Avr. – Juin N-1", title: "Recueil des besoins (rôle clé du poste 2541 !)", detail: "Vous consultez les 4 chef·fe·s de service (SASLP, SASAJ, SPS, SEASP), challengez leurs demandes avec des preuves chiffrées (volumes, placements, dossiers) et distinguez *obligatoire* vs *souhaitable*." },
        { num: 3, when: "Juil. – Août N-1", title: "Consolidation & Arbitrages DGOCEJ / DIP", detail: "Synthèse des demandes, scénarios d'arbitrage, défense devant la DGOCEJ et le Secrétariat général du DIP." },
        { num: 4, when: "Sept. – Déc. N-1", title: "Dépôt & Vote du Grand Conseil", detail: "Commission des finances puis vote en plénière (loi budgétaire). Préparation des réponses aux questions parlementaires." },
        { num: 5, when: "Janv. – Nov. N", title: "Exécution, Contrôle budgétaire & Forecast", detail: "Suivi mensuel **Voté / Engagé / Réalisé / Disponible / Atterrissage (Forecast)**, blocage des dérapages et demandes éventuelles de crédits supplémentaires." },
        { num: 6, when: "Déc. N – Fév. N+1", title: "Bouclement annuel & Comptes", detail: "Passation des écritures de régularisation (charges à payer, produits à recevoir), justification des écarts et restitution au contrôle interne." }
      ],
      coreFormulas: [
        { name: "Budget disponible", formula: "Budget voté − Réalisé − Engagé (bons de commande / contrats signés)", note: "Indicateur vital pour éviter tout dépassement de crédit légal." },
        { name: "Écart budgétaire absolu & %", formula: "(Réalisé − Budget) et (Réalisé − Budget) / Budget × 100", note: "Toujours commenter les écarts > ±5 % ou > seuil défini (ex. 20'000 CHF)." },
        { name: "Atterrissage annuel (Forecast)", formula: "Réalisé cumulé + Engagements fermes restants + Projection mois restants", note: "Permet d'alerter la DGOCEJ dès juin/juillet avant qu'il ne soit trop tard." },
        { name: "Décomposition Volume vs Prix", formula: "Écart Volume = (Q réelle − Q budget) × P budget · Écart Prix = (P réel − P budget) × Q réelle", note: "Ex. : explosion du coût des placements SPS/SASLP = plus d'enfants (volume) ou tarif journalier plus élevé (prix) ?" },
        { name: "Suivi masse salariale", formula: "ETP réalisés vs ETP autorisés + Coût moyen ETP + Remplacements maladie/vacances", note: "Raisonner en **ETP (Équivalent Temps Plein)** et jamais seulement en nombre de têtes." }
      ],
      serviceKpis: [
        { service: "SASLP", quant: "Nb places autorisées, taux d'occupation lieux placement, délai traitement autorisations, nb inspections/an", qual: "Conformité protection mineurs, délai suivi signalements, satisfaction partenaires" },
        { service: "SASAJ", quant: "Nb places accueil de jour (crèches/APEC) autorisées, montant subventions versées, nb visites surveillance", qual: "Respect ratios encadrement, taux conformité sécurité/hygiène, délai réponse parents/communes" },
        { service: "SPS", quant: "Nb élèves en pédagogie spécialisée (IP/institutions), coût moyen/élève, ETP enseignants/éducateurs", qual: "Taux de continuité parcours, délais d'orientation, adéquation ressources vs besoins" },
        { service: "SEASP", quant: "Nb mandats d'évaluation / médiation / droit de visite ouverts, délai moyen rendu rapport au juge (TPAE/Tribunal), charge/intervenant", qual: "Taux respect délais judiciaires, taux dossiers clôturés sans retour conflictuel, satisfaction magistrats" }
      ]
    },

    sciAndProcesses: {
      cosoComponents: [
        { num: 1, name: "Environnement de contrôle", detail: "Intégrité, éthique, organigramme clair, cahiers des charges à jour et délégations de signature écrites (qui signe jusqu'à combien de CHF ?)." },
        { num: 2, name: "Évaluation des risques", detail: "Identifier ce qui peut mal tourner (financier, conformité légale, réputation, protection mineurs, fuite données) et coter Probabilité × Impact." },
        { num: 3, name: "Activités de contrôle", detail: "Contrôles concrets préventifs ou détectifs : **séparation des 4 fonctions**, double signature, rapprochements bancaires/factures, revues des droits d'accès." },
        { num: 4, name: "Information & Communication", detail: "Procédures écrites accessibles, indicateurs fiables remontés à temps à la DGOCEJ et aux 4 chef·fe·s de service." },
        { num: 5, name: "Pilotage (Monitoring)", detail: "Tests périodiques de fonctionnement du SCI, suivi des recommandations du **SAI** et de la **Cour des comptes GE**." }
      ],
      fourSegregation: [
        "1. **Ordonnancement / Engagement** : décide du besoin et engage la dépense (ex. chef·fe de service ou responsable).",
        "2. **Réception / Vérification (« bon à payer »)** : atteste que la prestation/livraison est conforme au contrat.",
        "3. **Comptabilisation** : enregistre la facture dans les comptes MCH2 (service finance).",
        "4. **Paiement / Trésorerie** : exécute le virement bancaire (trésorerie centrale État de Genève)."
      ],
      rcmExamples: [
        { process: "Subventions & prestations SASAJ", risk: "Versement indu / double subvention / absence de justificatif", control: "Check-list éligibilité + double signature + contrôle annuel des comptes bénéficiaires", freq: "À chaque versement / annuel" },
        { process: "Placements & facturation SASLP/SPS", risk: "Facturation d'un tarif non conforme ou d'un enfant déjà sorti", control: "Rapprochement mensuel liste placements actifs vs factures reçues + validation service métier", freq: "Mensuel" },
        { process: "Administration RH & paie", risk: "Heures supplémentaires non autorisées ou accès maintenu après départ", control: "Validation hiérarchique préalable + revue trimestrielle des ETP/départs avec RH DIP", freq: "Mensuel / trimestriel" },
        { process: "Achats & fournitures", risk: "Fractionnement artificiel d'un achat pour contourner les marchés publics AIMP", control: "Suivi cumul annuel par fournisseur/catégorie + validation pré-commande au-dessus du seuil", freq: "Trimestriel" },
        { process: "Protection données (LIPAD)", risk: "Accès non autorisé à des dossiers d'enfants/familles sensibles (SEASP/SPS)", control: "Principe du moindre privilège + revue annuelle des droits applicatifs avec DOSI/OCSIN", freq: "Annuel" },
        { process: "Clôture budgétaire", risk: "Rattachement d'une dépense au mauvais exercice ou crédit", control: "Cut-off écrit à la clôture + justification écrite de tout virement/régularisation", freq: "Annuel" }
      ],
      processMethod: [
        { tool: "SIPOC", role: "Cadrer un processus en 1 page : **Suppliers (Fournisseurs) → Inputs → Process (5–7 étapes) → Outputs → Customers (Bénéficiaires)**." },
        { tool: "BPMN 2.0 (Swimlanes)", role: "Dessiner les couloirs par acteur (Service métier, Admin 2541, Finance DIP, RH DIP, DOSI) pour voir immédiatement les boucles inutiles et goulots d'étranglement." },
        { tool: "RACI", role: "Clarifier qui est **R**esponsible (fait), **A**ccountable (valide — un seul !), **C**onsulted (avis), **I**nformed (informé). Supprime 80 % des zones grises !" },
        { tool: "Diagnostic des dysfonctionnements", role: "Repérer les doubles saisies, attentes sans délai SLA, pièces manquantes, emails non tracés et dépendances à une seule personne (risque clé)." }
      ],
      aimpThresholds: [
        { proc: "Gré à gré", goods: "≤ 150'000 CHF", services: "≤ 150'000 CHF", works: "≤ 150'000 / 300'000 CHF (sec./princ.)", rule: "Comparaison recommandée (3 offres) pour garantir l'économicité dès petits montants." },
        { proc: "Procédure sur invitation", goods: "≤ 250'000 CHF", services: "≤ 250'000 CHF", works: "≤ 500'000 CHF", rule: "Demande formelle à au moins **3 soumissionnaires** concurrents sans publication officielle." },
        { proc: "Procédure ouverte ou sélective", goods: "> 250'000 CHF", services: "> 250'000 CHF", works: "> 500'000 CHF", rule: "Publication obligatoire sur **simap.ch** (attention aux seuils internationaux/OMM plus bas sur certains contrats)." }
      ]
    },

    ocejAndSi: {
      intro: "L'**OCEJ** (Office cantonal de l'enfance et de la jeunesse) fait partie du **DIP** (> 10'000 collaborateurs). Il touche près de **100'000 enfants et jeunes**, compte **> 600 collaborateurs** et **55 fonctions** répartis en **7 services**. **Votre périmètre couvre 4 services clés** :",
      core4: [
        { code: "SASLP", name: "Service d'autorisation et de surveillance des lieux de placement", inScope: true, mission: "Délivre les autorisations et surveille les foyers, familles d'accueil et lieux de placement accueillant des mineurs.", financeFocus: "Frais de placement, tarifs journaliers, contrats/subventions lieux d'accueil, émoluments, contrôle coûts par place." },
        { code: "SASAJ", name: "Service d'autorisation et de surveillance de l'accueil de jour", inScope: true, mission: "Autorise et contrôle les structures d'accueil préscolaire/parascolaire (crèches, accueils familiaux de jour) à Genève.", financeFocus: "Enveloppes de surveillance, gestion administrative des dossiers d'autorisation, interface avec communes & subventions." },
        { code: "SPS", name: "Service de la pédagogie spécialisée", inScope: true, mission: "Pilote l'attribution des mesures de pédagogie spécialisée pour enfants/jeunes à besoins particuliers (écoles spécialisées, logopédie, intégration).", financeFocus: "TRÈS gros poste budgétaire : coûts d'écolage spécialisé, prestations thérapeutiques, effectifs et subventions aux fondations partenaires." },
        { code: "SEASP", name: "Service d'évaluation et d'accompagnement de la séparation parentale", inScope: true, mission: "Réalise les évaluations sociales pour les tribunaux en cas de séparation/divorce conflictuel et accompagne la coparentalité.", financeFocus: "Pilotage de la charge de travail vs délais judiciaires, ETP intervenants psychosociaux, mandats externes éventuels." }
      ],
      other3: [
        { code: "SPMi", name: "Service de protection des mineurs", mission: "Curatelles et mesures de protection judiciaires des mineurs en danger." },
        { code: "SDS", name: "Service dentaire scolaire", mission: "Prévention et soins dentaires pour les élèves genevois." },
        { code: "SSEJ", name: "Service de santé de l'enfance et de la jeunesse", mission: "Médecine scolaire, prévention et promotion de la santé publique jeunes." }
      ],
      siAndSupport: [
        { actor: "OCSIN", full: "Office cantonal des systèmes d'information et du numérique", role: "Fournisseur IT transversal de tout l'État de Genève (infrastructures, cybersécurité, postes de travail, standards cloud, marchés IT). Vous exprimez les besoins métier, validez la recette et signalez les incidents." },
        { actor: "DOSI (DIP)", full: "Direction de l'organisation et des systèmes d'information (DIP)", role: "Relais informatique dédié au département DIP : gouvernance des projets applicatifs métiers, alignement architecture, accompagnement déploiement." },
        { actor: "Direction logistique du DIP", full: "Locaux, aménagements, mobilier, fournitures, courrier", role: "Vous centralisez les demandes de locaux, déménagements, sécurité bâtiments et fournitures des 4 services (ex. Route des Jeunes)." },
        { actor: "Services centraux RH & Finances DIP", full: "Paie, recrutement statutaire, clôture comptable", role: "Vous êtes la courroie de transmission fluide entre les réalités terrain de vos 4 services et les procédures/délais du DIP." }
      ]
    },

    day1Kit: {
      roadmap306090: [
        {
          phase: "Semaine 1",
          title: "Prise de repères & Posture",
          goals: [
            "Rencontrer la hiérarchie DGOCEJ (Finances & Contrôle de gestion) pour valider les **priorités à 90 jours** et les délégations de signature écrites.",
            "Obtenir les accès **SAP (lecture/extraction)**, SharePoint, outils de reporting et annuaire **OCSIN / DOSI / RH & Logistique DIP**.",
            "Lire le **budget voté en cours**, les derniers comptes/commentaires d'écarts, l'organigramme des **4 services** et les éventuels rapports **SAI / Cour des comptes**."
          ],
          deliverable: "Fiche de cadrage 1 page validée (mandat, délégations, contacts clés, échéances critiques)."
        },
        {
          phase: "J+8 → J+30",
          title: "Écoute des 4 services & Cartographie",
          goals: [
            "Mener un entretien individuel d'1 h avec chaque chef·fe de service (**SASLP, SASAJ, SPS, SEASP**) : irritants admin, facturations sensibles, dossiers urgents, projets IT/locaux.",
            "Recenser les **contrats et engagements fermes majeurs** (placements, subventions, prestations externes) et repérer les zones de risque (double saisie, dépendance à une personne).",
            "Identifier les **échéances de l'année** : clôture, élaboration budget N+1, rapports d'activité, renouvellements de droits **LIPAD**."
          ],
          deliverable: "Cartographie rapide des risques financiers/RH/SI par service + liste des 5 irritants prioritaires."
        },
        {
          phase: "J+31 → J+60",
          title: "Quick wins, Cadence & Garde-fous",
          goals: [
            "Instaurer un **point mensuel structuré de 45 min** avec chaque service (format unique : budget, ETP/absences, urgences SCI/AIMP, tickets SI/logistique).",
            "Livrer **1 tableau de bord mensuel automatisé** (Excel / Power BI relié aux exports SAP) : Voté / Réalisé / Engagé / Disponible / Forecast.",
            "Sécuriser immédiatement les **2–3 contrôles SCI critiques** : séparation des 4 fonctions, suivi cumul annuel fournisseurs **AIMP**, check-list justificatifs subventions."
          ],
          deliverable: "Tableau de bord consolidé V1 + calendrier de pilotage mensuel partagé + 3 procédures clés stabilisées."
        },
        {
          phase: "J+61 → J+90",
          title: "1er Forecast, V1 SCI/RCM & Référentiel",
          goals: [
            "Présenter le **1er atterrissage annuel (Forecast)** commenté (effets volume vs prix, pistes de compensation, alertes éventuelles).",
            "Déployer la **V1 de la matrice RCM (SCI)** et les **3 premières fiches processus SIPOC/RACI** validées avec les services et fonctions support.",
            "Établir avec **OCSIN / DOSI** la feuille de route trimestrielle des besoins SI et la revue des droits d'accès sensibles (**LIPAD**)."
          ],
          deliverable: "Dossier trimestriel DGOCEJ complet (Forecast + RCM V1 + référentiel processus + backlog SI priorisé)."
        }
      ],
      annualCalendar: [
        { period: "Janv. – Fév.", finances: "Ouverture crédits N (ou douzièmes provisoires), clôture N−1, écritures transitoires (cut-off).", rh: "Clôture heures/absences N−1, entretiens d'évaluation (EED), suivi annuités LTrait.", sciSi: "Collecte données **Rapport d'activité**, revue annuelle des droits applicatifs LIPAD." },
        { period: "Mars – Mai", finances: "Finalisation comptes annuels, explication écarts, 1er suivi trimestriel (T1) & lancement cadrage budget N+1.", rh: "Bilan absentéisme & ETP, arbitrages remplacements, recensement besoins formation.", sciSi: "Rédaction & validation **Rapport d'activité**, mise à jour cartographie des risques & RCM." },
        { period: "Juin – Juil.", finances: "**Forecast mi-année (M6)**, arbitrage demandes N+1 des 4 services (obligatoire vs souhaitable), alerte crédits.", rh: "Prévision entrées/sorties rentrée scolaire (critique SPS!), suivi vacances et continuité.", sciSi: "Priorisation demandes budgétaires IT auprès d'OCSIN / DOSI et besoins locaux Logistique DIP." },
        { period: "Août – Sept.", finances: "Consolidation finale projet de budget N+1 DGOCEJ/DIP, réponses aux questions techniques.", rh: "Intégration nouveaux collaborateurs (onboarding, accès, confidentialité LIPAD).", sciSi: "Audit flash facturation placements (SASLP/SPS) et contrôle cumul annuel **AIMP**." },
        { period: "Oct. – Nov.", finances: "Suivi M9/M10, gel éventuel des dépenses non urgentes, vérification des engagements ouverts avant clôture.", rh: "Préparation plan de formation N+1, revue des postes vacants et fins de période probatoire (LPAC).", sciSi: "Tests périodiques **SCI**, suivi recommandations **SAI / Cour des comptes**, préparation cut-off." },
        { period: "Décembre", finances: "Bouclement opérationnel : réception dernières factures, recensement passifs transitoires & provisions.", rh: "Validation soldes congés/heures, contrôle paie 13e salaire & absences longue durée.", sciSi: "Gel des bons de commande non essentiels, archivage pistes d'audit et calendrier N+1." }
      ],
      sapPlaybook: {
        intro: "À l'État de Genève, la gestion budgétaire et financière publique s'appuie sur l'écosystème **SAP (FI / CO / FM-PSM / MM / HR)**. Même sans connaître les codes transactionnels exacts avant votre arrivée, maîtriser ces **6 objets fondamentaux** vous rend immédiatement autonome avec les contrôleurs et comptables du DIP.",
        concepts: [
          { code: "FM / PSM", name: "Centre financier", role: "Identifie l'unité budgétaire responsable (ex. SASLP, SASAJ, SPS, SEASP). C'est votre axe principal de filtrage dans tous les exports." },
          { code: "MCH2 / FI", name: "Compte budgétaire / Nature", role: "Relie chaque écriture au plan MCH2 : `30` Personnel, `31` Biens & services, `33` Amortissements, `36` Subventions/transferts, `42/46` Revenus, `5x` Investissements." },
          { code: "CO", name: "Centre de coûts", role: "Permet l'analyse analytique fine (ex. coût par unité, par mesure SPS ou par programme) pour vos notes d'aide à la décision." },
          { code: "PS / Ordre", name: "Ordre interne / Projet (Classe 5)", role: "Suit les enveloppes pluriannuelles d'investissement (projets IT OCSIN, aménagements locaux) séparément du fonctionnement annuel." },
          { code: "MM → FI", name: "Chaîne DA → BC → GR → IR", role: "**DA** (Demande d'achat) → **BC** (Bon de commande = **Engagé**) → **GR** (Réception / service fait = **Bon à payer**) → **IR** (Facture comptabilisée = **Réalisé**)." },
          { code: "HR / AIMP", name: "Suivi ETP & Cumul fournisseur", role: "Croise les ETP autorisés/réalisés (paie/absences) et le cumul annuel par fournisseur pour bloquer tout fractionnement **AIMP**." }
        ],
        excelReflexes: [
          "**Toujours réconcilier** vos extractions mensuelles : `Voté − Réalisé (IR) − Engagé ouvert (BC non facturés) = Disponible réel`.",
          "**Isoler les lignes non linéaires** (13e salaire, subventions uniques, licences annuelles, factures trimestrielles) dans une colonne *Nature : Récurrent / Ponctuel* avant de calculer un Forecast.",
          "**Traiter les engagements dormants** : chaque trimestre, nettoyer les vieux BC ouverts obsolètes qui immobilisent inutilement du budget disponible.",
          "**Générer un identifiant unique `Fournisseur + Catégorie`** (Tableau croisé dynamique / Power Query) pour détecter en 10 secondes les cumuls approchant `150'000` ou `250'000 CHF` (AIMP).",
          "**Conserver la piste d'audit** : figer chaque mois l'export source brut (`YYYY-MM_Export_SAP_Brut.xlsx`) séparément de l'onglet de retraite/retraitement et des commentaires."
        ]
      },
      templates: [
        {
          id: "tpl-alerte-bud",
          title: "1. Note d'alerte budgétaire & arbitrage DGOCEJ",
          context: "À envoyer dès détection d'un écart projeté > ±5 % ou d'un risque de dépassement de crédit légal LGAF.",
          content: `Objet : [ALERTE BUDGÉTAIRE] Service [SASLP/SASAJ/SPS/SEASP] — Risque d'écart [±XX'XXX CHF] (M[X]/202X)

1. Constat chiffré (situation au [date])
- Budget voté annuel (Compte [3x/5x] – Centre financier [code]) : [XXX'XXX] CHF
- Réalisé cumulé : [XXX'XXX] CHF ([XX] %) | Engagé ferme : [XXX'XXX] CHF
- Disponible réel actuel : [XXX'XXX] CHF
- Atterrissage annuel estimé (Forecast corrigé) : [XXX'XXX] CHF → Écart projeté : [±XX'XXX] CHF

2. Cause racine (Volume vs Prix / Ponctuel vs Récurrent)
- Effet volume ([places / mandats / ETP]) : [±XX'XXX] CHF
- Effet prix / tarif ou urgence : [±XX'XXX] CHF
- Contexte métier : [explication factuelle en 2 phrases]

3. Scénarios & recommandation (priorité respect LGAF)
- Option A (recommandée) : [report / étalement / compensation intra-groupe validée de XX'XXX CHF]
- Option B : [demande de crédit supplémentaire motivée selon LGAF]
- Impact si inaction : [dépassement légal / interruption prestation]

4. Décision souhaitée d'ici le [date] et mesures de suivi mensuel mises en place.`
        },
        {
          id: "tpl-point-mensuel",
          title: "2. Ordre du jour — Point mensuel chef·fe de service (45 min)",
          context: "Cadence mensuelle constructive et participative avec chacun des 4 services du périmètre 2541.",
          content: `POINT MENSUEL DE PILOTAGE — [SASLP / SASAJ / SPS / SEASP] (45 min)
Participants : Chef·fe de service · Adjoint·e admin & finances (2541)

1. Flash activité & enjeux terrain (10 min)
- Volumes du mois (dossiers / placements / mandats / urgences) et signaux faibles équipes.

2. Finances & contrôle budgétaire (10 min)
- Revue Voté / Réalisé / Engagé / Disponible et écarts > ±5 %.
- Engagements à venir (commandes > 10'000 CHF, alerte cumul AIMP) et factures à valider (bon à payer).

3. Ressources humaines & effectifs (10 min)
- ETP réalisés vs autorisés, postes vacants, arrêts longue durée / remplacements, formations & échéances LPAC.

4. SCI, processus & risques (8 min)
- Incidents, anomalies facturation/subventions, avancement des actions RCM ou audit SAI/Cour des comptes.

5. Interfaces SI (OCSIN/DOSI) & Logistique DIP (5 min)
- Tickets ouverts, droits d'accès départs/mutations (LIPAD), locaux et fournitures.

6. Décisions, responsables & échéances avant le prochain point (2 min).`
        },
        {
          id: "tpl-fiche-proc",
          title: "3. Fiche Processus & Contrôle Interne (SIPOC + RACI + RCM)",
          context: "Format standard léger (1 page) pour bâtir et maintenir le référentiel des processus exigé dans l'offre 2541.",
          content: `FICHE PROCESSUS N° [PR-XXX] — [Intitulé exact]
Service(s) concerné(s) : [SASLP / SASAJ / SPS / SEASP] | Version : v1.0 | Propriétaire (A) : [Rôle]

A. Cadrage SIPOC
- Fournisseurs (S) : [qui déclenche / fournit la pièce]
- Entrées (I) : [demande, contrat, justificatif, décision]
- Étapes clés (P) : 1. [...] → 2. [...] → 3. [...] → 4. [...] → 5. [...]
- Sorties (O) : [paiement, autorisation, rapport, mise à jour SAP]
- Bénéficiaires (C) : [service métier, DGOCEJ, famille, institution]

B. Matrice RACI (1 seul A par étape !)
- Étape 1 : R=[...] | A=[...] | C=[...] | I=[...]
- Vérification séparation des 4 fonctions : Engagement ≠ Réception ≠ Compta ≠ Paiement [OK / À corriger]

C. Contrôle clé RCM (COSO)
- Risque majeur couvert : [erreur tarif, versement indu, fractionnement AIMP, accès LIPAD]
- Contrôle (préventif/détectif) : [description précise] | Fréquence : [chaque dossier / mensuel / annuel]
- Preuve conservée (piste d'audit) : [date, signature, pièce archivée, lieu de stockage]`
        },
        {
          id: "tpl-amoa-si",
          title: "4. Expression de besoin / Ticket AMOA vers OCSIN & DOSI",
          context: "Pour traduire proprement un besoin métier des 4 services sans jargon flou et avec vérification LIPAD.",
          content: `DEMANDE D'ÉVOLUTION / INCIDENT SI — [Nom application]
Demandeur métier : [Service] | Répondant AMOA (2541) : [Nom] | Interlocuteur : [OCSIN / DOSI]
Type : [Incident bloquant / Évolution métier / Habilitations] | Priorité : [P1 Critique / P2 Haute / P3 Normale]

1. Problème ou besoin métier
- Situation actuelle (impact concret : délai, double saisie, risque d'erreur) : [...]
- Volume concerné : [nb utilisateurs / dossiers par mois]
- Résultat attendu (critères de succès mesurables) : [...]

2. Analyse LIPAD & Sécurité des données
- Données personnelles sensibles (enfants/familles/santé) ? [Oui / Non]
- Qui doit accéder (principe du moindre privilège) ? [Profils exacts]
- Durée de conservation / journalisation / exports autorisés : [...]

3. Contraintes calendrier, budget & recette
- Échéance métier souhaitée (et justification légale/politique) : [...]
- Budget / ligne MCH2 identifié (ou validation préalable requise) : [...]
- Référent métier disponible pour les tests de recette (UAT) : [...]`
        },
        {
          id: "tpl-rapport-act",
          title: "5. Trame de Rapport d'activité annuel (pont MAS 2027 → OCEJ)",
          context: "Structure prête à l'emploi capitalisant directement sur votre responsabilité du rapport d'activité 2027.",
          content: `RAPPORT D'ACTIVITÉ ANNUEL [ANNÉE] — [Établissement / Périmètre 4 services]

1. Édito de la direction & Faits marquants (1–2 pages)
- Missions, chiffres repères de l'année, projets structurants et perspectives N+1.

2. Activité & Indicateurs clés par pôle / service
- Volumes réalisés vs prévus (places, mandats, autorisations, délais moyens, taux d'occupation).
- Indicateurs qualitatifs (conformité, satisfaction usagers/partenaires, continuité de parcours).

3. Bilan Ressources humaines & Qualité de vie au travail
- Évolution ETP, absentéisme (court/long), mouvements, formations réalisées et dialogue social.

4. Bilan Financier synthétique (vue MCH2 / budget)
- Exécution budget voté vs réalisé, écarts majeurs expliqués (volume vs prix), investissements et financements obtenus.

5. Qualité, Gestion des risques, SCI & Systèmes d'information
- Événements indésirables / réclamations, contrôles internes réalisés, déploiements SI et protection des données (LIPAD/RGPD).

6. Feuille de route & objectifs prioritaires N+1.`
        }
      ],
      crisisScenarios: [
        {
          id: "cr-1", service: "SPS", title: "Dépassement brutal de 85'000 CHF annoncé fin septembre",
          situation: "La cheffe du SPS vous appelle en urgence : de nouvelles mesures de pédagogie spécialisée indispensables pour des élèves à besoins particuliers vont faire dépasser l'enveloppe votée de 85'000 CHF d'ici décembre.",
          reflexes: [
            "1) **Vérifier immédiatement les faits dans SAP** : isoler le réalisé, l'engagé ouvert (y compris vieux BC dormants) et décomposer l'écart en **Volume vs Prix**.",
            "2) **Geler les dépenses non urgentes** compensables dans le même groupe budgétaire et vérifier ce qui peut être légalement imputé sur N+1.",
            "3) **Soumettre une note factuelle à la DGOCEJ sous 48 h** avec options chiffrées (compensation intra-groupe ou demande de crédit supplémentaire LGAF) — sans jamais dissimuler l'alerte ni bloquer la prise en charge d'un enfant."
          ],
          fatalMistake: "Dire « on signera et on verra à la clôture » (violation directe du principe de spécialité LGAF) ou refuser brutalement sans proposer de scénario."
        },
        {
          id: "cr-2", service: "OCSIN / Logistique", title: "Demande de fractionner un achat IT en 3 bons de 90'000 CHF",
          situation: "Un responsable vous propose de découper une prestation d'accompagnement logiciel (270'000 CHF) en trois commandes de 90'000 CHF auprès du même prestataire « pour aller plus vite sans simap.ch ».",
          reflexes: [
            "1) **Refuser fermement mais avec pédagogie** en rappelant l'interdiction stricte de fractionnement (**AIMP 2019** : seuil ouverte/sélective > 250'000 CHF pour les services).",
            "2) **Contacter aussitôt la Logistique / Achats DIP et l'OCSIN** pour lancer la procédure conforme (ouverte/sélective sur simap.ch) ou vérifier si un contrat-cadre cantonal existe déjà.",
            "3) **Tracer le conseil écrit** et sécuriser le suivi trimestriel cumul par fournisseur dans le contrôle budgétaire."
          ],
          fatalMistake: "Valider pour « arranger » l'équipe : risque de recours juridique, rapport critique de la Cour des comptes GE et responsabilité engagée."
        },
        {
          id: "cr-3", service: "SEASP", title: "Ancien collaborateur ayant encore accès aux dossiers sensibles (LIPAD)",
          situation: "Deux mois après un départ, vous découvrez lors d'une revue trimestrielle qu'un compte nominatif est toujours actif et peut consulter des rapports confidentiels de séparation parentale.",
          reflexes: [
            "1) **Demander la révocation immédiate** du compte auprès de l'OCSIN / DOSI et vérifier les journaux d'accès (logs) sur les 60 derniers jours.",
            "2) **Notifier sans délai la hiérarchie et le/la référent·e LIPAD / cybersécurité** selon la procédure d'incident cantonale.",
            "3) **Corriger le processus de sortie RH** : intégrer la désactivation IT obligatoire dans la check-list de départ (J0) et instaurer une revue trimestrielle automatisée."
          ],
          fatalMistake: "Désactiver discrètement le compte sans tracer l'incident ni informer le référent LIPAD."
        },
        {
          id: "cr-4", service: "SASAJ", title: "Annonce d'un audit surprise du SAI dans 10 jours",
          situation: "Le Service d'audit interne (SAI) annonce une revue des subventions SASAJ portant sur les 18 derniers mois et demande la preuve de la séparation des 4 fonctions et les comptes révisés des bénéficiaires.",
          reflexes: [
            "1) **Centraliser un dossier d'audit propre et indexé** (conventions, preuves de double signature, comptes bénéficiaires, rapprochements bancaires/SAP) en 72 h.",
            "2) **Être transparent sur les faiblesses identifiées** avant la venue du SAI en présentant déjà un **plan de remédiation daté** (qui, quoi, échéance) et la matrice RCM.",
            "3) **Désigner un point de contact unique** (vous) pour canaliser les demandes, garantir des réponses cohérentes et éviter de saturer les équipes métier."
          ],
          fatalMistake: "Tenter de « bricoler » a posteriori des validations non datées ou envoyer des pièces non vérifiées en ordre dispersé."
        },
        {
          id: "cr-5", service: "SASLP & SEASP", title: "Tensions entre deux chef·fe·s de service (locaux & ETP)",
          situation: "Lors d'une réunion commune, SASLP et SEASP s'opposent vivement sur la répartition de 2 bureaux vacants et d'un renfort administratif de 0,5 ETP.",
          reflexes: [
            "1) **Recadrer avec calme sur des critères objectifs** : charge mesurée en heures/dossiers, contraintes de confidentialité (**LIPAD** pour les entretiens SEASP) et impératifs légaux.",
            "2) **Préparer une grille comparative neutre** en bilatérale avec chaque service (sans prendre parti émotionnellement) avant de la soumettre à l'arbitrage DGOCEJ.",
            "3) **Formaliser la décision et ses critères** pour apaiser durablement les relations et prévenir le sentiment d'iniquité."
          ],
          fatalMistake: "Trancher « au plus pressant / au plus bruyant » sans données objectives, ce qui détériore votre crédibilité auprès des 4 services."
        },
        {
          id: "cr-6", service: "DGOCEJ (Consolidé)", title: "Budget non voté au 1er janvier (douzièmes provisoires)",
          situation: "Le Grand Conseil n'a pas encore voté le budget N au 1er janvier. Un prestataire vous demande de lancer dès février une prestation annuelle d'étude non obligatoire de 120'000 CHF.",
          reflexes: [
            "1) **Appliquer strictement la règle des douzièmes provisoires (LGAF)** : plafond mensuel de **1/12e du budget précédent** réservé aux dépenses indispensables et continuité légale.",
            "2) **Différer la prestation non obligatoire** jusqu'au vote formel du budget (ou vérifier son caractère réellement indispensable par décision de direction).",
            "3) **Communiquer clairement le calendrier aux 4 services** pour éviter des engagements prématurés non couverts."
          ],
          fatalMistake: "Engager des dépenses nouvelles ou discrétionnaires sur un budget non voté."
        }
      ]
    },

    publicRhAndInterview: {
      publicLaw: [
        { law: "LPAC (B 5 05) & RPAC", title: "Loi générale relative au personnel de l'administration cantonale", detail: "Cadre statutaire des fonctionnaires genevois : nomination, droits & devoirs (secret de fonction, neutralité, fidélité), **période probatoire de 2 ans** (renouvelable 1 an), EED annuel, procédures disciplinaires et **droit d'être entendu**." },
        { law: "LTrait (B 5 15)", title: "Loi concernant le traitement et les diverses prestations", detail: "Grille salariale publique unique de **classe 1 à 33** avec annuités automatiques annuelles (sauf évaluation insuffisante). **Classe 20** = poste de cadre supérieur/adjoint confirmé (avec 13e salaire inclus)." },
        { law: "CPEG", title: "Caisse de prévoyance de l'État de Genève", detail: "Caisse de pension LPP du canton (prestations sociales très solides : partage cotisations avantageux employeur/employé)." },
        { law: "LIPAD (A 2 08)", title: "Information du public, accès aux documents & protection des données", detail: "Équivalent genevois renforcé du RGPD/nLPD pour l'administration publique ! Les dossiers d'enfants (SASLP, SASAJ, SPS, SEASP) sont des **données personnelles particulièrement sensibles**." },
        { law: "LPA (E 5 10)", title: "Loi sur la procédure administrative", detail: "Garantit des décisions formelles motivées, le respect des délais, les voies de recours et l'égalité de traitement." }
      ],
      interviewQuestions: [
        { q: "1. Pourquoi ce poste d'administrateur·trice à la DGOCEJ (SASLP, SASAJ, SPS, SEASP) ?", strat: "Relier votre parcours santé/social (handicap, enfance, familles) à votre double formation éco-gestion + Master MES : vous combinez sens du service public enfance et rigueur budgétaire/processus." },
        { q: "2. Quelle différence faites-vous entre l'EPRD français que vous connaissez et le budget MCH2/LGAF genevois ?", strat: "Citer : **MCH2 (classes 1–6)**, distinction compte de fonctionnement vs investissement (PFI), vote du **Grand Conseil**, **spécialité**, **frein au déficit**, **douzièmes provisoires**, et crédits supplémentaires." },
        { q: "3. Un chef de service dépasse son budget de 80'000 CHF en septembre. Que faites-vous ?", strat: "1) Diagnostiquer (effet volume vs prix, engagement ferme vs projet). 2) Vérifier le disponible et les leviers d'économies internes. 3) Produire une note factuelle avec **scénarios** à la DGOCEJ sans cacher l'alerte. 4) Mettre en place un garde-fou mensuel." },
        { q: "4. Comment mettez-vous concrètement en place un Système de Contrôle Interne (SCI) sur 4 services ?", strat: "Citer **COSO**, cartographie des risques majeurs (subventions SASAJ, placements SASLP/SPS, accès LIPAD), **séparation des 4 fonctions**, matrice **RCM** pragmatique, piste d'audit et préparation aux revues du **SAI** et de la **Cour des comptes**." },
        { q: "5. Comment vous affirmer avec doigté face à 4 chef·fe·s de service autonomes et débordés ?", strat: "Posture de **partenaire facilitateur** (et non de « policier financier ») : écouter leurs contraintes métiers d'abord, apporter des outils simples qui leur font gagner du temps, et assumer fermement le cadre DGOCEJ en bilatérale." },
        { q: "6. Donnez un exemple concret d'amélioration d'un processus administratif ou SI que vous avez menée.", strat: "Sortir vos preuves terrain : déploiement **NetVie** (formation interne créée et animée + support N1 + tutos adaptés), **création du nouveau planning AS** (respect des étapes procédurales + gain ~34 vacations/mois + enquête terrain), ou suite d'applications web internes / Power BI." },
        { q: "7. Comment collaborez-vous avec l'OCSIN et la DOSI en tant que répondant·e métier ?", strat: "Rôle d'**AMOA** : traduire les besoins métiers des 4 services en cahiers des charges clairs, prioriser les demandes, sécuriser les tests (recette) et droits **LIPAD**, former les utilisateurs et assurer le lien calendrier." },
        { q: "8. Quelle est votre lecture des enjeux RH et de la loi LPAC/LTrait à l'État de Genève ?", strat: "Montrer que vous distinguez le droit privé (CO/CCT) du statut public (**LPAC, période probatoire 2 ans, LTrait Classe 20, EED, droit d'être entendu, CPEG**) et valoriser votre gestion de l'absentéisme (diagnostic 26,7 % à la MAS)." },
        { q: "9. Vous n'avez pas encore 3 à 5 ans sur un poste équivalent dans l'administration genevoise. Comment nous rassurer ?", strat: "Répondre factuellement : votre expérience de terrain en direction adjointe/alternance (déficit -1,06 M€, RH, SI, CNR) vous rend opérationnel rapidement, et vous vous êtes **déjà formé activement** sur MCH2, LGAF, SCI, AIMP et l'écosystème OCEJ !" },
        { q: "10. Quel achat est soumis à la procédure sur invitation selon l'AIMP ?", strat: "Rappeler les seuils indicatifs : gré à gré ≤ 150'000 CHF (fournitures/services), **invitation** jusqu'à 250'000 CHF (au moins 3 concurrents), **ouverte/sélective** > 250'000 CHF sur simap.ch — et interdiction absolue de fractionner !" },
        { q: "11. Comment organisez-vous la production d'un rapport d'activité fiable sur 4 services ?", strat: "Capitaliser sur votre **coordination du Rapport d'activité 2025–2026** et la **responsabilité confiée de la production du rapport 2027** à la Fondation : trames standardisées envoyées tôt, jalons clairs, contrôle croisé des chiffres avec RH/Finances et valorisation lisible pour les tutelles." },
        { q: "12. En quoi votre expérience de Dispatcher Agent de Maîtrise chez TRUSK sert-elle ce poste public ?", strat: "Traduction directe : gestion de flux complexes en temps réel, **pilotage par KPIs chiffrés** (respect process > 90 %, incidents < 3–5 min, décalages < 1,5 %, maîtrise des coûts de subvention), outils de suivi (Notion/Trello/Excel) et rigueur opérationnelle." },
        { q: "13. Un compte d'ancien collaborateur reste actif sur des dossiers SEASP sensibles (LIPAD). Votre réaction ?", strat: "Révocation immédiate via **OCSIN/DOSI**, revue des journaux d'accès (logs), signalement transparent au/à la référent·e **LIPAD** et à la hiérarchie, puis ajout d'un verrou obligatoire dans la check-list de sortie RH + revue trimestrielle des droits." },
        { q: "14. Quelles sont vos 3 priorités concrètes sur les 90 premiers jours à la DGOCEJ ?", strat: "1) **J+1–30** : écoute des 4 chef·fe·s de service, prise en main SAP/délégations et cartographie des risques. 2) **J+31–60** : cadence mensuelle 45 min + tableau de bord automatisé (Voté/Engagé/Disponible). 3) **J+61–90** : 1er Forecast commenté, V1 matrice RCM/SCI et 3 premières fiches SIPOC/RACI." }
      ],
      quiz: [
        { q: "Que signifie le sigle MCH2 à l'État de Genève ?", opts: ["Modèle comptable harmonisé 2", "Mandat cantonal handicap 2", "Manuel contrôle hospitalier 2", "Marché collectif hébergement 2"], ans: 0, exp: "MCH2 est le référentiel comptable harmonisé utilisé par les cantons et communes suisses (classes 1 à 6)." },
        { q: "Quel principe LGAF interdit de déplacer librement un budget IT vers des subventions sans autorisation ?", opts: ["Universalité", "Spécialité", "Annualité", "Prudence"], ans: 1, exp: "La spécialité qualitative et quantitative impose que chaque crédit soit affecté au but précis et au plafond voté par le Grand Conseil." },
        { q: "Comment calcule-t-on le « Budget disponible » ?", opts: ["Voté − Réalisé", "Voté − Réalisé − Engagé", "Engagé + Réalisé", "Voté + Engagé"], ans: 1, exp: "Ne jamais oublier les engagements (commandes et contrats signés non encore facturés) sous peine de dépassement légal !" },
        { q: "Combien de fonctions doivent impérativement être séparées dans un SCI solide ?", opts: ["2 fonctions", "3 fonctions", "4 fonctions (engagement, réception, compta, paiement)", "Aucune si confiance"], ans: 2, exp: "La séparation des 4 fonctions empêche qu'une seule personne puisse initier, valider, enregistrer et payer une dépense (prévention fraude/erreur)." },
        { q: "Quel organe externe indépendant contrôle les comptes et la bonne gestion de l'État de Genève ?", opts: ["ARS", "Cour des comptes de Genève", "OFSP", "FEGEMS"], ans: 1, exp: "La Cour des comptes contrôle légalité, régularité, économicité et efficience, en complément du Service d'audit interne (SAI)." },
        { q: "Au-dessus de quel seuil (fournitures/services) l'AIMP impose-t-elle en principe un appel d'offres ouvert/sélectif sur simap.ch ?", opts: ["50'000 CHF", "150'000 CHF", "250'000 CHF", "1'000'000 CHF"], ans: 2, exp: "À titre indicatif cantonal : gré à gré ≤ 150'000 CHF, invitation ≤ 250'000 CHF (3 offres), ouverte/sélective > 250'000 CHF." },
        { q: "Quel service de l'OCEJ autorise et surveille les crèches / accueil de jour ?", opts: ["SASLP", "SASAJ", "SPS", "SEASP"], ans: 1, exp: "SASAJ = Service d'autorisation et de surveillance de l'accueil de jour. (SASLP = lieux de placement)." },
        { q: "Quel service de l'OCEJ réalise des évaluations pour les tribunaux en cas de séparation parentale ?", opts: ["SPS", "SPMi", "SEASP", "SSEJ"], ans: 2, exp: "SEASP = Service d'évaluation et d'accompagnement de la séparation parentale." },
        { q: "Qui sont les deux interlocuteurs IT officiels cités dans l'offre 2541 ?", opts: ["ANAP & ANS", "OCSIN & DOSI", "CARA & Abacus", "HUG & CHUV"], ans: 1, exp: "L'OCSIN (office cantonal IT transverse) et la DOSI (direction IT du DIP)." },
        { q: "Quelle loi genevoise régit le statut du personnel de l'administration cantonale ?", opts: ["CO art. 319", "CCT Santé 21", "LPAC (B 5 05)", "LIPPI"], ans: 2, exp: "LPAC (et son règlement RPAC) définit le statut public genevois ; la rémunération suit la LTrait (ici Classe 20)." },
        { q: "Quelle est la durée standard de la période probatoire à l'État de Genève (LPAC) ?", opts: ["3 mois", "6 mois", "1 an", "2 ans"], ans: 3, exp: "La période probatoire pour une nomination comme fonctionnaire est généralement de 2 ans (renouvelable 1 an)." },
        { q: "Quelle loi genevoise protège les données particulièrement sensibles des enfants/familles dans le secteur public ?", opts: ["RGPD uniquement", "LIPAD (A 2 08)", "LAA", "LDAl"], ans: 1, exp: "La LIPAD encadre l'information du public, l'accès aux documents et la protection des données à Genève." },
        { q: "Dans la chaîne achats SAP (MM → FI), quelle étape matérialise officiellement l'« Engagement » budgétaire ?", opts: ["Le bon de commande (BC) validé", "Le simple courriel de demande", "La réunion d'équipe", "L'archivage papier"], ans: 0, exp: "Le bon de commande (BC) validé réserve le crédit et réduit le Budget disponible réel avant même la réception de la facture (IR)." },
        { q: "Si le budget annuel n'est pas encore voté au 1er janvier, que peut dépenser un service selon la LGAF ?", opts: ["100 % du budget souhaité", "Au max 1/12e par mois du budget précédent (dépenses indispensables)", "Rien du tout (fermeture)", "Le double en janvier"], ans: 1, exp: "C'est le régime des douzièmes provisoires : continuité du service public uniquement, pas de nouvelles dépenses non obligatoires." },
        { q: "Quel réflexe LIPAD prime face au compte informatique d'un collaborateur venant de quitter le SEASP ?", opts: ["Le garder 6 mois par précaution", "Le prêter au remplaçant", "Le désactiver immédiatement (moindre privilège)", "Attendre l'audit annuel"], ans: 2, exp: "Le principe du moindre privilège impose la révocation immédiate des accès dès le départ et une revue périodique des droits." },
        { q: "Quelle est la principale différence entre le SAI et la Cour des comptes de Genève ?", opts: ["Le SAI est externe, la Cour est interne", "Le SAI est le contrôle interne de l'État ; la Cour des comptes est indépendante/externe", "Aucune différence", "La Cour ne contrôle que les crèches"], ans: 1, exp: "Le Service d'audit interne (SAI) dépend de l'exécutif cantonal ; la Cour des comptes est un organe constitutionnel indépendant." },
        { q: "Pour budgétiser correctement 1 ETP Classe 20 à l'État de Genève (LTrait + CPEG/charges), quel ordre de grandeur employer ?", opts: ["Salaire brut × 1,00", "Salaire brut (13e inclus) × 1,22 à 1,25", "Salaire net seulement", "Salaire brut ÷ 2"], ans: 1, exp: "Les charges sociales employeur (AVS/AI/APG/AC/LAA/AF/CPEG) majorent le brut complet d'environ 22 à 25 % dans le Groupe 30." },
        { q: "Dans un projet IT OCSIN/DOSI, comment imputer en MCH2 des licences SaaS annuelles et de la formation initiale ?", opts: ["En investissement (Classe 5)", "En fonctionnement (Classe 3)", "En recettes (Classe 4)", "Hors comptabilité"], ans: 1, exp: "Seuls les actifs durables dont l'État est propriétaire (développement/intégration) vont en Classe 5 ; SaaS et formation restent en Classe 3." }
      ]
    }
  };

  D.COURS_2541 = COURS_2541;
})();
