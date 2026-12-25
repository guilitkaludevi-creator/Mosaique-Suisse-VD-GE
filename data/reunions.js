/* ==========================================================================
   Mosaïque Suisse · VD & GE — Réunions, Formel & Informel (reunions.js)
   22 types de réunions + règles formelles/informelles + 12 pièges FR + 14 sous-entendus.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const MEETINGS = [
    {
      id: "cf", name: "Conseil de fondation (CF)", full: "Organe stratégique suprême de la fondation",
      kind: "Gouvernance", formality: "Formel", frequency: "4 à 6× / an (2–3 h)",
      participants: "Membres bénévoles du CF, Président·e, Directeur·trice (+ DA/RAF sur invitation ou point précis).",
      purpose: "Valide la stratégie, les comptes révisés, le budget, les investissements majeurs, la nomination du directeur et les risques majeurs.",
      decision: "Décisions souveraines (vote inscrit au PV formel).",
      preparation: "Dossier envoyé **7 à 10 jours avant** (notes de synthèse chiffrées, scénarios + recommandation claire, aucune surprise en séance).",
      pvRule: "PV formel relu et approuvé à la séance suivante, signé Président + secrétaire, archivage 10 ans+.",
      caution: "Ne jamais laver son linge sale opérationnel en CF ni court-circuiter son Directeur devant les membres du Conseil !",
      cantonNote: "En Suisse, les membres du CF sont souvent des notables locaux/élus : sobriété, rigueur et respect du temps."
    },
    {
      id: "bureau-cf", name: "Bureau du Conseil", full: "Comité restreint exécutif du Conseil de fondation",
      kind: "Gouvernance", formality: "Formel", frequency: "Mensuel ou bimestriel",
      participants: "Président·e, Vice-président·e, Trésorier·ère, Directeur·trice.",
      purpose: "Prépare les ordres du jour du CF, suit les dossiers urgents (RH sensible, travaux, crise médiatique/DGS).",
      decision: "Arbitrages intermédiaires dans la limite de sa délégation statutaire.",
      preparation: "Point flash 1 page avec risques et décisions attendues.",
      pvRule: "Relevé de décisions confidentiel transmis aux membres du bureau.",
      caution: "Toute urgence majeure doit être remontée vite et factuellement : les Suisses détestent apprendre une crise par la presse.",
      cantonNote: "Particulièrement actif dans les fondations vaudoises (AVOP) et genevoises (FEGEMS/INSOS)."
    },
    {
      id: "comm-fin", name: "Commission financière / d'audit", full: "Sous-commission finance & contrôle interne du CF",
      kind: "Gouvernance", formality: "Formel", frequency: "3 à 4× / an",
      participants: "Trésorier·ère, 1–2 membres finance, Directeur·trice, RAF, DA (si concerné).",
      purpose: "Examine le budget détaillé, les écarts semestriels, la trésorerie, le contrôle interne (SCI) et le rapport de l'organe de révision.",
      decision: "Préavis technique transmis au Conseil de fondation.",
      preparation: "Tableaux Excel propres, écarts justifiés par cause (occupation, ETP, denrées, énergie).",
      pvRule: "PV synthétique annexé au dossier du CF.",
      caution: "Connaître ses chiffres au pourcent près ; un flou sur les réserves ou les heures sup ruine instantanément la crédibilité.",
      cantonNote: "Vérifie la conformité avec le plan comptable CURAVIVA/ARTISET ou REKOLE®."
    },
    {
      id: "ag-assoc", name: "Assemblée générale (AG)", full: "Organe suprême (si statut association)",
      kind: "Gouvernance", formality: "Formel", frequency: "1× / an",
      participants: "Membres de l'association, comité, direction, invités/communes.",
      purpose: "Approuve rapport d'activité, comptes, décharge du comité et élit les membres.",
      decision: "Votes statutaires formels.",
      preparation: "Rapport annuel sobre et valorisant, bilan chiffré transparent.",
      pvRule: "PV officiel conservé dans les statuts.",
      caution: "Éviter le jargon technique excessif ; valoriser l'utilité sociale pour les familles et la commune.",
      cantonNote: "Courant pour les EMS associatifs et réseaux régionaux (ex. AVASAD)."
    },
    {
      id: "codir", name: "CODIR / Séance de direction", full: "Comité de direction exécutif",
      kind: "Direction & Support", formality: "Formel", frequency: "Hebdomadaire (1 h 30 – 2 h)",
      participants: "Directeur·trice, DA, Responsable soins (RSoins), RAF, RRH, parfois chefs de secteur.",
      purpose: "Pilotage transversal hebdomadaire : occupation, absences critiques, incidents CIRS, projets, arbitrages ressources et alignement des messages.",
      decision: "Décisions exécutives opérationnelles.",
      preparation: "ODJ envoyé 48 h avant avec points « Info / Discussion / Décision » et temps alloué.",
      pvRule: "PV décisionnel **Qui / Quoi / Quand** diffusé sous 24–48 h.",
      caution: "Ne pas transformer le CODIR en séance de gestion de cas individuels résidents (ce qui appartient au colloque clinique).",
      cantonNote: "Le ton est calme, structuré, consensuel : les désaccords forts se traitent en bilatérale avant la séance !"
    },
    {
      id: "bilaterale-dir-da", name: "Bilatérale hebdomadaire Directeur ↔ DA", full: "Point de synchronisation du binôme de direction",
      kind: "Direction & Support", formality: "Semi-formel", frequency: "Hebdomadaire (45–60 min)",
      participants: "Directeur·trice et Directeur·trice adjoint·e uniquement.",
      purpose: "Aligner les priorités, remonter les signaux faibles terrain, débriefer les arbitrages délicats et répartir la charge de piquet/représentation.",
      decision: "Alignement de ligne managériale (« une seule voix »).",
      preparation: "Liste courte de 5 points : blocages, signaux RH, décisions à valider, agenda externe.",
      pvRule: "Notes partagées (pas besoin de PV lourd).",
      caution: "C'est ICI que tu peux exprimer un désaccord franc en toute loyauté — jamais en public devant les équipes.",
      cantonNote: "Clé absolue de réussite dans un duo suisse Directeur / DA."
    },
    {
      id: "colloque-cadres", name: "Colloque des cadres (CoCa)", full: "Réunion de tous les cadres opérationnels et support",
      kind: "Direction & Support", formality: "Formel", frequency: "Mensuel ou bimensuel (1 h 30)",
      participants: "Direction, DA, ICUS, chefs de secteur éducatif, chef cuisine, gouvernante, resp. technique, RRH.",
      purpose: "Diffuser la stratégie institutionnelle, coordonner les interfaces entre services, traiter les projets transversaux et la culture managériale.",
      decision: "Coordination et mise en œuvre collective.",
      preparation: "Supports visuels courts, tour de table équilibré, temps d'échange structuré.",
      pvRule: "PV synthétique diffusé aux cadres avec messages clés à relayer en équipes.",
      caution: "Veiller à donner autant de voix aux métiers support (cuisine, intendance, technique) qu'au soin/éducatif !",
      cantonNote: "Le terme « colloque » remplace systématiquement « réunion » en Suisse romande."
    },
    {
      id: "coord-support", name: "Coordination des services support", full: "Point opérationnel transversal admin & logistique",
      kind: "Direction & Support", formality: "Semi-formel", frequency: "Hebdomadaire / bimensuel (45 min)",
      participants: "DA (animateur), chef de cuisine, gouvernante, resp. technique, accueil/admissions, SI.",
      purpose: "Résoudre les frictions quotidiennes (travaux vs ménage, livraisons, chambres à libérer, événements familles, réparations urgentes).",
      decision: "Priorisation opérationnelle immédiate.",
      preparation: "Tableau visuel des tickets GMAO, entrées/sorties de la semaine et événements à venir.",
      pvRule: "To-do list partagée (responsable + échéance).",
      caution: "C'est l'instance reine du DA responsable admin/services support : rythmée, concrète, orientée solutions.",
      cantonNote: "Éviter la réunion fleuve : debout ou autour du café en 30–45 min max si les sujets sont simples."
    },
    {
      id: "revue-direction", name: "Revue de direction Qualité (ISO / SQS)", full: "Bilan annuel obligatoire du système de management qualité",
      kind: "Direction & Support", formality: "Formel", frequency: "1× / an (demi-journée)",
      participants: "Direction, DA, Référent·e qualité, responsables de processus clés.",
      purpose: "Passer en revue audits internes/externes, CIRS, enquêtes satisfaction résidents/familles/collaborateurs, objectifs qualité et ressources.",
      decision: "Fixe les objectifs qualité N+1 et les ressources allouées.",
      preparation: "Indicateurs consolidés sur 12 mois + comparatif N-1.",
      pvRule: "PV formel **obligatoire et audité** par SQS / ISO 9001 / Qualivista.",
      caution: "Un auditeur qualité lit immédiatement ce PV pour vérifier l'implication réelle de la direction.",
      cantonNote: "Exigence centrale pour le certificat **FEGEMS-SQS** (GE) et **Qualivista** (VD)."
    },
    {
      id: "colloque-pluri", name: "Colloque pluridisciplinaire", full: "Réunion clinique / socio-éducative de l'unité",
      kind: "Clinique & Accompagnement", formality: "Semi-formel", frequency: "Hebdomadaire (1 h)",
      participants: "ICUS / chef secteur, infirmiers, ASSC, éducateurs, ASE, parfois physio/ergo/psy/diététicienne.",
      purpose: "Coordonner l'accompagnement, ajuster les plans de soins, gérer les troubles comportementaux/déglutition et soutenir la cohérence d'équipe.",
      decision: "Ajustements cliniques et organisationnels d'unité.",
      preparation: "Ordre des situations priorisé, données DPI/CareCoach/Sadies à jour.",
      pvRule: "Notes cliniques reportées directement dans le dossier résident (nLPD !).",
      caution: "En tant que DA, assister occasionnellement en observateur respectueux : écouter le travail réel sans confisquer la parole clinique.",
      cantonNote: "Vocabulaire suisse incontournable : on dit toujours « aller au colloque »."
    },
    {
      id: "pai-pia", name: "Colloque de synthèse (PAI / PIA)", full: "Élaboration du Projet d'Accompagnement Individualisé",
      kind: "Clinique & Accompagnement", formality: "Formel", frequency: "1× / an par résident (+ révisions)",
      participants: "Résident (ou représentant), proches/curateur, référent·e, ICUS/éducateur, paramédical.",
      purpose: "Définir les objectifs de qualité de vie, d'autonomie, de soins et de loisirs de la personne pour l'année.",
      decision: "Engagement collectif écrit sur les objectifs d'accompagnement.",
      preparation: "Recueil préalable des souhaits de la personne et des observations équipe.",
      pvRule: "Document PAI/PIA signé/validé, archivé au dossier informatisé.",
      caution: "Vérifier la cohérence entre objectifs PAI et contraintes réelles (ex. transport, sorties, budgets dédiés).",
      cantonNote: "Exigence forte dans les institutions LIPPI (VD/GE) au titre de l'autodétermination."
    },
    {
      id: "releve", name: "Relève / Transmissions inter-équipes", full: "Passage de témoin matin / après-midi / nuit",
      kind: "Clinique & Accompagnement", formality: "Semi-formel", frequency: "2 à 3× / jour (15–30 min)",
      participants: "Équipe sortante et équipe entrante (soins / éducatif).",
      purpose: "Transmettre les faits saillants (chutes, fièvre, refus repas, visites, consignes urgentes) pour assurer la continuité 24/7.",
      decision: "Priorisation opérationnelle du quart.",
      preparation: "Support DPI structuré (éviter le hors-sujet ou les jugements de valeur).",
      pvRule: "Traçabilité orale appuyée sur les transmissions écrites du dossier.",
      caution: "Ne pas multiplier les relèves trop longues (coût salarial caché énorme + fatigue). Tester des formats ciblés !",
      cantonNote: "Sur Genève et Vaud, la durée de relève est intégrée au temps de travail rémunéré."
    },
    {
      id: "comm-adm", name: "Commission d'admission", full: "Examen des nouvelles demandes d'entrée",
      kind: "Clinique & Accompagnement", formality: "Formel", frequency: "Hebdomadaire ou au fil de l'eau",
      participants: "DA / resp. admissions, ICUS / resp. soins, médecin répondant, parfois assistante sociale / éducateur.",
      purpose: "Évaluer l'adéquation entre les besoins du candidat (soins, PAA, polyhandicap, régimes) et les capacités réelles de la maison.",
      decision: "Acceptation, liste d'attente ou refus motivé.",
      preparation: "Dossier médical, évaluation autonomie (PLAISIR/BESA/rapport AI), disponibilité chambre adaptée.",
      pvRule: "Décision tracée et motivée (confidentialité nLPD).",
      caution: "Éviter deux extrêmes : accepter un cas ingérable pour remplir un lit, ou refuser par confort au détriment du taux d'occupation.",
      cantonNote: "Articulation directe avec **BRIO** (Vaud) et **Info-EMS** (Genève)."
    },
    {
      id: "ethique", name: "Colloque d'éthique / Espace de réflexion", full: "Analyse collégiale de situations moralement complexes",
      kind: "Clinique & Accompagnement", formality: "Semi-formel", frequency: "Au besoin / trimestriel",
      participants: "Équipe concernée, direction/ICUS, médecin, psychologue, parfois aumônier ou comité d'éthique externe.",
      purpose: "Délibérer sur fin de vie, directives anticipées, refus de soin/alimentation, mesures MLML, liberté vs sécurité.",
      decision: "Orientation argumentée, respectueuse des droits et apaisante pour l'équipe.",
      preparation: "Grille d'analyse éthique (faits, valeurs en tension, cadre légal CC/OPAS, options).",
      pvRule: "Synthèse des repères retenus et mise à jour des directives dans le dossier.",
      caution: "Ne pas confondre colloque éthique et gestion disciplinaire ou juridique.",
      cantonNote: "Très développé dans les EMS romands (appui possible des comités d'éthique cantonaux/HUG/CHUV)."
    },
    {
      id: "supervision", name: "Supervision / Analyse de pratiques (APP)", full: "Espace protégé animé par un intervenant externe",
      kind: "Clinique & Accompagnement", formality: "Informel", frequency: "4 à 8× / an",
      participants: "Équipe (sans la hiérarchie directe !) + superviseur·e externe certifié·e.",
      purpose: "Prendre du recul sur le vécu émotionnel, la violence/agressivité, la fin de vie et la dynamique collective.",
      decision: "Aucune décision hiérarchique (espace d'élaboration).",
      preparation: "Budget prévu au plan de formation / qualité.",
      pvRule: "**Aucun PV nominatif transmis à la direction** (confidentialité absolue !).",
      caution: "Ne jamais demander au superviseur ce qui s'est dit ; garantir la sécurité psychologique protège la fidélisation.",
      cantonNote: "Standard culturel très respecté dans les institutions socio-éducatives et PAA suisses."
    },
    {
      id: "crex-cirs", name: "Revue CIRS / CREX", full: "Analyse systémique des événements indésirables",
      kind: "Clinique & Accompagnement", formality: "Formel", frequency: "Mensuel (45–60 min)",
      participants: "Référent·e qualité, DA/direction, représentants soins/éducatif/support concernés.",
      purpose: "Transformer les erreurs et presque-accidents en amélioration durable (culture juste, méthode ALARM).",
      decision: "Plan d'actions préventives priorisé (max 2–3 actions réalistes).",
      preparation: "Fiches CIRS anonymisées ou contextualisées avec chronologie factuelle.",
      pvRule: "Actions ajoutées au plan d'amélioration continue (PAQ).",
      caution: "Tolérance zéro envers la recherche de bouc émissaire : si on sanctionne une déclaration honnête, plus personne ne déclarera.",
      cantonNote: "Outil exigé par ISO 9001, FEGEMS-SQS et Qualivista."
    },
    {
      id: "cope", name: "Commission du personnel (CoPe)", full: "Instance interne de représentation des collaborateurs",
      kind: "Dialogue social", formality: "Formel", frequency: "4 à 6× / an (+ urgences)",
      participants: "Délégués élus du personnel + Direction / DA / RRH.",
      purpose: "Relayer les préoccupations collectives, consulter sur les changements d'horaires, règlements, santé/sécurité et projets d'organisation.",
      decision: "Rôle consultatif et de proposition (décision finale à la direction, sauf droits CCT).",
      preparation: "ODJ co-construit 1 semaine avant ; réponses documentées aux questions précédentes.",
      pvRule: "PV signé conjointement et diffusé à l'ensemble du personnel (affichage / intranet).",
      caution: "Beaucoup plus apaisée et pragmatique qu'un CSE français conflictuel : jouer la transparence et le partenariat loyal !",
      cantonNote: "Encadrée par la Loi sur la participation et les CCT cantonales."
    },
    {
      id: "syndicats", name: "Rencontre syndicats (SSP / SIT / SYNA)", full: "Dialogue avec les partenaires sociaux externes",
      kind: "Dialogue social", formality: "Formel", frequency: "Au besoin (réorganisation, litige, CCT)",
      participants: "Direction, RRH, secrétaire syndical·e, parfois délégation CoPe.",
      purpose: "Résoudre un différend collectif, valider une interprétation CCT ou accompagner une restructuration.",
      decision: "Accords locaux / engagements écrits dans le respect de la paix du travail.",
      preparation: "Dossier juridique blindé (CO/CCT) ; consulter la faîtière (FEGEMS/AVDEMS/AVOP) en amont !",
      pvRule: "Relevé écrit validé par les deux parties.",
      caution: "Rester factuel, courtois et ferme : ne jamais improviser une promesse salariale en séance.",
      cantonNote: "Le SIT est très actif à Genève ; le SSP-VPOD est majeur sur Vaud et Genève."
    },
    {
      id: "conseil-res", name: "Conseil des résidents / Commission de maison", full: "Instance d'expression des usagers",
      kind: "Dialogue social", formality: "Semi-formel", frequency: "Trimestriel",
      participants: "Résidents représentants, animateur, DA/direction, parfois proche/gouvernante.",
      purpose: "Recueillir les envies et remarques sur la vie quotidienne, les animations, les locaux et l'ambiance.",
      decision: "Propositions et arbitrages directs transparents (expliquer aussi ce qui n'est pas possible).",
      preparation: "ODJ visuel/FALC (facile à lire et à comprendre) en institution handicap.",
      pvRule: "Compte rendu affiché en gros caractères sur les unités.",
      caution: "Rien de pire que de demander l'avis des résidents sans jamais donner suite ni explication !",
      cantonNote: "Forte valorisation en audit Qualivista, FEGEMS-SQS et OFAS-AI 2000."
    },
    {
      id: "comm-menus", name: "Commission menus", full: "Instance participative restauration",
      kind: "Dialogue social", formality: "Semi-formel", frequency: "Trimestriel ou bimestriel",
      participants: "Chef de cuisine, DA/intendant, diététicienne ASDD, résidents, animateur, soignant.",
      purpose: "Évaluer les menus écoulés, ajuster textures/saisonnalité, recueillir les envies culinaires et préparer les repas de fête.",
      decision: "Ajustements des prochains cycles de menus.",
      preparation: "Retour d'enquêtes assiettes/gaspillage + propositions saisonnières du chef.",
      pvRule: "Synthèse affichée près de la salle à manger / cafétéria.",
      caution: "Ne pas promettre des plats hors budget ni négliger l'avis des résidents sous texture mixée IDDSI.",
      cantonNote: "Excellente vitrine qualité auprès des familles et labels Fourchette verte."
    },
    {
      id: "rencontre-familles", name: "Rencontre familles / proches aidants", full: "Soirée d'information ou médiation individuelle",
      kind: "Dialogue social", formality: "Semi-formel", frequency: "1–2× / an (collectif) + au besoin",
      participants: "Direction/DA, ICUS, animation, cuisine/intendance, proches.",
      purpose: "Maintenir le lien de confiance, expliquer les évolutions (travaux, tarifs, virus, projets) et désamorcer les tensions précocement.",
      decision: "Communication, transparence et apaisement.",
      preparation: "Présentation claire, chiffres digestes, temps convivial (apéritif/verrée suisse !).",
      pvRule: "Note récapitulative envoyée par mail/courrier aux familles absentes.",
      caution: "En médiation difficile, toujours préparer les faits, écouter l'émotion d'abord, puis poser le cadre légal/institutionnel calmement.",
      cantonNote: "Une verrée conviviale à la fin d'une soirée familles vaut de l'or en Suisse romande."
    },
    {
      id: "seances-externes", name: "Séances réseau, tutelles & faîtières", full: "DGCS/DCS · FEGEMS/AVDEMS/AVOP · BRIO · APEA",
      kind: "Réseau & Tutelles", formality: "Formel", frequency: "Trimestriel / semestriel",
      participants: "Directeur·trice et/ou DA, représentants cantonaux, pairs d'autres institutions.",
      purpose: "Suivi budgétaire, négociation de mandats, veille réglementaire, partage de bonnes pratiques et régulation des places.",
      decision: "Engagements contractuels ou positionnements de branche.",
      preparation: "Dossier chiffré, benchmark comparatif, mandat clair du Conseil de fondation.",
      pvRule: "PV officiel de la tutelle ou compte rendu de retour au CODIR.",
      caution: "Ne jamais dire du mal d'un confrère ni du canton en réunion publique : le réseau romand est tout petit !",
      cantonNote: "C'est aussi le meilleur lieu informel pour entretenir son réseau entre pairs DA."
    }
  ];

  const FORMEL_INFORMEL = {
    formalRules: [
      { title: "Ponctualité suisse absolue", detail: "Arriver 3–5 min avant l'heure. Être en retard sans prévenir envoie un signal de désorganisation immédiat." },
      { title: "Ordre du jour (ODJ) anticipé", detail: "Un sujet important ou chiffré s'envoie 48 h à 10 j avant (CF). On ne découvre jamais un gros problème en séance." },
      { title: "Culture du consensus & de la concordance", detail: "La décision se construit patiemment pour embarquer tout le monde. Imposer brutalement par l'autorité bloque durablement l'équipe." },
      { title: "PV décisionnel (Qui / Quoi / Quand)", detail: "Toute séance formelle laisse une trace factuelle et brève. Ce qui n'est pas écrit au PV n'a souvent pas d'existence officielle." },
      { title: "Sobriété émotionnelle & ton posé", detail: "Parler calmement, structuré, sans hausser la voix ni gesticuler. La colère publique fait perdre instantanément la face et la crédibilité." },
      { title: "Respect de la voie hiérarchique", detail: "Ne jamais court-circuiter un ICUS ou le Directeur devant ses subordonnés ou le Conseil de fondation." },
      { title: "Vouvoiement & titres mesurés", detail: "Vouvoiement par défaut au premier contact (équipes, CF, familles, tutelles). Le tutoiement s'établit souvent assez vite en interne, mais toujours à l'initiative du pair/hiérarchique." },
      { title: "Préparation chiffrée & réalisme", detail: "Toujours adosser une proposition à un coût CHF, un impact ETP/CCT et un risque mesuré. Les grands concepts abstraits convainquent peu." }
    ],
    informalLevers: [
      { title: "Le « pré-alignement » avant séance", detail: "La vraie décision suisse se prépare souvent en bilatérale 2 jours avant le CODIR ou le CF (« tour de chauffe »). Zéro embuscade en public !" },
      { title: "La pause des « dix heures »", detail: "Rituel sacré en Suisse romande ! 15 min de café en fin de matinée : mine d'informations sur le climat social et lien humain hors hiérarchie." },
      { title: "Le tour de maison quotidien", detail: "Passer 15 min par jour en cuisine, buanderie, atelier technique, accueil et unités. Dire bonjour par les prénoms : crédibilité terrain imbattable." },
      { title: "La cafétéria institutionnelle", detail: "Déjeuner de temps en temps avec des équipes différentes (pas toujours en vase clos direction). Capte les signaux faibles bien avant les rapports CIRS." },
      { title: "Verrées & apéros d'équipe", detail: "En Suisse romande, la « verrée » après un projet, une inspection réussie ou une soirée familles scelle la confiance et détend les tensions." },
      { title: "Le réseau des pairs faîtières", detail: "Les déjeuners ou pauses café aux assemblées FEGEMS/AVDEMS/AVOP/INSOS permettent de partager des grilles, fournisseurs et retours d'expérience." },
      { title: "L'écoute active de l'assistante & du concierge", detail: "L'assistante de direction et le concierge/technicien connaissent 90 % de ce qui va arriver dans la maison avant tout le monde." },
      { title: "Échanges informels cadrés", detail: "L'informel sert à écouter, tester une idée et désamorcer. Il ne sert JAMAIS à prendre une décision cachée ni à contourner un cadre." }
    ],
    frenchManagerTraps: [
      { trap: "Être trop direct / tranchant en public", fix: "Reformuler de façon posée et orientée solutions ; garder les recadrages francs pour le tête-à-tête." },
      { trap: "Vendre un grand concept théorique", fix: "Parler concret, faisable, chiffré en CHF/ETP et étape par étape." },
      { trap: "Imposer son autorité statutaire (« c'est moi le DA »)", fix: "Gagner la légitimité par l'écoute, la fiabilité et le respect des délais." },
      { trap: "Parler tout le temps de la France (« chez nous en France… »)", fix: "S'intégrer au référentiel local (EMS, CCT, DGS, CO) ; ne comparer que si on vous le demande." },
      { trap: "Improviser en séance sans pré-alignement", fix: "Tester les sujets sensibles en bilatérale avant la réunion officielle." },
      { trap: "Couper la parole ou combler les silences", fix: "En Suisse, un silence signifie souvent réflexion, pas rejet. Laisser 3 secondes de respiration !" },
      { trap: "Négliger la ponctualité (« 5 min de retard parisien »)", fix: "Être assis 2 min avant l'heure ; 5 min de retard = manque de respect." },
      { trap: "Sous-estimer le poids d'un PV ou d'un mail", fix: "La parole compte : si vous dites « je m'en occupe », faites-le dans le délai annoncé." },
      { trap: "Créer du conflit frontal face à la CoPe / syndicats", fix: "Privilégier le dialogue constructif, factuel et loyal (culture de la paix du travail)." },
      { trap: "Mépriser ou oublier les métiers support", fix: "Cuisine, intendance et technique pèsent lourd dans la qualité perçue et la réputation." },
      { trap: "Confondre le tutoiement chaleureux avec familiarité", fix: "Même avec un « tu » amical, l'exigence de rigueur, de discrétion et de résultat reste intacte." },
      { trap: "Oublier que « tout se sait » en Suisse romande", fix: "Le réseau VD/GE est minuscule : discrétion totale sur vos anciens/actuels employeurs et collègues." }
    ],
    subtextDecoder: [
      { id: "sub-1", context: "CODIR", phrase: "« C'est une idée intéressante, il faudra y réfléchir… »", literal: "Nous allons l'étudier.", realMeaning: "Poliment : non, ou pas du tout prioritaire / pas encore mûr pour l'équipe.", goodReaction: "Demander : « Quels freins ou conditions voyez-vous pour que ça devienne pertinent plus tard ? »", badReaction: "Croire que c'est validé et lancer le projet la semaine suivante." },
      { id: "sub-2", context: "Équipe", phrase: "« On a toujours fait comme ça ici. »", literal: "Une habitude existe.", realMeaning: "Inquiétude face à un changement qui n'a pas été co-construit ou peur de perdre du temps.", goodReaction: "Comprendre la fonction protectrice de l'ancienne méthode, puis expérimenter en pilote.", badReaction: "Répondre que c'est archaïque et imposer votre nouvelle procédure le lundi." },
      { id: "sub-3", context: "Conseil de fondation", phrase: "« Est-ce qu'on a regardé d'autres variantes ? »", literal: "Simple question de curiosité.", realMeaning: "Votre proposition unique ne rassure pas encore (trop chère ou pas assez documentée).", goodReaction: "Préparer un comparatif 3 scénarios (statu quo / intermédiaire / optimal) avec coûts CHF.", badReaction: "Défendre avec passion votre seule option." },
      { id: "sub-4", context: "RH", phrase: "« C'est un peu spécial ces derniers temps dans l'unité… »", literal: "Atmosphère légèrement différente.", realMeaning: "Signal d'alarme sérieux : conflit latent, épuisement ou risque de démission/arrêt maladie !", goodReaction: "Prendre le temps d'un entretien individuel discret dans les 48 h pour diagnostiquer.", badReaction: "Minimiser et attendre le prochain entretien annuel." },
      { id: "sub-5", context: "CODIR", phrase: "« Je ne sais pas si c'est le bon moment. »", literal: "Doute de calendrier.", realMeaning: "L'équipe ou la direction est saturée (ou il existe un blocage politique non dit).", goodReaction: "Vérifier en bilatérale quelle priorité doit être déplacée ou quel feu vert manque.", badReaction: "Insister pour forcer la date malgré tout." },
      { id: "sub-6", context: "Canton / Tutelle", phrase: "« Votre dossier mérite quelques précisions complémentaires. »", literal: "Petit ajout de détail.", realMeaning: "Votre dossier comporte des manques sérieux sur la conformité ou la justification budgétaire.", goodReaction: "Appeler poliment le gestionnaire, demander la liste exacte des attendus et livrer avant la deadline.", badReaction: "Renvoyer un paragraphe vague en pensant que ça suffira." },
      { id: "sub-7", context: "Équipe", phrase: "« Ah oui, on va voir… » (avec un sourire neutre)", literal: "Nous examinerons.", realMeaning: "Scepticisme fort ou résistance passive ; l'équipe ne s'est pas approprié la décision.", goodReaction: "Donner la parole en tête-à-tête : « Qu'est-ce qui te pose souci concrètement ? »", badReaction: "Prendre le sourire pour un accord enthousiaste." },
      { id: "sub-8", context: "Direction", phrase: "« Tu peux peut-être jeter un œil quand tu as un moment. »", literal: "Tâche très optionnelle.", realMeaning: "Attendu clairement à court terme, souvent prioritaire — formule adoucie typiquement suisse.", goodReaction: "Confirmer l'échéance : « Parfait, je te fais un retour structuré jeudi matin, ça te va ? »", badReaction: "Le repousser à dans trois semaines." },
      { id: "sub-9", context: "Entretien d'embauche", phrase: "« Nous apprécions les personnalités modestes et pragmatiques. »", literal: "Préférence de tempérament.", realMeaning: "Attention à l'arrogance ou à l'excès de jargon ; on cherche un manager fiable, calme et proche du terrain.", goodReaction: "Valoriser des réussites concrètes attribuées à l'équipe (« nous avons… ») et l'humilité d'apprendre le système CH.", badReaction: "Réciter un discours très égocentré ou « vendre du rêve »." },
      { id: "sub-10", context: "Conseil de fondation", phrase: "« Merci pour cet exposé très complet. » (suivi d'un silence)", literal: "Compliment chaleureux.", realMeaning: "Soit c'est validé sans débat, soit personne n'est vraiment convaincu et la réserve va sortir plus tard.", goodReaction: "Demander : « Y a-t-il des questions ou pouvons-nous formaliser la validation de la décision ? »", badReaction: "Enchaîner directement sur un autre point sans acte de décision clair." },
      { id: "sub-11", context: "RH / Certificat", phrase: "« Il s'est efforcé de remplir ses tâches à notre satisfaction. »", literal: "Il a fait des efforts.", realMeaning: "Formule codée **négative** dans un certificat de travail suisse ! (« s'est efforcé » = résultat insuffisant).", goodReaction: "Exiger/vérifier les formulations exactes du certificat (art. 330a CO) dans notre décodeur RH.", badReaction: "Lire au premier degré comme un compliment." },
      { id: "sub-12", context: "Équipe", phrase: "« On n'est pas en France ici. »", literal: "Rappel géographique.", realMeaning: "Agacement face à un réflexe, un ton ou une référence française perçue comme déplacée.", goodReaction: "Sourire calmement : « Tu as tout à fait raison, aide-moi à m'assurer qu'on respecte bien l'usage d'ici. »", badReaction: "Se braquer ou justifier que le modèle français est meilleur." },
      { id: "sub-13", context: "Restauration / Support", phrase: "« On fera avec… » (chef de cuisine ou concierge)", literal: "Acceptation simple.", realMeaning: "Frustration accumulée (manque de moyens, matériel obsolète ou sentiment de ne pas être consulté).", goodReaction: "Prendre 10 min pour aller voir sur place et co-construire un plan d'action réaliste.", badReaction: "S'en réjouir et ne rien changer." },
      { id: "sub-14", context: "Informel / Dix heures", phrase: "« Tu as vu le mail de la direction hier ? »", literal: "Simple curiosité.", realMeaning: "Le message formel a été mal compris ou a inquiété le terrain (rumeur en cours).", goodReaction: "Écouter ce qui inquiète, clarifier avec calme et prévenir le Directeur/CODIR si besoin d'une note.", badReaction: "Rejeter le dialogue ou répondre sèchement « il suffit de lire »." }
    ]
  };

  D.MEETINGS = MEETINGS;
  D.FORMEL_INFORMEL = FORMEL_INFORMEL;
})();
