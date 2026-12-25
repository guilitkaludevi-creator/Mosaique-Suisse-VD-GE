/* ==========================================================================
   Mosaïque Suisse · VD & GE — Métiers Direction & Support (metiers.js)
   10 pistes cadres/direction + 19 métiers support complets + 8 scénarios.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const JOBS = [
    {
      id: "da-support", name: "Directeur·trice adjoint·e — Admin & services support",
      level: "Cœur de cible immédiat", sector: "Handicap & EMS", canton: "VD & GE",
      salary: "95 000 – 130 000 CHF brut/an (souvent 80–100 %)",
      placement: "Sous la direction générale ; supervise finances, RH, secrétariat, cuisine, intendance et technique.",
      path: "Directement accessible avec Master MES + alternance MAS. Modèle réel : offre Fondation Echaud (VD, 80 %, AVOP/CCT sociale).",
      boundary: "Pas de représentation exclusive devant le Conseil de fondation ni licenciement de cadres sans le Directeur.",
      delegations: ["Pilotage budgétaire & suivi mensuel écarts", "Management transversal services support (cuisine, intendance, technique, admin)", "RH opérationnelles & application CCT", "Service de piquet direction inter-sites (permis + véhicule requis)"],
      diploma: "Master MES reconnu (formation complémentaire management appréciée). Connaissance CCT sociale / EMS = atout décisif.",
      sources: ["avop", "espaceComp"]
    },
    {
      id: "da-ems", name: "Adjoint·e de direction d'EMS",
      level: "Cœur de cible immédiat", sector: "EMS / Grand âge", canton: "VD & GE",
      salary: "95 000 – 135 000 CHF brut/an",
      placement: "Bras droit opérationnel du Directeur d'EMS (50 à 150 lits).",
      path: "Accès direct pour profil Master MES + gestion MAS. Tremplin vers le Diplôme fédéral de directeur d'OSMS.",
      boundary: "Assure la suppléance sur délégation écrite ; la stratégie immobilière et les médias restent au Directeur.",
      delegations: ["Admissions, contrats de séjour, lien familles & BRIO/Info-EMS", "Qualité (FEGEMS-SQS / Qualivista), CIRS & inspections DGS", "Finances résidents (LAMal/OPAS/PC/SPC)", "Intendance, HACCP & commission menus"],
      diploma: "Master / HES gestion santé. Le Diplôme fédéral n'est pas obligatoire pour l'adjoint.",
      sources: ["fegems", "avdems", "heviva"]
    },
    {
      id: "dir-ems", name: "Directeur·trice d'EMS ou d'institution OSMS",
      level: "Moyen terme (3–5 ans)", sector: "EMS & Handicap", canton: "VD & GE",
      salary: "120 000 – 175 000 CHF brut/an",
      placement: "Mandaté·e par le Conseil de fondation ou la commune ; titulaire de l'autorisation de diriger.",
      path: "Après 2–3 ans d'adjoint en Suisse + **Diplôme fédéral de Directeur·trice d'OSMS** (Espace Compétences, Cully).",
      boundary: "Responsabilité civile, pénale et administrative devant le Conseil de fondation et la DGS/DGCS.",
      delegations: ["Direction générale & stratégie institutionnelle", "Signature du mandat de prestations cantonal & comptes révisés", "Communication de crise & médias", "Relations directes Conseil de fondation & DGS"],
      diploma: "**Diplôme fédéral OSMS** très fortement exigé pour l'autorisation de diriger (VD/GE).",
      sources: ["espaceComp", "vdDgs", "geDgs"]
    },
    {
      id: "resp-qualite", name: "Responsable Qualité, Sécurité & Gestion des Risques",
      level: "Cœur de cible immédiat", sector: "Hôpital / EMS / Handicap", canton: "VD & GE",
      salary: "90 000 – 125 000 CHF brut/an",
      placement: "Rattaché·e à la direction générale en lien fonctionnel transversal sur tout l'établissement.",
      path: "Très forte adéquation avec ton expérience HAS/AgEval/audits. Plusieurs fondations recrutent à 60–80 %.",
      boundary: "Rôle de conseil, méthode et audit : n'exerce pas de lien hiérarchique direct sur les soignants ou la cuisine.",
      delegations: ["Système qualité ISO 9001 / FEGEMS-SQS / Qualivista / OFAS-AI 2000", "Gestion CIRS, CREX/REX & suivi plan d'actions", "Préparation audits externes & inspections DGS", "Veille réglementaire & conformité nLPD"],
      diploma: "Master MES + certification ISO 9001 / auditeur interne ou SAQ (très valorisée en Suisse).",
      sources: ["sqs", "anq", "heviva", "fegems"]
    },
    {
      id: "raf-cdg", name: "Responsable Administratif & Financier (RAF) / Contrôleur de gestion",
      level: "Accessible (profil gestion)", sector: "EMS / Handicap / Clinique", canton: "VD & GE",
      salary: "100 000 – 145 000 CHF brut/an",
      placement: "Membre du CODIR, supervise comptabilité, facturation, achats et contrôle budgétaire.",
      path: "Valorise Licence Éco-Gestion + Master MES + Data/Power BI.",
      boundary: "Garant de la sincérité des comptes face à l'organe de révision externe et à la tutelle cantonale.",
      delegations: ["Budget annuel DGCS/DCS, clôtures REKOLE®/CURAVIVA", "Tableaux de bord Power BI (ETP, occupation, coûts denrées, masse salariale)", "Facturation LAMal/OPAS/AI/PC/SPC", "Préparation commission financière du Conseil"],
      diploma: "Master gestion/finance, Brevet fédéral spécialiste finance/compta ou expérience confirmée.",
      sources: ["artiset", "vdDgcs", "geDcs"]
    },
    {
      id: "chef-projet-hop", name: "Chef·fe de projet Organisation hospitalière & Parcours",
      level: "Accessible (HUG / CHUV / FHV)", sector: "Sanitaire", canton: "VD & GE",
      salary: "95 000 – 130 000 CHF brut/an",
      placement: "Direction des opérations, direction médicale ou direction des soins (HUG, CHUV, FHV, cliniques).",
      path: "Forte appétence des hôpitaux romands pour les profils organisation + data + accompagnement du changement.",
      boundary: "Autorité de projet sans autorité hiérarchique permanente sur les médecins chefs ou ICUS.",
      delegations: ["Fluidification des flux patients & lits d'aval", "Digitalisation (DPI, CARA DEP, outils planning)", "Démarche Lean hospitalier / indicateurs ANQ", "Animation de COPIL pluridisciplinaires"],
      diploma: "Master MES / ingénierie santé / gestion de projet (PMP/IPMA/Lean = plus).",
      sources: ["fhv", "anq", "cara"]
    },
    {
      id: "resp-domicile", name: "Responsable d'antenne / Coordinateur·trice (IMAD / AVASAD)",
      level: "Accessible", sector: "Domicile", canton: "VD & GE",
      salary: "95 000 – 125 000 CHF brut/an",
      placement: "Pilote un centre de maintien à domicile (CMS VD ou CMAD GE) et des équipes mobiles.",
      path: "Très demandé face au vieillissement et au virage domiciliaire (EFAS).",
      boundary: "Gestion de l'autonomie opérationnelle dans le cadre strict des budgets et directives de la direction centrale.",
      delegations: ["Pilotage des tournées, effectifs et continuité des soins", "Interface hôpital-domicile & médecine de ville", "Qualité, réclamations usagers et sécurité du personnel", "Suivi des heures facturables OPAS"],
      diploma: "Master santé/management ou HES santé + expérience d'encadrement.",
      sources: ["imad", "avasad"]
    },
    {
      id: "chef-secteur-edu", name: "Chef·fe de secteur socio-éducatif / Unité handicap",
      level: "Accessible (expérience MAS)", sector: "Handicap", canton: "VD & GE",
      salary: "95 000 – 125 000 CHF brut/an",
      placement: "Encadre 15 à 40 éducateurs, ASE et parfois soignants sur plusieurs unités de vie.",
      path: "Transposition directe de la MAS pour la gestion des plannings, projets personnalisés (PAI/PIA) et familles.",
      boundary: "Les décisions budgétaires structurelles et contrats institutionnels relèvent de la direction générale.",
      delegations: ["Animation des colloques pluridisciplinaires et PAI/PIA", "Gestion des situations de crise & sécurité psychologique", "Recrutement & entretiens annuels éducateurs/ASE", "Lien curateurs (APEA/TPAE) et proches"],
      diploma: "Souvent HES travail social demandée, mais profil MAS/management accepté pour postes mixtes.",
      sources: ["avop", "insosGe", "lippi"]
    },
    {
      id: "rrh-sante", name: "Responsable RH / HR Business Partner (Santé & Social)",
      level: "Accessible (avec maîtrise CO/CCT)", sector: "Multi-secteur", canton: "VD & GE",
      salary: "100 000 – 135 000 CHF brut/an",
      placement: "Partenaire stratégique des directions et cadres sur recrutement, fidélisation, droit du travail et santé au travail.",
      path: "Exige une maîtrise solide du **CO (art. 319–362)**, **LTr**, **CCT cantonales** et assurances sociales (LAA/IJM/LPP).",
      boundary: "Rôle de conseil, conformité et arbitrage social ; ne se substitue pas au management de proximité.",
      delegations: ["Recrutement cadres/soignants & marque employeur", "Relations CoPe & syndicats (SSP/SIT/SYNA)", "Gestion absentéisme, réinsertion AI & conflits", "Pilotage paie, budget ETP & formation continue"],
      diploma: "Master + Brevet fédéral spécialiste RH (fortement recommandé en Suisse à moyen terme).",
      sources: ["co", "ltr", "cctSan21", "geCctEms"]
    },
    {
      id: "charge-mission-dgs", name: "Chargé·e de mission / Économiste santé (DGS / DGCS / DCS)",
      level: "Accessible (selon ouverture permis)", sector: "Administration cantonale", canton: "VD & GE",
      salary: "95 000 – 130 000 CHF brut/an",
      placement: "Administration publique cantonale (politique vieillesse, handicap, planification hospitalière).",
      path: "Profil Master MES + Data/analyse très pertinent pour les appels d'offres et études de coûts.",
      boundary: "Rôle de régulation/pilotage public ; certains postes exigent la résidence en Suisse ou la nationalité CH.",
      delegations: ["Instruction des contrats de prestations & budgets", "Analyse indicateurs qualité/coûts EMS & hôpitaux", "Rédaction rapports pour le Grand Conseil / Conseil d'État", "Inspections administratives et coordination faîtières"],
      diploma: "Master management santé / économie publique + maîtrise parfaite du système suisse.",
      sources: ["vdDgs", "vdDgcs", "geDgs", "geDcs"]
    }
  ];

  const SUPPORT_JOBS = [
    {
      id: "raf", name: "Responsable administratif et financier (RAF)", family: "Finance & Admin",
      diploma: "Brevet fédéral finance/compta, Master ou HES économie", reportingTo: "Directeur·trice (membre CODIR)",
      missions: ["Élaborer le budget cantonal et suivre les écarts mensuels", "Superviser la comptabilité générale/analytique et la trésorerie", "Préparer les dossiers de la commission financière et l'organe de révision externe", "Piloter la facturation et les assurances de l'établissement"],
      kpis: ["Taux d'occupation (cible > 97 %)", "Écart masse salariale / budget (< 1 %)", "Délai moyen de paiement / créances douteuses"],
      traps: "Oublier que la marge de manœuvre est strictement bornée par le mandat de prestations et les règles de réserves cantonales.",
      interactions: "Lien permanent avec DGCS/DCS, auditeur externe, RRH (ETP), responsables services support (engagements achats)."
    },
    {
      id: "comptable", name: "Comptable / Spécialiste en finance (REKOLE® / CURAVIVA)", family: "Finance & Admin",
      diploma: "Brevet fédéral de spécialiste en finance et comptabilité / CFC commerce", reportingTo: "RAF ou Directeur·trice adjoint·e",
      missions: ["Tenir la comptabilité fournisseurs, débiteurs et clôtures mensuelles/annuelles", "Appliquer le plan comptable suisse **CURAVIVA/ARTISET** ou **REKOLE®** (hôpitaux)", "Gérer la TVA (souvent exonérée soins/social mais partielle sur cafétéria/tiers !)", "Suivre l'argent de poche / comptes fiduciaires des résidents"],
      kpis: ["Clôture mensuelle à J+10", "Zéro erreur sur les comptes résidents audités", "Exactitude des pièces justificatives"],
      traps: "Négliger la séparation comptable entre activités subventionnées et activités commerciales annexes (cafétéria externe, location).",
      interactions: "Fournisseurs, résidents/curateurs, vérificateur des comptes, responsables de services pour validation factures."
    },
    {
      id: "controle-gestion", name: "Contrôleur·se de gestion santé", family: "Finance & Admin",
      diploma: "Master finance/gestion ou diplôme fédéral contrôle de gestion", reportingTo: "RAF ou Direction générale",
      missions: ["Produire les tableaux de bord analytiques (Power BI, Abacus, Excel)", "Calculer les coûts complets par unité, journée résident ou prestation", "Modéliser les impacts tarifaires (PLAISIR/BESA, SwissDRG, EFAS)", "Préparer les projections d'ETP et d'heures supplémentaires"],
      kpis: ["Fiabilité des données analytiques", "Anticipation des dérives dès T1", "Qualité du dialogue budgétaire avec les cadres"],
      traps: "Produire des tableaux trop complexes incompris par les chefs d'unité de soins ou de cuisine.",
      interactions: "ICUS, chef de cuisine, RRH, facturation et direction."
    },
    {
      id: "admissions-factu", name: "Gestionnaire admissions & facturation (LAMal / PC / SPC)", family: "Finance & Admin",
      diploma: "CFC employé·e de commerce + formation assurances sociales", reportingTo: "DA ou RAF",
      missions: ["Gérer la liste d'attente, les dossiers **BRIO (VD) / Info-EMS (GE)** et visites familles", "Établir les contrats d'hébergement et vérifier le représentant légal/thérapeutique", "Facturer mensuellement les 3 étages (assureurs LAMal, résident, PC/SPC, canton)", "Assurer la veille des changements de niveau **PLAISIR / BESA / RAI-NH**"],
      kpis: ["Taux de vacance lits (objectif < 2–3 %)", "Exactitude codage facturation LAMal", "Satisfaction des familles à l'entrée"],
      traps: "Facturer un ancien niveau de soins après une réévaluation PLAISIR ou oublier de transmettre un avenant de curatelle.",
      interactions: "BRIO/Info-EMS, médecins répondants, ICUS, caisses maladie, OCAS/SPC/PC, APEA/TPAE."
    },
    {
      id: "assistante-dir", name: "Assistant·e de direction / Secrétariat général", family: "Finance & Admin",
      diploma: "Brevet fédéral d'assistant·e de direction ou CFC commerce expérimenté", reportingTo: "Directeur·trice & Directeur·trice adjoint·e",
      missions: ["Gérer l'agenda stratégique, les convocations et **PV du Conseil de fondation**", "Suivre les échéances légales (autorisations DGS, assurances, contrats, assemblées)", "Rédiger courriers officiels, rapports d'activité et communications internes", "Veiller à la confidentialité absolue (nLPD, dossiers disciplinaires, successions)"],
      kpis: ["PV diffusés sous 48–72 h", "Zéro échéance réglementaire manquée", "Qualité irréprochable de la rédaction"],
      traps: "Sous-estimer son influence informelle : c'est souvent la mémoire vivante de l'institution et le pouls des équipes !",
      interactions: "Conseil de fondation, tutelles, familles, tous les cadres et prestataires externes."
    },
    {
      id: "reception", name: "Réceptionniste / Accueil / Standardiste", family: "Finance & Admin",
      diploma: "CFC employé·e de commerce / gestionnaire de commerce", reportingTo: "Assistant·e de direction ou DA",
      missions: ["Premier visage de l'institution : accueil physique/téléphonique chaleureux et discret", "Gestion du courrier, colis, clés/badges d'accès et registres visiteurs", "Alerte immédiate en cas de sortie non accompagnée (résident PAA) ou urgence", "Orientation des familles, ambulances, livreurs et inspecteurs"],
      kpis: ["Qualité d'accueil perçue", "Taux de réponse téléphonique", "Rigueur sécurité accès/badges"],
      traps: "Laisser entrer des visiteurs/inspecteurs sans prévenir la direction ni vérifier leur identité ou laisser traîner un planning nominatif (nLPD !).",
      interactions: "Tous les publics, unités de soins (entrées/sorties), technique (badges), direction."
    },
    {
      id: "rrh", name: "Responsable des ressources humaines (RRH)", family: "RH & Formation",
      diploma: "Brevet fédéral de spécialiste RH / Master RH", reportingTo: "Directeur·trice ou DA (selon taille)",
      missions: ["Piloter recrutement, onboarding, mobilité et fidélisation dans un marché pénurique", "Garantir la conformité **CO, LTr, CCT** et **permis frontaliers (G/B)**", "Accompagner les cadres sur l'absentéisme, conflits, réinsertion AI et licenciements", "Animer les séances avec la **CoPe** et les syndicats (SSP/SIT/SYNA)"],
      kpis: ["Taux d'absentéisme (< 5–6 %)", "Turn-over annuel (< 10–12 %)", "Délai de recrutement ASSC/infirmiers"],
      traps: "Appliquer des réflexes français (ex. demander un motif de licenciement détaillé par écrit sans vérifier l'art. 335–336 CO).",
      interactions: "Cadres de proximité, CoPe, syndicats, assurances LAA/IJM, Office AI, direction."
    },
    {
      id: "gest-salaires", name: "Gestionnaire RH & salaires (Paie suisse)", family: "RH & Formation",
      diploma: "Certificat gestionnaire RH / spécialiste assurances sociales", reportingTo: "RRH ou RAF",
      missions: ["Établir les fiches de paie (AVS/AI/APG, AC, LPP, LAA, IJM, allocations familiales)", "Calculer **l'impôt à la source** (Genève ou cas spécifiques Vaud) et les déclarations annuelles", "Gérer les décomptes d'heures supplémentaires, nuit, dimanche, piquet et vacances", "Déclarer et suivre les accidents LAA et sinistres maladie IJM"],
      kpis: ["Zéro retard / < 0,5 % d'erreur paie", "Conformité contrôles AVS/LPP/IS", "Récupération intégrale des indemnités IJM/LAA"],
      traps: "Négliger le suivi des **indemnités journalières (IJM/LAA)** : un dossier mal suivi coûte des dizaines de milliers de CHF à l'institution !",
      interactions: "Comptabilité, assurances sociales, caisses de pension (CPEV/CPEG), collaborateurs."
    },
    {
      id: "coord-formation", name: "Coordinateur·trice formation & Praticien·ne formateur·trice (PF)", family: "RH & Formation",
      diploma: "Certificat de formateur·trice en entreprise / PF + diplôme métier", reportingTo: "RRH ou Direction des soins",
      missions: ["Piloter le quota d'apprentis **CFC** (ASSC, ASE, GEI, Cuisinier, Employé commerce) et stagiaires ES/HES", "Accompagner les maîtres d'apprentissage et valider les dossiers de formation", "Organiser le plan annuel de formation continue (budget, inscriptions, émargements)", "Garantir le respect des obligations cantonales de formation de la relève"],
      kpis: ["Nombre d'apprentis formés / taux de réussite examens", "Taux d'embauche post-CFC", "Exécution du plan de formation"],
      traps: "Laisser les apprentis servir de simple variable d'ajustement des plannings : risque de perte de l'autorisation cantonale de former !",
      interactions: "Écoles professionnelles (CEP, CEFP, Espace Compétences), HES-SO, DGEP/OFPC, équipes terrain."
    },
    {
      id: "chef-cuisine", name: "Chef·fe de cuisine / Chef·fe de production", family: "Restauration",
      diploma: "CFC Cuisinier·ère + Brevet fédéral de chef de cuisine (ou diplôme gestion restauration)", reportingTo: "Directeur·trice adjoint·e / Resp. hôtelier",
      missions: ["Élaborer les menus cycliques (4–6 semaines), Fourchette verte, textures **IDDSI 0–7**", "Tenir le budget denrées (8–14 CHF/j), négocier/commander auprès des fournisseurs validés", "Garantir l'autocontrôle **HACCP / LDAl / OHyg** et la gestion des plats témoins", "Manager la brigade cuisine, plonge, planification 7j/7 et formation des apprentis"],
      kpis: ["Coût denrées / journée résident", "Note inspection SCAV / OFCO", "Satisfaction résidents & taux gaspillage"],
      traps: "Isoler la cuisine des unités de soins : si le chef ne va jamais en salle à manger, il rate les signaux de dénutrition et de textures inadaptées.",
      interactions: "Diététicienne ASDD, logopédiste, ICUS, commission menus, acheteurs, inspecteur SCAV/OFCO."
    },
    {
      id: "cuisinier-diet", name: "Cuisinier·ère en diététique & aides de cuisine", family: "Restauration",
      diploma: "Brevet fédéral de cuisinier·ère en diététique / CFC cuisinier", reportingTo: "Chef·fe de cuisine",
      missions: ["Réaliser les préparations à textures modifiées (IDDSI 3–6), **Finger Food** et enrichissements", "Gérer sans erreur les allergies/intolérances (**14 allergènes OIA**)", "Effectuer la plonge, nettoyage approfondi PND et relevés de températures quotidiens", "Préparer les collations enrichies et plateaux spéciaux (soins palliatifs)"],
      kpis: ["Zéro erreur d'allergène ou de texture IDDSI", "Qualité organoleptique du mixé/haché", "Respect strict PND"],
      traps: "Improviser un mixage de dernière minute sans vérifier la présence de grumeaux ou de fibres (risque d'étouffement fatal).",
      interactions: "Chef de cuisine, diététicienne, équipes d'office / soins."
    },
    {
      id: "dieteticien", name: "Diététicien·ne diplômé·e (ASDD)", family: "Restauration",
      diploma: "Bachelor HES Nutrition et diététique (membre ASDD)", reportingTo: "Direction soins ou lien transversal DA/Cuisine",
      missions: ["Dépister et traiter la dénutrition (MNA, NRS-2002, pesées, bilans biologiques)", "Valider les plans de menus cycliques, enrichissements et **CNO**", "Adapter les régimes thérapeutiques avec le médecin et les niveaux **IDDSI** avec le logopédiste", "Former les soignants et la cuisine au repérage des troubles alimentaires"],
      kpis: ["Taux de résidents à risque dénutrition suivis", "Réduction des pertes de poids non voulues", "Qualité nutritionnelle des menus"],
      traps: "Restreindre excessivement le sel/sucre/gras chez une personne âgée très fragile : la priorité en EMS est le plaisir et l'apport calorique !",
      interactions: "Logopédiste, médecins répondants, chef de cuisine, ICUS, familles."
    },
    {
      id: "gouvernante", name: "Responsable de l'intendance / Gouvernant·e", family: "Intendance & Linge",
      diploma: "Brevet fédéral de responsable du secteur hôtelier et intendance", reportingTo: "Directeur·trice adjoint·e",
      missions: ["Superviser nettoyage/bionettoyage, lingerie, cafétéria/service salle et accueil hôtelier", "Garantir les protocoles d'hygiène **HPCI (VD) / VigiGerme (GE)** (isolements, épidémies)", "Piloter la qualité de vie hôtelière (chambres, décoration, odeurs, linge)", "Planifier les équipes GEI/AFP, gérer les stocks produits et le parc matériel"],
      kpis: ["Scores audits propreté/hygiène", "Satisfaction hôtelière résidents & familles", "Consommation produits & absentéisme équipe"],
      traps: "Ne voir l'intendance que comme du ménage : les agents d'intendance sont souvent les premiers à détecter une détresse ou une panne en chambre.",
      interactions: "ICUS (synchronisation toilettes/ménage), infirmier·ère HPCI, technique, lingerie, cuisine."
    },
    {
      id: "gei", name: "Gestionnaire en intendance (GEI) & Employé·e intendance (AFP)", family: "Intendance & Linge",
      diploma: "CFC Gestionnaire en intendance (GEI) / AFP Employé·e en intendance", reportingTo: "Responsable de l'intendance",
      missions: ["Assurer l'entretien quotidien et périodique des chambres, communs et zones de soins", "Appliquer le code couleur microfibres, le dosage des désinfectants et la marche en avant", "Aider au service des repas, collations et dressage des salles à manger", "Respecter la discrétion, la dignité et la vie privée des résidents dans leur lieu de vie"],
      kpis: ["Respect plan de nettoyage & protocoles isolement", "Absence de plaintes qualité chambre", "Bon usage produits (ergonomie & sécurité)"],
      traps: "Négliger le rôle relationnel de ces professionnels : ils assurent la « chaleur de maison » autant que les soignants.",
      interactions: "Résidents, gouvernante, soignants/ASSC, buanderie, technique."
    },
    {
      id: "buanderie", name: "Responsable buanderie / Lingère (circuit RABC)", family: "Intendance & Linge",
      diploma: "Formation interne / expérience RABC / CFC GEI", reportingTo: "Responsable de l'intendance",
      missions: ["Traiter le linge résident (marquage, tri, lavage, séchage, raccommodage) et gérer le linge plat (souvent sous-traité)", "Appliquer la stricte séparation linge sale / linge propre (**norme RABC**)", "Gérer les cycles thermiques/chimiques pour linge contaminé (gastro, gale, COVID, bactéries multirésistantes)", "Suivre les contrats blanchisserie externe (ex. blanchisseries industrielles ou ateliers protégés)"],
      kpis: ["Taux de linge perdu/abîmé (source majeure de plaintes familles !)", "Respect circuit sale/propre", "Délai de retour linge (24–48 h)"],
      traps: "Sous-estimer l'émotion liée à un pull perdu ou rétréci : pour une famille, c'est souvent le symbole d'un manque de respect global.",
      interactions: "Intendance, unités de soins (tri sacs solubles infectieux), fournisseurs blanchisserie, familles."
    },
    {
      id: "technique", name: "Responsable technique / Concierge d'établissement / Agent·e d'exploitation", family: "Technique & Sécurité",
      diploma: "CFC agent·e d'exploitation + Brevet fédéral concierge / technicien bâtiment", reportingTo: "Directeur·trice adjoint·e",
      missions: ["Piloter la maintenance préventive et curative (CVC, électricité, ascenseurs, sonnettes appel malade, lits médicalisés)", "Gérer le logiciel **GMAO**, les contrats prestataires et le budget entretien", "Prévenir la **légionellose** (relevés réguliers température ECS, purges robinets inutilisés)", "Assurer l'entretien des extérieurs, déneigement, gestion déchets/DASRI et piquet technique"],
      kpis: ["Délai de clôture des tickets pannes critiques (< 4 h)", "Taux réalisation maintenance préventive", "Consommation énergie (eau/électricité/chauffage)"],
      traps: "Repousser le contrôle des températures d'eau chaude sanitaire (risque légionellose mortelle) ou laisser un lit/rail de transfert hors service.",
      interactions: "Direction (investissement/CAPEX), soins (pannes chambre), cuisine (froid/hottes), ECA/prestataires."
    },
    {
      id: "perco-msst", name: "Chargé·e de sécurité au travail (PERCO / MSST) & Sécurité incendie", family: "Technique & Sécurité",
      diploma: "Formation **CFST / SUVA** (PERCO) + chargé·e de sécurité incendie AEAI", reportingTo: "Direction (mission transversale souvent couplée Technique ou Qualité)",
      missions: ["Déployer la directive **MSST (10 règles)** : inventaire dangers, ergonomie manutention, produits chimiques", "Organiser la protection incendie (**ECA Vaud / normes AEAI**), exercices d'évacuation annuels et plans feu", "Assurer le suivi des alarmes, portes coupe-feu, extincteurs et éclairage de secours", "Enquêter sur les accidents professionnels (LAA) et proposer des mesures préventives"],
      kpis: ["1 exercice évacuation/an tracé", "Baisse du nombre/gravité accidents LAA", "100 % collaborateurs formés gestes feu"],
      traps: "En Suisse, le Directeur/DA reste **pénalement responsable** si un incendie ou un accident grave révèle une négligence MSST/AEAI !",
      interactions: "SUVA, ECA/OCIRT, pompiers locaux, technique, RRH, tous les collaborateurs."
    },
    {
      id: "si-nlpd", name: "Responsable SI / Support IT & Référent·e nLPD", family: "IT & Qualité",
      diploma: "CFC informaticien / Bachelor HES-SO / Certificat DPO-nLPD", reportingTo: "Directeur·trice adjoint·e ou RAF",
      missions: ["Administrer le réseau, wifi, téléphonie/DECT, sauvegardes immuables et **cybersécurité** (phishing, ransomware)", "Maintenir le **DPI/DUI** (Sadies, CareCoach, NetCare), planning (PolyPoint/PEP), ERP (Abacus) et **CARA (DEP)**", "Garantir la conformité **nLPD** (registre des traitements, gestion des accès, contrat sous-traitants, violation de données)", "Former les utilisateurs et piloter les contrats d'infogérance"],
      kpis: ["Disponibilité SI critique (> 99,5 %)", "Sauvegardes testées trimestriellement", "Zéro faille droits d'accès (départs collaborateurs désactivés le jour J)"],
      traps: "Oublier que la nLPD prévoit des **amendes pénales personnelles** jusqu'à 250 000 CHF en cas de violation intentionnelle grave.",
      interactions: "Tous les services, éditeurs logiciels, hébergeur suisse certifié, PFPDT / préposé cantonal."
    },
    {
      id: "qualite-log-anim", name: "Référent·e Qualité, Logistique/Achats & Animation/Service social", family: "IT & Qualité",
      diploma: "Diplômes dédiés (SAQ/ISO · Brevet logistique · ES animation socioculturelle · Bachelor travail social)", reportingTo: "DA / Direction générale",
      missions: ["**Qualité-Risques** : gestion documentaire, audits internes, CIRS, préparation SQS/Qualivista", "**Achats/Logistique** : stocks tampons (matériel nursing/incontinence, gants), appels d'offres, FIFO", "**Animation socioculturelle** : programme vie sociale, sorties, bénévoles, liens écoles/commune", "**Assistant·e social·e** : droits financiers, PC/SPC, relations APEA/curateurs, soutien aux familles"],
      kpis: ["Avancement PAQ & clôture EI CIRS", "Zéro rupture stocks soins/protections", "Taux participation résidents aux animations"],
      traps: "Laisser ces fonctions clés travailler en silos : elles alimentent directement l'image externe de l'institution et la satisfaction des familles.",
      interactions: "Ensemble de l'établissement, fournisseurs médicaux, bénévoles, communes, curateurs."
    }
  ];

  const SUPPORT_MATRIX = [
    { scenario: "Admission d'un nouveau résident", lead: "Admissions / DA", actors: "ICUS · Médecin · Intendance (chambre) · Cuisine (IDDSI/allergies) · Technique (lit/badge) · Comptabilité", keyRisk: "Oublier un régime/allergène ou un document légal (représentant thérapeutique/MLML)." },
    { scenario: "Inspection inopinée SCAV / OFCO", lead: "Chef de cuisine + DA", actors: "Diététicienne · Intendance (offices) · Technique (chaîne froid/ECS) · Direction", keyRisk: "Classeur HACCP non tenu à jour, sondes non étalonnées ou température maintien chaud < +65 °C." },
    { scenario: "Panne technique critique / Légionellose", lead: "Resp. technique + DA", actors: "Direction · ICUS · Intendance · HPCI/VigiGerme · Prestataires externes", keyRisk: "Absence de plan de continuité (douches, chauffage, ascenseur) et défaut d'information aux équipes/familles." },
    { scenario: "Événement indésirable grave (CIRS niv. 3–4)", lead: "Référent·e Qualité + Direction", actors: "ICUS · Médecin répondant · RRH · APEA/TPAE ou DGS si obligatoire", keyRisk: "Réaction punitive qui tue la déclaration future, ou oubli d'une déclaration légale externe." },
    { scenario: "Bouclage budgétaire cantonal (DGCS/DCS)", lead: "RAF + Direction", actors: "DA · RRH (ETP/CCT) · Cuisine (coût denrées) · Technique (CAPEX) · Conseil de fondation", keyRisk: "Hypothèses d'occupation ou de masse salariale déconnectées du mandat signé." },
    { scenario: "Absence imprévue week-end / Piquet", lead: "Cadre de piquet (DA/ICUS)", actors: "Pool interne · Intérimaires validés · Cuisine/Intendance · RRH (régularisation LTr)", keyRisk: "Dépassement des heures légales LTr (repos 11 h) ou appel d'un intérimaire non briefé sur la sécurité/IDDSI." },
    { scenario: "Épidémie nosocomiale (gastro/grippe/COVID)", lead: "Infirmier·ère HPCI + Direction", actors: "Médecin canton./répondant · Gouvernante · Buanderie RABC · Cuisine (plateaux) · Familles", keyRisk: "Rupture de la marche en avant du linge ou communication tardive aux proches créant la panique." },
    { scenario: "Renouvellement contrat restauration / linge", lead: "DA + RAF", actors: "Chef cuisine / Gouvernante · Achats · Commission menus · Conseil de fondation", keyRisk: "Reconduction tacite sans audit de performance, pénalités ou clauses de réversibilité." }
  ];

  D.JOBS = JOBS;
  D.SUPPORT_JOBS = SUPPORT_JOBS;
  D.SUPPORT_MATRIX = SUPPORT_MATRIX;
})();
