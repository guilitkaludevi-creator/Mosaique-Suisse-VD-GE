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
      startDate: "1er juin 2027",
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

    folderAudit: {
      acquired: [
        {
          domain: "Comptabilité, Finance & Budget santé (Acquis fort)",
          source: "Licence Éco-Gestion Santé & Master 2 MES (IAE Paris-Est)",
          proof: "EPRD, PGFP, bilan, compte de résultat, CAF, comptabilité analytique, coûts complets/partiels et BFR normatif.",
          pitch: "Vous maîtrisez déjà parfaitement la logique budgétaire, analytique et le contrôle de gestion — il faut simplement traduire vos réflexes **PCG/EPRD** en **MCH2/LGAF**."
        },
        {
          domain: "Diagnostic financier & plan de redressement réel",
          source: "Expérience Adjoint de direction — secteur médico-social",
          proof: "Diagnostic financier d'un déficit multi-structures médico-social (> 1 M€), suivi mensuel ETP/masse salariale et montage d'un dossier de financement **CNR**.",
          pitch: "Preuve terrain rarissime pour un jeune diplômé : vous savez lire un déficit, relier ETP et masse salariale, et défendre une ressource financière."
        },
        {
          domain: "Pilotage RH, Plannings & Absentéisme",
          source: "Expérience Adjoint de direction — RH & planification 24/7",
          proof: "Diagnostic absentéisme (26,7 %, concentration des arrêts) + **refonte complète des plannings AS** dans le respect des étapes procédurales (~34 vacations/mois économisées) + enquête participative smartphone.",
          pitch: "Répond directement à la dimension **RH, allocation des ressources et pilotage participatif** du poste 2541."
        },
        {
          domain: "Interface SI / Informatique métier & Data",
          source: "Master 2 MES (SI) & pilotage applicatif médico-social",
          proof: "Pilotage du déploiement **NetVie/NetSoin** (formation interne créée et animée, tutoriels différenciés, support N1), Borne interactive (RGPD/droit à l'image), suite d'applications web internes et Power BI.",
          pitch: "Atout énorme pour jouer le rôle d'**interface métier auprès de l'OCSIN et de la DOSI** !"
        },
        {
          domain: "Conduite du changement & posture participative",
          source: "Master 2 MES — Transformation des organisations & RH",
          proof: "Dimensions fonctionnelle / politique / culturelle (Dumond), Crozier & Friedberg, TAM (Davis), audit social et réorganisation de services.",
          pitch: "Parfait pour « **s'affirmer avec doigté** dans un environnement complexe » face à 4 chef·fe·s de service autonomes."
        },
        {
          domain: "Logistique, Flux & Indicateurs de service",
          source: "Master 2 MES (Gestion des flux) & coordination opérationnelle",
          proof: "Taux de service OTIF, efficience logistique, outils de suivi des commandes & flux nursing, trames de collecte du Rapport d'activité annuel.",
          pitch: "Directement transférable au pilotage des interfaces avec la **Direction logistique du DIP** et aux indicateurs quantitatifs/qualitatifs."
        },
        {
          domain: "Connaissance du public enfance / handicap vulnérable",
          source: "Expérience médico-sociale (adultes, jeunes & familles)",
          proof: "Expérience quotidienne auprès de publics vulnérables (adultes et jeunes en situation de handicap), familles, FALC, CAA et préparation d'inspections de tutelle.",
          pitch: "Vous comprenez déjà le sens des missions **protection, pédagogie spécialisée (SPS) et lieux de placement (SASLP)**."
        }
      ],
      gaps: [
        {
          topic: "Comptabilité publique suisse MCH2 & LGAF (D 1 05)",
          urgency: "Critique",
          why: "Vos cours M2/L3 portent sur le PCG/M22/EPRD français. À l'État de Genève, tout repose sur **MCH2** (6 classes, compte de résultats 3 échelons, investissements) et la **LGAF** (frein au déficit, PFI, vote Grand Conseil).",
          targetTab: "mch2"
        },
        {
          topic: "Contrôle budgétaire d'État (Engagé / Disponible / Forecast)",
          urgency: "Critique",
          why: "Il faut maîtriser la mécanique des **crédits votés**, engagements comptables, crédits supplémentaires, reports de crédits et douzièmes provisoires.",
          targetTab: "budget"
        },
        {
          topic: "Système de Contrôle Interne (SCI / COSO) & Audit public GE",
          urgency: "Critique",
          why: "L'offre exige explicitement la mise en place du **SCI**. Vos dossiers abordent la qualité HAS/AgEval, pas encore **COSO**, la **séparation des 4 fonctions**, la matrice **RCM**, le **SAI** ni la **Cour des comptes GE**.",
          targetTab: "sci"
        },
        {
          topic: "Référentiel de processus (SIPOC / BPMN / RACI) & diagnostic admin",
          urgency: "Élevé",
          why: "Attendu central de l'offre : tenir à jour le référentiel des processus admin et financiers et repérer les dysfonctionnements.",
          targetTab: "sci"
        },
        {
          topic: "Marchés publics suisses (AIMP 2019 / RMP Genève)",
          urgency: "Élevé",
          why: "Tout achat de prestations IT, logistique ou fournitures au DIP obéit aux seuils AIMP (gré à gré, invitation, sélective, ouverte). Absent de vos dossiers français.",
          targetTab: "sci"
        },
        {
          topic: "Écosystème exact DIP / DGOCEJ / SASLP / SASAJ / SPS / SEASP",
          urgency: "Critique",
          why: "Impossible d'être crédible en entretien sans connaître le mandat, le public, les flux financiers et les indicateurs de chacun des **4 services** dont vous serez l'administrateur·trice.",
          targetTab: "ocej"
        },
        {
          topic: "Gouvernance IT cantonale (OCSIN / DOSI) & Logistique DIP",
          urgency: "Élevé",
          why: "Vous savez déployer NetVie, mais vous devez maîtriser le rôle de **répondant métier (AMOA)** face aux entités IT officielles de l'État de Genève (**OCSIN** & **DOSI**).",
          targetTab: "ocej"
        },
        {
          topic: "Droit public genevois (LPAC / LTrait / LIPAD / CPEG)",
          urgency: "Critique",
          why: "Vous n'êtes ni sous le Code du travail français ni sous une CCT privée : la fonction publique cantonale obéit à **LPAC, RPAC, LTrait (Classe 20), LPA, LIPAD et CPEG**.",
          targetTab: "rh-quiz"
        }
      ],
      applicationStrategy: [
        "**Échéance impérative : 17 janvier 2027** — Postulation **exclusivement via le portail en ligne ge.ch** (dossiers papier, mail ou incomplets automatiquement refusés !).",
        "**Pièces PDF complètes obligatoires** : CV format suisse, lettre de motivation ciblée (1 page reliant M2/médico-social à SASLP-SASAJ-SPS-SEASP), **copies de diplômes** (Licence Éco-Gestion + attestation scolarité M2) et **certificats d'employeurs / attestations d'alternance**.",
        "**Stratégie sur le critère '3 à 5 ans d'expérience'** : cumulez et chiffrez votre parcours (direction adjointe en alternance, diagnostic déficit > 1 M€, refonte plannings AS, déploiement SI, missions L3/M1/M2) et soulignez votre double compétence rare *Finance/Contrôle + Data/SI + Santé/Social*.",
        "**Entrée en fonction : 1er juin 2027** — Vérifiez la compatibilité avec votre soutenance / fin de contrat d'alternance M2 (possible demande d'aménagement ou de fin anticipée si retenu)."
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
        { q: "10. Quel achat est soumis à la procédure sur invitation selon l'AIMP ?", strat: "Rappeler les seuils indicatifs : gré à gré ≤ 150'000 CHF (fournitures/services), **invitation** jusqu'à 250'000 CHF (au moins 3 concurrents), **ouverte/sélective** > 250'000 CHF sur simap.ch — et interdiction absolue de fractionner !" }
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
        { q: "Quelle loi genevoise protège les données particulièrement sensibles des enfants/familles dans le secteur public ?", opts: ["RGPD uniquement", "LIPAD (A 2 08)", "LAA", "LDAl"], ans: 1, exp: "La LIPAD encadre l'information du public, l'accès aux documents et la protection des données à Genève." }
      ]
    }
  };

  D.COURS_2541 = COURS_2541;
})();
