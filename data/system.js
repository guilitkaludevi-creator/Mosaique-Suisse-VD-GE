/* ==========================================================================
   Mosaïque Suisse · VD & GE — Système de santé (system.js)
   22 établissements, 26 acteurs/employeurs, Financement & Frontalier, Lois.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const ESTABLISHMENTS = [
    {
      id: "chuv", name: "CHUV — Centre hospitalier universitaire vaudois", short: "CHUV", canton: "Vaud",
      family: "Sanitaire", type: "Hôpital universitaire public · État de Vaud & UNIL",
      audience: "Patients aigus, cas complexes, soins tertiaires, pédiatrie, psychiatrie et urgences cantonales.",
      definition: "Premier employeur hospitalier du canton de Vaud (~12 000 collaborateurs). Établissement de droit public rattaché au DSAS, combinant soins, enseignement (UNIL) et recherche clinique.",
      devices: ["Urgences adultes & pédiatriques", "Soins aigus somatiques & intensifs", "Département de psychiatrie (Cery)", "Centre universitaire de réadaptation", "Consultations ambulatoires & plateaux techniques"],
      professions: ["Direction générale & directeurs de département", "Médecins chefs, cadres de soins (ICUS)", "ASSC, infirmiers HES, physiothérapeutes", "Chefs de projet organisation, qualité, contrôle de gestion", "Logistique hospitalière, restauration centrale, SI"],
      funding: "SwissDRG (55 % canton / 45 % assureurs LAMal), TARDOC/TARMED ambulatoire, TARPSY psychiatrie, dotation académique cantonale.",
      partners: ["FHV", "AVASAD / CMS", "BRIO", "DGS Vaud", "EMS vaudois", "HUG (collaboration Vaud-Genève)"],
      manager: "Maîtriser les flux d'aval (BRIO), les indicateurs ANQ, la gouvernance matricielle (département médico-administratif) et l'échelle des traitements de l'État de Vaud.",
      sources: ["vdDgs", "swissdrg", "tardoc", "anq"]
    },
    {
      id: "hug", name: "HUG — Hôpitaux universitaires de Genève", short: "HUG", canton: "Genève",
      family: "Sanitaire", type: "Établissement public médical · Plus gros employeur GE",
      audience: "Population genevoise et bassin franco-valdo-genevois, urgences, maternité, gériatrie, psychiatrie et cas de recours.",
      definition: "Réseau hospitalier universitaire multi-sites (Cluse-Roseraie, Trois-Chêne, Belle-Idée, Loëx, Bellerive, Joli-Mont) réunissant près de 13 000 collaborateurs.",
      devices: ["Hôpital principal & Urgences", "Hôpital des Trois-Chêne (gériatrie)", "Domaine de Belle-Idée (psychiatrie)", "Loëx / Bellerive (réadaptation)", "Hôpital des enfants & Maternité"],
      professions: ["Direction générale & directions fonctionnelles", "Médecins, pharmaciens, infirmiers spécialisés", "Managers de projet, qualiticiens, économistes santé", "Service d'hôtellerie, cuisine centrale, logistique", "Service VigiGerme / Prévention infection"],
      funding: "SwissDRG (part canton GE + assureurs), TARDOC ambulatoire, TARPSY, financement mission universitaire UNIGE.",
      partners: ["IMAD", "FEGEMS", "DGS Genève", "CHUV", "Cliniques privées genevoises", "CARA"],
      manager: "Comprendre les passerelles HUG ↔ EMS/IMAD, le dispositif VigiGerme, la gestion de projets transversaux et la grille salariale État de Genève (classes 14–22 pour cadres).",
      sources: ["geDgs", "swissdrg", "tardoc", "anq"]
    },
    {
      id: "fhv", name: "Hôpitaux régionaux vaudois (FHV)", short: "FHV · EHC · GHOL · eHnv · HRC", canton: "Vaud",
      family: "Sanitaire", type: "Fondations/SA reconnues d'intérêt public · Soins aigus de proximité",
      audience: "Population des bassins régionaux vaudois (La Côte, Morges, Nord vaudois, Riviera-Chablais, Vallée de Joux, Pays-d'Enhaut).",
      definition: "La Fédération des hôpitaux vaudois regroupe des hôpitaux régionaux indépendants (EHC Morges, GHOL Nyon, eHnv Yverdon, HRC Rennaz, etc.) offrant soins aigus, urgences et souvent des EMS/CTR rattachés.",
      devices: ["Urgences régionales 24/7", "Médecine interne, chirurgie, obstétrique", "Centres de traitement et réadaptation (CTR)", "Unités de soins aigus ou EMS intégrés", "Ambulatoire et consultations spécialisées"],
      professions: ["Direction générale & direction des finances/RH", "Responsables qualité, gestion des risques, hôtellerie", "Médecins, ICUS, infirmiers, ASSC", "Restauration hospitalière & technique GMAO"],
      funding: "SwissDRG (55/45) + mandats de planification hospitalière vaudoise (DGS).",
      partners: ["CHUV", "AVASAD / CMS", "Réseaux de soins vaudois", "DGS Vaud", "AVDEMS"],
      manager: "Postes très accessibles aux profils Master MES (qualité, organisation, direction adjointe admin/support) avec une culture plus agile que le CHUV.",
      sources: ["fhv", "vdDgs", "swissdrg"]
    },
    {
      id: "cliniques-privees", name: "Cliniques privées & groupes hospitaliers", short: "La Tour · Hirslanden · SMN", canton: "VD & GE",
      family: "Sanitaire", type: "Privé lucratif ou fondation · Liste hospitalière ou hors liste",
      audience: "Patients assurés de base (si sur liste cantonale), semi-privé et privé (assurances complémentaires LCA).",
      definition: "Acteurs majeurs de l'offre romande : Hôpital de La Tour (Meyrin), Clinique des Grangettes / La Colline / Cecil / Bois-Cerf (Hirslanden), Genolier (Swiss Medical Network), Clinique de La Source (Lausanne).",
      devices: ["Chirurgie & médecine aiguë", "Urgences privées (ex. La Tour)", "Maternité & oncologie", "Plateaux ambulatoires haute technicité", "Hôtellerie haut de gamme / conciergerie"],
      professions: ["Direction d'exploitation & adjoint·e opérationnel·le", "Responsable qualité / accréditation ISO", "Contrôleur de gestion, facturation LCA/LAMal", "Responsable hôtellerie, gouvernante, chef de cuisine"],
      funding: "SwissDRG + suppléments hôteliers et honoraires médicaux LCA (assurances complémentaires).",
      partners: ["Assureurs privés & LAMal", "Médecins agréés indépendants", "DGS VD / GE", "ANQ"],
      manager: "Fort accent sur l'expérience patient/hôtellerie, la rentabilité opérationnelle, les relations avec les médecins agréés et des rémunérations parfois supérieures au public.",
      sources: ["geDgs", "vdDgs", "anq"]
    },
    {
      id: "psychiatrie", name: "Hôpitaux & secteurs de psychiatrie", short: "DP-CHUV · Nant · Belle-Idée", canton: "VD & GE",
      family: "Sanitaire", type: "Public ou fondation d'utilité publique · Soins psychiques",
      audience: "Enfants, adolescents, adultes et personnes âgées (psychogériatrie) en crise ou suivi au long cours.",
      definition: "Structuré en secteurs géographiques (ex. Fondation de Nant pour l'Est vaudois, DP-CHUV à Cery, Secteur psychiatrie HUG à Belle-Idée). Associe hospitalisation et ambulatoire.",
      devices: ["Unités hospitalières aiguës & soins intensifs", "Hôpitaux de jour & équipes mobiles", "Consultations ambulatoires spécialisées", "Placement à des fins d'assistance (PAFA)", "Transition vers foyers psychiatriques"],
      professions: ["Psychiatres, psychologues, infirmiers psy", "Ergothérapeutes, assistants sociaux, pairs praticiens", "Directions administratives, qualité, sécurité"],
      funding: "TARPSY (forfaits journaliers dégressifs selon groupe de cas psychiatriques) + TARDOC ambulatoire.",
      partners: ["APEA / TPAE", "Foyers handicap psychique", "EMS PAA", "Police/urgences", "DGS"],
      manager: "Maîtriser les obligations légales PAFA, les droits des patients, la sécurité des équipes et les interfaces avec les mesures de protection de l'adulte.",
      sources: ["ccPa", "vdDgs", "geDgs", "anq"]
    },
    {
      id: "readaptation", name: "Centres de réadaptation (CTR / Cliniques)", short: "Lavigny · Beau-Séjour · SUVA", canton: "VD & GE",
      family: "Sanitaire", type: "Public, fondation ou privé · Réadaptation post-aiguë",
      audience: "Patients après AVC, chirurgie lourde, traumatisme ou maladie neurologique/musculosquelettique.",
      definition: "Établissements intermédiaires essentiels (Institution de Lavigny, Beau-Séjour HUG, CTR régionaux FHV, Clinique romande de réadaptation SUVA à Sion).",
      devices: ["Réadaptation neurologique, locomotrice, cardiaque", "Plateaux techniques physio/ergo/logopédie", "Évaluation autonomie & retour domicile", "Bilan déglutition IDDSI"],
      professions: ["Médecins rééducateurs, physiothérapeutes, ergothérapeutes, logopédistes", "Équipes soins (ICUS, ASSC)", "Directions support, diététique ASDD, qualité"],
      funding: "ST Reha (système tarifaire national de réadaptation depuis 2022) + part cantonale.",
      partners: ["CHUV / HUG / FHV", "IMAD / AVASAD", "EMS", "SUVA / LAA"],
      manager: "Piloter la durée moyenne de séjour, la coordination logopédiste-cuisine (dysphagie) et la continuité vers le domicile ou l'EMS.",
      sources: ["swissdrg", "iddsi", "anq"]
    },
    {
      id: "ems-geriatrie", name: "EMS — Mission gériatrie & soins de longue durée", short: "EMS Gériatrie", canton: "VD & GE",
      family: "Médico-social · Grand âge", type: "Fondation, association, SA ou communal · Équivalent EHPAD",
      audience: "Personnes âgées en perte d'autonomie physique ou cognitive légère nécessitant un accompagnement et des soins 24/7.",
      definition: "Lieu de vie médicalisé soumis à autorisation cantonale d'exploiter et de diriger. Géré en grande majorité par des fondations privées reconnues d'intérêt public ou des communes.",
      devices: ["Chambres individuelles / unités de vie", "Soins médicaux délégués & OPAS 24/7", "Restauration interne ou satellite (Fourchette verte Senior)", "Animation socioculturelle & vie sociale", "Intendance, lingerie & maintenance interne"],
      professions: ["Directeur·trice (Diplôme fédéral) & Directeur·trice adjoint·e", "ICUS, infirmiers, ASSC, ASA", "Chef·fe de cuisine, gouvernant·e/GEI, responsable technique", "Animateur·trice, assistant·e social·e, RAF/RH"],
      funding: "3 étages : assurance LAMal (forfait soins PLAISIR/BESA/RAI-NH), résident (plafond OPAS 23 CHF/j + hôtellerie), canton/commune + PC/SPC.",
      partners: ["DGS & DGCS (VD) / DCS (GE)", "FEGEMS / AGEMS / AVDEMS / HévivA", "BRIO / Info-EMS", "Médecins répondants", "SCAV / OFCO"],
      manager: "Cœur de cible absolu du DA : équilibrer taux d'occupation (>97 %), masse salariale CCT, qualité FEGEMS-SQS/Qualivista, hygiène alimentaire et climat social.",
      sources: ["fegems", "avdems", "heviva", "opas", "geCctEms", "cctSan21"]
    },
    {
      id: "ems-paa", name: "EMS — Psychiatrie de l'âge avancé (PAA)", short: "EMS PAA", canton: "VD & GE",
      family: "Médico-social · Grand âge", type: "EMS spécialisé psycho-gériatrique · Unité sécurisée",
      audience: "Personnes âgées présentant des troubles cognitifs sévères (Alzheimer, démences apparentées) ou troubles psychiatriques stabilisés.",
      definition: "Structure ou unité protégée nécessitant une architecture adaptée (déambulation sécurisée, contrôle d'accès), un ratio soignant renforcé et des protocoles MLML stricts.",
      devices: ["Unités protégées / cantous suisses", "Approches non médicamenteuses (Humanitude, Montessori)", "Ateliers thérapeutiques & Manger-Mains (Finger Food)", "Protocoles MLML validés avec APEA/TPAE"],
      professions: ["Directeur·trice / DA", "ICUS spécialisé psychogériatrie, infirmiers psy, ASSC", "Psychologue, ergothérapeute, animateur", "Équipes cuisine (textures IDDSI, Finger Food)"],
      funding: "Identique aux EMS avec classes de soins PLAISIR/BESA élevées et dotation cantonale adaptée.",
      partners: ["Psychiatres consultants", "APEA / TPAE", "Proches aidants", "HPCI / VigiGerme", "DGS"],
      manager: "Vigilance extrême sur le risque de fugue, les mesures limitant la liberté (MLML), la prévention de la dénutrition (Finger Food) et l'épuisement des équipes.",
      sources: ["ccPa", "avdems", "fegems"]
    },
    {
      id: "uat", name: "UAT / Courts séjours & répit en EMS", short: "UAT · Court séjour", canton: "VD & GE",
      family: "Médico-social · Grand âge", type: "Unité d'accueil temporaire intégrée à un EMS",
      audience: "Personnes âgées vivant à domicile (répit pour proches aidants, convalescence post-hospitalière, évaluation avant entrée définitive).",
      definition: "Dispositif très encouragé par les politiques cantonales vaudoises et genevoises pour retarder l'entrée en long séjour et soulager les hôpitaux aigus.",
      devices: ["Séjours de 1 à 4 semaines renouvelables", "Sorties hospitalières de convalescence", "Bilan d'autonomie multidisciplinaire", "Coordination étroite avec CMS / IMAD"],
      professions: ["Référent·e admission / DA", "ICUS, ASSC, ergo/physio", "Intendance (rotation rapide des chambres)"],
      funding: "Forfait journalier court séjour (canton + LAMal + participation résident plafonnée).",
      partners: ["BRIO (VD)", "IMAD / AVASAD", "Hôpitaux", "Proches aidants"],
      manager: "Exige une forte réactivité administrative (entrées/sorties hebdomadaires), une rotation lingerie/nettoyage impeccable et un pilotage fin du taux de remplissage.",
      sources: ["avdems", "fegems", "vdDgcs"]
    },
    {
      id: "cat-fdj", name: "CAT (Vaud) & Foyers de jour (Genève)", short: "CAT · Foyer de jour", canton: "VD & GE",
      family: "Médico-social · Grand âge", type: "Accueil de jour médicalisé ou socio-éducatif",
      audience: "Seniors fragilisés ou atteints de troubles cognitifs vivant à domicile et leurs proches aidants.",
      definition: "Centre d'accueil temporaire (CAT en VD) ou Foyer de jour (GE, ex. réseau FEGEMS). Propose repas conviviaux, activités stimulantes et surveillance de soins en journée.",
      devices: ["Accueil de 1 à 5 jours/semaine", "Transports adaptés porte-à-porte", "Repas thérapeutique de midi (IDDSI / Fourchette verte)", "Soutien aux proches aidants"],
      professions: ["Responsable CAT / foyer de jour", "Infirmier·ère, ASSC, animateur·trice", "Chauffeurs, cuisine satellite ou interne"],
      funding: "Tarif journalier (canton, commune, participation bénéficiaire, aide financière PC/SPC).",
      partners: ["AVASAD / CMS", "IMAD", "EMS porteur", "Associations Alzheimer VD/GE"],
      manager: "Souvent rattaché à un EMS : le DA optimise les synergies restauration/animation/transport et suit la facturation à la journée de présence effective.",
      sources: ["fegems", "avdems", "vdDgcs"]
    },
    {
      id: "lae-iepa", name: "Appartements avec encadrement (VD) & IEPA (GE)", short: "LAE · IEPA", canton: "VD & GE",
      family: "Médico-social · Grand âge", type: "Logement accompagné senior (intermédiaire)",
      audience: "Personnes âgées autonomes ou en début de perte d'autonomie souhaitant un logement sécurisé sans médicalisation lourde.",
      definition: "Immeubles avec encadrement pour personnes âgées (IEPA à Genève) ou appartements protégés/encadrés (VD). Alternative clé au modèle EMS, portée par le virage domiciliaire.",
      devices: ["Logements privatifs accessibles PMR", "Référent·e social·e sur site", "Bouton d'alarme / sécurité 24/7", "Repas optionnels & salle commune"],
      professions: ["Gérant·e / responsable social·e", "Concierge / intendant·e", "Intervenants externes IMAD / CMS"],
      funding: "Loyer (évent. subventionné) + forfait encadrement/sécurité ; soins facturés à l'acte par IMAD/CMS.",
      partners: ["IMAD / AVASAD", "Fondations immobilières / communes", "EMS voisin"],
      manager: "Bien tracer la frontière entre prestations d'encadrement comprises et soins délégués à l'externe pour éviter le glissement de tâches et la responsabilité juridique.",
      sources: ["geDcs", "vdDgcs", "imad", "avasad"]
    },
    {
      id: "handicap-poly", name: "Institution polyhandicap adulte (équivalent MAS)", short: "Foyer polyhandicap", canton: "VD & GE",
      family: "Handicap & Socio-éducatif", type: "Fondation reconnue d'intérêt public · LIPPI",
      audience: "Adultes polyhandicapés ou présentant une paralysie cérébrale grave nécessitant aide humaine et surveillance médicale constante.",
      definition: "Correspondance directe avec une MAS française ! Exemples majeurs : Fondation Echaud (Cugy VD, 80 résidents), Fondation Clair Bois (Genève), Fondation de Vernand (VD).",
      devices: ["Unités de vie résidentielles 24/7", "Centre de jour / ateliers sensoriels", "Pôle soins infirmiers & paramédical (physio, ergo, logo)", "Balnéothérapie, CAA, transport adapté", "Cuisine interne (forte part IDDSI/mixé/enrichi)"],
      professions: ["Directeur général & DA admin/services support", "Éducateurs ES/HES, ASE, infirmiers, ASSC", "Logopédiste, diététicien·ne ASDD, physio", "Chef de cuisine, intendance, maintenance, RAF, RRH"],
      funding: "Financement cantonal LIPPI : contrat/mandat de prestations, subventions d'exploitation, prix de pension (AI/PC/SPC).",
      partners: ["DGCS / DAH (VD)", "DCS (GE)", "AVOP (VD)", "INSOS GE", "HUG / CHUV", "APEA / TPAE"],
      manager: "Ton terrain d'excellence direct ! Ton expérience MAS est directement transposable si tu y ajoutes le vocabulaire suisse (LIPPI, AVOP/INSOS, CCT sociale, IDDSI, piquet).",
      sources: ["lippi", "avop", "insosGe", "vdDgcs", "geDcs"]
    },
    {
      id: "handicap-di", name: "Foyers socio-éducatifs (déficience intellectuelle)", short: "Foyer DI · ESE", canton: "VD & GE",
      family: "Handicap & Socio-éducatif", type: "Fondation d'utilité publique · Hébergement & jour",
      audience: "Adultes présentant une déficience intellectuelle légère à sévère ou des troubles du spectre autistique (TSA).",
      definition: "Grandes fondations romandes : Eben-Hézer (VD), Fondation Cherpillod (VD), Aigues-Vertes (GE), Fondation Ensemble (GE), Pôle Autisme (GE).",
      devices: ["Foyers d'hébergement collectif", "Appartements accompagnés en ville", "Centres d'activités de jour (CAJ)", "Équipes de soutien à l'autonomie"],
      professions: ["Direction & chefs de secteur éducatif", "Éducateurs sociaux, maîtres socioprofessionnels (MSP), ASE", "Infirmiers, psychologues, intendance"],
      funding: "LIPPI (mandat cantonal de prestations, prix de pension, contribution usager via rente AI + PC).",
      partners: ["AVOP / INSOS GE", "Office AI", "APEA / TPAE", "DGCS / DCS"],
      manager: "Concilier autodétermination (Convention ONU CDPH), qualité de vie, gestion d'équipes multi-sites et suivi rigoureux du mandat financier.",
      sources: ["lippi", "avop", "insosGe", "artiset"]
    },
    {
      id: "ateliers-proteges", name: "Ateliers protégés & réinsertion (équivalent ESAT)", short: "Atelier protégé · MSP", canton: "VD & GE",
      family: "Handicap & Socio-éducatif", type: "Établissement socioprofessionnel (EPI, Sgipa, Polyval)",
      audience: "Personnes en situation de handicap ou en réinsertion professionnelle disposant d'une capacité de travail partielle ou adaptée.",
      definition: "Propose des emplois adaptés encadrés par des maîtres socioprofessionnels (MSP) : blanchisserie, cuisine, espaces verts, conditionnement, informatique. Ex : EPI, Sgipa, Foyer-Handicap (GE), Polyval (VD).",
      devices: ["Ateliers de production & prestations externes", "Mesures de réinsertion AI", "Blanchisserie/restauration industrielle", "Coaching vers l'économie ordinaire"],
      professions: ["Direction & responsables de production", "Maîtres socioprofessionnels (MSP)", "Conseillers en insertion, RH, contrôle gestion"],
      funding: "Double ressource : subventions cantonales/AI + chiffre d'affaires commercial (facturation aux clients/EMS).",
      partners: ["Office AI", "Entreprises clientes", "EMS partenaires (linge/repas)", "AVOP / INSOS"],
      manager: "Équilibre délicat entre mission sociale d'inclusion, productivité économique, sécurité au travail (SUVA/MSST) et normes HACCP si atelier cuisine.",
      sources: ["lippi", "insosGe", "avop", "suvaMsst"]
    },
    {
      id: "handicap-enfant", name: "Institutions handicap enfants & ados (ex-IME)", short: "ESE · Pédago-thérapeutique", canton: "VD & GE",
      family: "Handicap & Socio-éducatif", type: "Enseignement spécialisé & internat/externat",
      audience: "Enfants et adolescents (0–18/20 ans) en situation de handicap moteur, sensoriel, intellectuel ou TSA.",
      definition: "Intègre pédagogie spécialisée (scolarité cantonale adaptée), thérapies (logopédie, ergothérapie, psychomotricité) et hébergement. Ex : Fondation de Verdeil (VD), Clair Bois école (GE), Foyer-Handicap.",
      devices: ["Écoles spécialisées / externat", "Internats hebdomadaires", "Service éducatif itinérant (SEI ≈ SESSAD)", "Équipes thérapeutiques intégrées"],
      professions: ["Direction, doyens pédagogiques", "Enseignants spécialisés, éducateurs, thérapeutes", "Intendance, cuisine scolaire, transport"],
      funding: "Département de la formation (DEF VD / DIP GE) — fin de financement fédéral AI depuis la RPT 2008.",
      partners: ["DEF / DIP cantonal", "Service de l'enseignement spécialisé", "Familles", "Pédiatres/HUG/CHUV"],
      manager: "Comprendre les calendriers scolaires, la double gouvernance pédagogique/médico-sociale et la transition critique vers l'âge adulte (18 ans, passage au mandat LIPPI).",
      sources: ["vdDgcs", "geDcs", "avop", "insosGe"]
    },
    {
      id: "handicap-psy", name: "Foyers & structures handicap psychique", short: "Foyer psy · Résidences", canton: "VD & GE",
      family: "Handicap & Socio-éducatif", type: "Socio-éducatif & réhabilitation psychosociale",
      audience: "Adultes souffrant de troubles psychiques stabilisés souhaitant retrouver autonomie, logement et insertion.",
      definition: "Acteurs reconnus comme Trajets, Fondation de l'Orme, EPI (GE), Sésame, Fondation de Nant/Cery (partenaires VD). Travaille sur le rétablissement.",
      devices: ["Foyers ouverts / studios de transition", "Accompagnement en appartement privé", "Ateliers de réhabilitation & job coaching", "Soutien pairs praticiens"],
      professions: ["Éducateurs, infirmiers psy, pairs praticiens", "Chef·fe de secteur, direction adjointe"],
      funding: "Mandat cantonal (DCS/DGCS) + AI/PC/SPC.",
      partners: ["Psychiatrie ambulatoire", "HUG / CHUV", "APEA / TPAE", "Office AI"],
      manager: "Manager la souplesse du cadre, les crises psychiques, la coordination hospitalière et la stigmatisation extérieure.",
      sources: ["geDcs", "vdDgcs", "ccPa"]
    },
    {
      id: "imad", name: "IMAD — Institution genevoise de maintien à domicile", short: "IMAD", canton: "Genève",
      family: "Domicile & Orientation", type: "Établissement public autonome cantonal",
      audience: "Personnes de tout âge nécessitant soins infirmiers, aide pratique, repas livrés ou accompagnement à domicile à Genève.",
      definition: "Pilier absolu du maintien à domicile genevois (~3 500 collaborateurs). Dispose d'une CCT spécifique, de centres de maintien à domicile (CMAD) et livre des milliers de repas par jour.",
      devices: ["Soins infirmiers à domicile", "Aide pratique & accompagnement", "Service des repas à domicile", "Équipes mobiles spécialisées (psy, palliatif)", "Proximité avec les IEPA"],
      professions: ["Responsables d'équipe / d'antenne", "Infirmiers, ASSC, aides familiales", "Chefs de projet transition hôpital-domicile, qualité, contrôle gestion"],
      funding: "LAMal (forfaits soins OPAS) + subvention cantonale GE + participation usager plafonnée.",
      partners: ["HUG", "DGS / DCS Genève", "FEGEMS", "Médecins de ville", "CARA"],
      manager: "Excellent vivier d'emplois cadres (organisation, qualité, contrôle de gestion, coordination) pour un profil Master MES.",
      sources: ["imad", "geDgs", "opas"]
    },
    {
      id: "avasad", name: "AVASAD & CMS (Centres médico-sociaux)", short: "AVASAD · CMS", canton: "Vaud",
      family: "Domicile & Orientation", type: "Association de droit privé d'intérêt public",
      audience: "Habitants du canton de Vaud nécessitant aide, soins à domicile, repas ou soutien aux proches aidants.",
      definition: "L'AVASAD fédère et coordonne 8 associations régionales (ex. APROMAD, ASPMAD) qui gèrent les CMS vaudois. Affiliée à la CCT Santé 21.",
      devices: ["Soins infirmiers & soins de base", "Aide au ménage & livraison repas", "Ergothérapie & diététique à domicile", "Consultations proches aidants & prévention"],
      professions: ["Directeurs de région / responsables de centre", "Infirmiers, ASSC, aides familiales", "Coordinateurs qualité, RH, planification"],
      funding: "LAMal (OPAS) + subventions État de Vaud/communes + participation bénéficiaire.",
      partners: ["CHUV / FHV", "BRIO", "Réseaux de soins vaudois", "DGS / DGCS Vaud"],
      manager: "Comprendre l'articulation cantonale (AVASAD) vs régionale (CMS) et le futur impact d'EFAS sur le financement ambulatoire/domicile.",
      sources: ["avasad", "cctSan21", "efas"]
    },
    {
      id: "osad-prives", name: "OSAD privés (Organisations de soins à domicile)", short: "OSAD privés", canton: "VD & GE",
      family: "Domicile & Orientation", type: "Entreprises privées ou infirmiers indépendants",
      audience: "Patients à domicile préférant ou nécessitant un prestataire privé complémentaire à IMAD/AVASAD.",
      definition: "Marché privé dynamique (Spitex privé, coopératives, réseaux d'infirmiers indépendants) soumis à autorisation cantonale d'exploiter (DGS).",
      devices: ["Soins aigus & chroniques à domicile", "Soins de nuit / garde continue", "Aide privée non remboursée LAMal"],
      professions: ["Directeur d'exploitation, infirmier·ère coordinateur·trice", "Gestionnaire planning & facturation TARMED/OPAS"],
      funding: "LAMal pour les soins prescrits (selon OPAS) + facturation directe pour l'aide non médicale.",
      partners: ["Assureurs LAMal", "Médecins traitants", "DGS VD/GE"],
      manager: "Forte pression réglementaire sur les autorisations d'exploiter, le contrôle de la facturation OPAS et la fidélisation du personnel soignant.",
      sources: ["opas", "vdDgs", "geDgs"]
    },
    {
      id: "brio-reseaux", name: "BRIO & Réseaux de soins vaudois", short: "BRIO · RSRL", canton: "Vaud",
      family: "Domicile & Orientation", type: "Réseaux régionaux de coordination sanitaire",
      audience: "Patients en sortie d'hospitalisation, seniors complexes et professionnels libéraux/institutionnels vaudois.",
      definition: "Le canton de Vaud est découpé en 4 réseaux de soins (RSRL Lausanne, La Côte, Nord Broye, Haut-Léman). BRIO est le Bureau régional d'information et d'orientation gérant l'accès aux places d'EMS.",
      devices: ["Orientation unique vers EMS & UAT", "Coordination sorties hospitalières (gestion des lits d'aval)", "Équipes mobiles spécialisées", "Centralisation des listes d'attente EMS"],
      professions: ["Coordinateurs BRIO / gestionnaires de flux", "Médecins & infirmiers de liaison", "Directeurs de réseau"],
      funding: "Financement cantonal DGS/DGCS.",
      partners: ["CHUV / FHV", "AVASAD / CMS", "AVDEMS / HévivA", "EMS vaudois"],
      manager: "En tant que DA d'un EMS vaudois, le bureau BRIO est ton interlocuteur quasi quotidien pour les admissions et les lits vacants.",
      sources: ["vdDgs", "vdDgcs", "avdems"]
    },
    {
      id: "info-ems-ge", name: "Permanence Info-EMS & Portail places GE", short: "Info-EMS GE", canton: "Genève",
      family: "Domicile & Orientation", type: "Dispositif cantonal d'orientation (FEGEMS/DCS)",
      audience: "Personnes âgées, familles, assistants sociaux hospitaliers cherchant une place en EMS genevois.",
      definition: "Point d'entrée et d'information unique à Genève pour connaître les disponibilités en EMS, les démarches d'admission et les aides financières (SPC).",
      devices: ["Base centralisée des lits disponibles", "Aide au choix & orientation", "Coordination avec les HUG et IMAD"],
      professions: ["Conseillers orientation", "Responsables admissions des EMS genevois"],
      funding: "Canton de Genève (DCS) & FEGEMS.",
      partners: ["HUG", "IMAD", "EMS genevois", "SPC"],
      manager: "Tenir à jour en temps réel les disponibilités et la réactivité d'admission : un lit vide en EMS coûte très cher (perte de recettes immédiate).",
      sources: ["fegems", "geDcs"]
    },
    {
      id: "palliatifs", name: "Unités & équipes mobiles de soins palliatifs", short: "Rive-Neuve · EMSP", canton: "VD & GE",
      family: "Sanitaire", type: "Hôpital spécialisé / Fondation / Équipe mobile",
      audience: "Patients en fin de vie ou maladies évolutives incurables, en unité spécialisée, à domicile ou en EMS.",
      definition: "Modèle d'excellence romand : Fondation Rive-Neuve (Blonay VD), Unité soins palliatifs HUG/CHUV et Équipes Mobiles de Soins Palliatifs (EMSP) qui interviennent dans les EMS.",
      devices: ["Lits de soins palliatifs spécialisés", "Consultations & EMSP en EMS", "Soutien deuil & proches aidants", "Directives anticipées"],
      professions: ["Médecins palliatologues, infirmiers spécialisés", "Psychologues, aumôniers, bénévoles formés", "Directions & coordination éthique"],
      funding: "Mandats cantonaux + SwissDRG/forfaits palliatifs + soutien fondations/dons.",
      partners: ["EMS", "IMAD / AVASAD", "CHUV / HUG", "Bénévoles"],
      manager: "Indispensable en EMS : savoir mobiliser l'EMSP à temps, recueillir les directives anticipées et soutenir les équipes après les décès.",
      sources: ["vdDgs", "geDgs", "sante2030"]
    }
  ];

  const ACTORS = [
    { id: "dgs-vd", name: "DGS Vaud", full: "Direction générale de la santé (DSAS)", canton: "Vaud", type: "Autorité cantonale", role: "Autorisations d'exploiter et de diriger, planification sanitaire, médecine cantonale, pharmacie cantonale et inspections.", position: "Tutelle sanitaire vaudoise", interaction: "Dépôt des dossiers d'autorisation, déclaration événements graves / maladies transmissibles, veille LSP.", value: "Garant de la légalité et de la sécurité sanitaire sur le canton de Vaud.", sources: ["vdDgs", "vdLsp"] },
    { id: "dgcs-vd", name: "DGCS / DAH Vaud", full: "Direction générale de la cohésion sociale", canton: "Vaud", type: "Autorité cantonale", role: "Financement et planification des EMS, des institutions handicap adultes (LIPPI via la DAH), de l'aide sociale et des prestations complémentaires (PC).", position: "Tutelle financeur médico-social & handicap VD", interaction: "Contrats/mandats de prestations, validation budgets, prix de pension, contrôle dotations.", value: "Principal interlocuteur financier des directions d'EMS et foyers handicap vaudois.", sources: ["vdDgcs", "lippi"] },
    { id: "dgs-ge", name: "DGS Genève", full: "Direction générale de la santé (DSM)", canton: "Genève", type: "Autorité cantonale", role: "Autorisations d'exploiter et d'exercer, surveillance des institutions de santé, médecine cantonale, inspections et planification sanitaire.", position: "Tutelle sanitaire genevoise", interaction: "Déclaration maladies transmissibles/TIAC, autorisations cadres dirigeants, suivi recommandations.", value: "Garant de la conformité sanitaire et de la santé publique genevoise.", sources: ["geDgs"] },
    { id: "dcs-ge", name: "DCS Genève", full: "Département de la cohésion sociale", canton: "Genève", type: "Autorité cantonale", role: "Pilote la politique handicap (Plan stratégique handicap 2017–2030), subventionne les EMS et foyers LIPPI, coordonne le SPC.", position: "Tutelle financeur social & handicap GE", interaction: "Contrats de prestations, subventions d'exploitation, négociations faîtières (FEGEMS/INSOS).", value: "Cadre budgétaire et stratégique des institutions socio-éducatives et EMS genevois.", sources: ["geDcs", "lippi"] },
    { id: "ofsp", name: "OFSP / BAG", full: "Office fédéral de la santé publique", canton: "CH", type: "Autorité fédérale", role: "Législation LAMal, OPAS, Santé2030, réforme EFAS, lutte contre les pandémies, qualité nationale et numérique santé.", position: "Niveau fédéral (Berne)", interaction: "Veille réglementaire, consultations nationales, directives pandémiques.", value: "Cadre macro qui façonne les financements et réformes sur 10 ans.", sources: ["ofsp", "lamal", "sante2030", "efas"] },
    { id: "ofas", name: "OFAS / BSV", full: "Office fédéral des assurances sociales", canton: "CH", type: "Autorité fédérale", role: "Pilote AVS, AI, APG, PC, surveillance des assurances sociales et cadre fédéral LIPPI / OFAS-AI 2000.", position: "Niveau fédéral (Berne)", interaction: "Référentiels qualité handicap, veille rentes AI/PC et API.", value: "Clé pour comprendre le financement indirect des résidents.", sources: ["ofas", "lippi"] },
    { id: "osav", name: "OSAV / BLV", full: "Office fédéral sécurité alimentaire & affaires vétérinaires", canton: "CH", type: "Autorité fédérale", role: "Édicte les normes LDAl, ODAlOUs, OHyg, OIA, recommandations nutritionnelles et allergies.", position: "Normes fédérales restauration", interaction: "Guides sectoriels d'autocontrôle (ex. GHP restauration collective) et alertes rappel produits.", value: "Référence technique absolue en hygiène alimentaire suisse.", sources: ["osav", "ldal", "ohyg"] },
    { id: "scav-ge", name: "SCAV Genève", full: "Service de la consommation et des affaires vétérinaires", canton: "Genève", type: "Contrôle & Inspection", role: "Contrôle inopiné des cuisines d'EMS, hôpitaux, crèches et institutions handicap. Vérifie HACCP, températures, allergènes et traçabilité.", position: "Gendarme hygiène alimentaire GE", interaction: "Inspections physiques, prélèvements, rapport avec délais correctifs, enquête TIAC.", value: "Une bonne note SCAV protège la réputation et l'autorisation d'exploiter.", sources: ["geScav", "odalous"] },
    { id: "ofco-vd", name: "OFCO Vaud", full: "Office de la consommation (Police du commerce / denrées)", canton: "Vaud", type: "Contrôle & Inspection", role: "Contrôle officiel des denrées alimentaires, hygiène des cuisines collectives, eau potable et déclaration allergènes sur Vaud.", position: "Gendarme hygiène alimentaire VD", interaction: "Contrôles inopinés, vérification du concept d'autocontrôle, gestion des alertes sanitaires.", value: "Partenaire strict mais pédagogique si le manuel HACCP est vivant.", sources: ["vdOfco", "odalous"] },
    { id: "fegems", name: "FEGEMS", full: "Fédération genevoise des EMS", canton: "Genève", type: "Association faîtière", role: "Fédère ~40 EMS genevois (>2 600 lits). Négocie les tarifs et la CCT EMS, porte le certificat qualité FEGEMS-SQS et publie les offres d'emploi.", position: "Faîtière patronale EMS GE", interaction: "Commissions DA/qualité, bourse à l'emploi, benchmarking coûts & dotations.", value: "Incontournable pour postuler et réseauter en EMS à Genève.", sources: ["fegems", "geCctEms"] },
    { id: "agems", name: "AGEMS", full: "Association genevoise des EMS", canton: "Genève", type: "Association faîtière", role: "Seconde association patronale des EMS privés/associatifs genevois, co-signataire de la CCT EMS.", position: "Faîtière patronale EMS GE", interaction: "Veille CCT, offres d'emploi, défense des exploitants privés.", value: "Complémentaire à la FEGEMS sur le marché genevois.", sources: ["geCctEms"] },
    { id: "avdems", name: "AVDEMS", full: "Association vaudoise des EMS", canton: "Vaud", type: "Association faîtière", role: "Représente la majorité des EMS vaudois, partenaire de la CCT Santé 21, formations, achats groupés et veille réglementaire.", position: "Faîtière patronale EMS VD", interaction: "Veille DGS/DGCS, groupes d'échange DA, bourse à l'emploi.", value: "Porte d'entrée majeure sur le marché médico-social vaudois.", sources: ["avdems", "cctSan21"] },
    { id: "heviva", name: "HévivA", full: "Association vaudoise d'institutions médico-psycho-sociales", canton: "Vaud", type: "Association faîtière", role: "Représente de nombreux EMS et institutions vaudoises ; porte la démarche qualité **Qualivista** et des prestations RH/juridiques.", position: "Faîtière patronale & Qualité VD", interaction: "Certification Qualivista, conseils RH/CCT, groupes de travail métiers.", value: "Allié stratégique pour la qualité et le réseau direction vaudois.", sources: ["heviva"] },
    { id: "avop", name: "AVOP", full: "Assoc. vaudoise des organisations privées (handicap/social)", canton: "Vaud", type: "Association faîtière", role: "Fédère les fondations socio-éducatives et handicap vaudoises (comme la Fondation Echaud). Partie prenante de la CCT du secteur social parapublic.", position: "Faîtière handicap/social VD", interaction: "Négociations CCT, groupes de DA/RH, bourse d'emploi ciblée handicap.", value: "La faîtière n°1 pour valoriser un parcours MAS dans le canton de Vaud !", sources: ["avop"] },
    { id: "insos-ge", name: "INSOS Genève", full: "INSOS Genève (branche handicap d'ARTISET)", canton: "Genève", type: "Association faîtière", role: "Représente les prestataires de services pour personnes en situation de handicap à Genève auprès du DCS et de l'OFAS.", position: "Faîtière handicap GE", interaction: "Veille LIPPI, échanges inter-institutions, coordination qualité/formation.", value: "Réseau clé pour viser les grandes fondations handicap genevoises.", sources: ["insosGe", "artiset"] },
    { id: "agoeer", name: "AGOEER", full: "Assoc. genevoise des organismes d'éducation et de réinsertion", canton: "Genève", type: "Association faîtière", role: "Fédère des institutions éducatives, sociales et de réinsertion genevoises. Publie une bourse d'emploi très suivie.", position: "Faîtière socio-éducative GE", interaction: "Veille emploi cadre socio-éducatif et échanges de pratiques.", value: "Très utile pour cibler des postes de chef de secteur ou DA.", sources: ["geDcs"] },
    { id: "artiset", name: "ARTISET", full: "Fédération nationale des prestataires (ex-CURAVIVA & INSOS)", canton: "CH", type: "Association faîtière", role: "Fédération faîtière suisse regroupant CURAVIVA (âge), INSOS (handicap) et YOUVITA (enfance). Produit des normes comptables, outils qualité et études.", position: "Faîtière nationale (Berne)", interaction: "Référentiels, formations continues, lobbying EFAS.", value: "Une mine d'or documentaire pour parler le langage de la branche.", sources: ["artiset"] },
    { id: "fhv", name: "FHV", full: "Fédération des hôpitaux vaudois", canton: "Vaud", type: "Fédération sanitaire", role: "Regroupe les hôpitaux régionaux vaudois, mutualise la logistique, les SI, la pharmacie et la formation.", position: "Faîtière hospitalière régionale VD", interaction: "Recrutement cadres/projets, benchmarking, coopération CHUV.", value: "Accès à des postes de chef de projet, qualité et direction adjointe.", sources: ["fhv"] },
    { id: "apea-tpae", name: "APEA (VD) / TPAE (GE)", full: "Autorité / Tribunal de protection de l'adulte et de l'enfant", canton: "VD & GE", type: "Autorité judiciaire", role: "Institue les curatelles, contrôle les placements (PAFA) et tranche en cas de désaccord grave sur les mesures limitant la liberté (MLML).", position: "Protection juridique", interaction: "Signalements situation de vulnérabilité, validation curateurs, comptes rendus.", value: "Indispensable pour sécuriser la responsabilité juridique du DA et du Directeur.", sources: ["ccPa"] },
    { id: "syndicats", name: "SSP-VPOD · SIT · SYNA", full: "Syndicats du secteur sanitaire et social romand", canton: "VD & GE", type: "Partenaires sociaux", role: "Défendent les salariés, négocient et surveillent l'application stricte des CCT (horaires, piquet, vacances, congés).", position: "Contre-pouvoir social", interaction: "Séances paritaires, gestion des conflits collectifs, respect de la paix du travail.", value: "Le SIT est très influent à Genève ; le SSP-VPOD est central sur Vaud et Genève.", sources: ["cctSan21", "geCctEms"] },
    { id: "suva-cfst", name: "SUVA & CFST (MSST)", full: "Caisse nationale d'assurance accidents & Commission sécurité travail", canton: "CH", type: "Assurance & Prévention", role: "Assureur LAA obligatoire (selon branche) et émetteur de la directive MSST (appel à spécialistes de la sécurité au travail).", position: "Sécurité au travail (SST)", interaction: "Déclaration accidents LAA, audit MSST, suivi du PERCO interne.", value: "Éviter les hausses de primes LAA et sécuriser les manutentions/cuisines.", sources: ["suvaMsst"] },
    { id: "eca-ocirt", name: "ECA (VD) / OCIRT (GE)", full: "Assurance incendie & Inspection relations travail", canton: "VD & GE", type: "Contrôle sécurité", role: "ECA Vaud contrôle la prévention incendie AEAI et la défense feu. OCIRT (GE) / Service de l'emploi (VD) contrôlent la LTr et la santé au travail.", position: "Sécurité bâtiment & travail", interaction: "Exercices d'évacuation annuels, contrôle des horaires de nuit/piquet, autorisations.", value: "Responsabilité pénale directe de la direction en cas de manquement incendie ou LTr.", sources: ["eca", "ltr"] },
    { id: "espace-comp", name: "Espace Compétences", full: "Centre de formation romand (Cully VD)", canton: "VD & GE", type: "Formation cadre", role: "Organise le Diplôme fédéral de Directeur·trice d'organisations sociales et médico-sociales (OSMS) et des formations cadres.", position: "Référence diplômante romande", interaction: "Inscription au parcours modulaire en cours d'emploi (2–3 ans) après prise de poste adjoint.", value: "Le tremplin incontournable pour passer d'Adjoint à Directeur titulaire en Suisse.", sources: ["espaceComp"] },
    { id: "fondations-cibles", name: "Fondations phares VD & GE", full: "Echaud · Clair Bois · Eben-Hézer · Vernand · Foyer-Handicap", canton: "VD & GE", type: "Employeurs cibles", role: "Grandes institutions multi-sites offrant des postes de DA admin/support, qualité, RH ou chef de secteur très proches de la MAS.", position: "Cibles prioritaires", interaction: "Candidatures spontanées ciblées + veille sites web + LinkedIn directeurs.", value: "Cœur de cible absolu pour ton profil Master MES + alternance MAS.", sources: ["avop", "insosGe"] },
    { id: "recruteurs", name: "Medicalis · Key Flex · Jobup", full: "Cabinets santé romands & jobboards suisses", canton: "VD & GE", type: "Recrutement", role: "Medicalis et Key Flex recrutent spécifiquement en santé/médico-social romand. Jobup.ch est le n°1 romand des annonces cadres.", position: "Canaux d'accès emploi", interaction: "Alertes quotidiennes Jobup/Indeed.ch, prise de contact LinkedIn avec consultants.", value: "Accélère l'accès au marché caché des postes de direction adjointe.", sources: ["frontaliers"] },
    { id: "cara", name: "CARA (DEP romand)", full: "Communauté de référence du Dossier Électronique du Patient", canton: "VD & GE", type: "Numérique santé", role: "Plateforme romande (VD, GE, VS, FR, JU) portant le DEP fédéral. Permet l'échange sécurisé de documents médicaux entre hôpitaux, médecins et EMS.", position: "Infrastructure numérique", interaction: "Raccordement obligatoire pour les hôpitaux et EMS selon législation.", value: "Équivalent suisse romand de « Mon Espace Santé » / MSSanté.", sources: ["cara"] }
  ];

  const FINANCING = {
    emsThreeTiers: [
      {
        tier: "1er étage — Coûts de soins",
        payer: "Assurance maladie LAMal + Résident (max 23 CHF/j) + Canton/Commune (financement résiduel)",
        tools: "Évaluation PLAISIR (GE/VD), BESA ou RAI-NH → 12 niveaux de soins OPAS (1 à 12)",
        details: "L'assurance LAMal verse un montant fixe par tranche de 20 min de soins (art. 7a OPAS). Le résident paie au maximum 23 CHF/jour (souvent moins selon canton). Tout le reste du coût des soins reconnus est couvert par le financement résiduel du canton et/ou des communes."
      },
      {
        tier: "2e étage — Hôtellerie & accompagnement",
        payer: "Résident (revenus, AVS, LPP, fortune) — relayé par PC (VD) / SPC (GE) si insuffisant",
        tools: "Prix de pension journalier validé ou plafonné par le canton",
        details: "Couvre logement, repas (restauration), linge, nettoyage, animation, administration et frais de capital. Attention : les suppléments privés (chambre luxe, coiffeur) sont hors forfait."
      },
      {
        tier: "3e étage — Dépenses personnelles",
        payer: "Résident (argent de poche garanti par PC/SPC)",
        tools: "Facturation mensuelle séparée (frais privés)",
        details: "Vêtements, téléphonie privée, pédicure, sorties individuelles, tabac, etc. La gestion rigoureuse de cette caisse résident est fréquemment auditée."
      }
    ],
    hospitalSystems: [
      { code: "SwissDRG", scope: "Soins aigus stationnaires", split: "55 % Canton · 45 % Assureurs LAMal", note: "Forfait par cas basé sur diagnostic, procédures et durée (CMI / baserate). Incite à réduire les DMS inutiles → pression sur les sorties vers EMS/UAT !" },
      { code: "TARDOC (2026)", scope: "Prestations médicales ambulatoires", split: "100 % Assureurs LAMal (avant EFAS)", note: "Remplace progressivement l'ancien TARMED (depuis janv. 2026, couplé aux forfaits ambulatoires). Crucial pour la transition vers l'ambulatoire." },
      { code: "TARPSY", scope: "Psychiatrie stationnaire", split: "55 % Canton · 45 % Assureurs LAMal", note: "Forfaits journaliers dégressifs selon la gravité clinique et la durée de séjour." },
      { code: "ST Reha", scope: "Réadaptation stationnaire", split: "55 % Canton · 45 % Assureurs LAMal", note: "Structure tarifaire unifiée nationale pour la réadaptation depuis 2022." }
    ],
    lippiHandicap: {
      title: "Institutions Handicap adultes (LIPPI)",
      summary: "Pas de T2A ni de forfait OPAS classique pour le socio-éducatif : la fondation signe un **contrat / mandat de prestations** pluriannuel avec la DGCS (VD) ou le DCS (GE).",
      points: [
        "Budget annuel négocié et subvention d'exploitation cantonale (couvre le déficit d'exploitation reconnu).",
        "Prix de pension payé par le résident grâce à sa rente AI, à l'allocation pour impotent (API) et aux prestations complémentaires (PC/SPC).",
        "Contrôle serré des ratios ETP, des excédents (réserves affectées plafonnées) et de la comptabilité analytique (REKOLE® / plan comptable CURAVIVA).",
        "Depuis la RPT (2008), la compétence et le financement des institutions handicap relèvent entièrement des cantons (loi fédérale LIPPI = cadre minimal)."
      ]
    },
    efas: {
      title: "Réforme historique EFAS (votée le 24 nov. 2024)",
      timeline: "Stationnaire & ambulatoire dès 2028 · Soins longue durée (EMS & domicile) dès 2032",
      summary: "Le financement uniforme supprime l'absurdité actuelle où le stationnaire est payé à 55 % par le canton / 45 % par les assureurs, tandis que l'ambulatoire est payé à 100 % par les assureurs !",
      formula: "Nouvelle clé unique pour TOUTES les prestations LAMal (aigu, ambulatoire, EMS, soins à domicile) : **26,9 % Cantons · 73,1 % Assureurs LAMal**.",
      impact: "Forte incitation à transférer vers l'ambulatoire et le domicile (IMAD/AVASAD). Pour les EMS, cela modifie en profondeur les flux de financement des soins d'ici 2032."
    },
    threePillars: [
      { pillar: "1er Pilier · AVS / AI / APG / PC", role: "Prévoyance étatique (minimum vital)", detail: "Obligatoire. Taux salarié ~5,3 % (part employeur identique). Finance la retraite de base, l'invalidité et la perte de gain maternité/service." },
      { pillar: "2e Pilier · LPP (Caisse de pension)", role: "Prévoyance professionnelle (maintien du niveau de vie)", detail: "Obligatoire dès le seuil légal. Grandes caisses romandes : CPEV (Vaud), CPEG (Genève), CIEPP. Cotisation progressive selon l'âge (3,5 % à 9 %+ salarié)." },
      { pillar: "3e Pilier · 3a / 3b", role: "Prévoyance individuelle facultative", detail: "Le 3a lié offre une déduction fiscale importante (à Genève si quasi-résident !). À vérifier selon son statut fiscal frontalier." },
      { pillar: "Autres assurances obligatoires", role: "LAA · AC · IJM", detail: "LAA (accidents pro = employeur, non-pro = salarié), AC (chômage 1,1 %), IJM (indemnités journalières maladie — maintient le salaire 80 % pendant 720 j en général, ~0,5–1,2 % salarié)." }
    ],
    frontalierCompare: [
      {
        criterion: "Imposition des revenus",
        vd: "Accord fiscal 1983 (si retour quotidien domicile FR) : **pas d'impôt à la source en Suisse**, imposé en France (plus l'état reverse 4,5 % à la France). Attention au télétravail (plafond 40 % !).",
        ge: "**Impôt à la source prélevé directement à Genève** sur le salaire brut. Possibilité de demander le statut de **quasi-résident** si ≥ 90 % des revenus du foyer sont imposés en Suisse (permet de déduire 3a, frais réels, garde, rachats LPP !)."
      },
      {
        criterion: "Grilles salariales typiques (DA / Cadre)",
        vd: "95 000 – 130 000 CHF brut/an (CCT Santé 21 / CCT sociale). Semaine souvent 41 h 30 – 42 h.",
        ge: "105 000 – 145 000 CHF brut/an (CCT EMS / État de GE). Semaine souvent 40 h."
      },
      {
        criterion: "Télétravail frontalier (avenant FR-CH)",
        vd: "Jusqu'à **40 %** du temps de travail annuel sans perdre le statut fiscal frontalier (au-delà : requalification partielle/totale).",
        ge: "Jusqu'à **40 %** sans bascule fiscale en France (convention fiscale FR-CH en vigueur depuis 2023)."
      },
      {
        criterion: "Assurance maladie (LAMal vs CMU)",
        vd: "**Droit d'option IRRÉVOCABLE** sous 3 mois après prise de poste : LAMal frontalier (prime fixe par personne, souvent plus avantageuse si revenu élevé & sans ayants droit) OU CMU France (8 % du RFR après abattement).",
        ge: "Même règle fédérale (3 mois irrévocable). Dès ~70k–85k CHF seul sans enfant, **LAMal** devient souvent nettement plus avantageuse que la CMU. À simuler selon sa situation familiale !"
      },
      {
        criterion: "Logement & Trajet depuis la frontière",
        vd: "Accès via Pays de Gex/Divonne (Nyon/Morges/Lausanne) ou Jura/Pontarlier/Évian (bateau CGN Lausanne).",
        ge: "Accès via Annemasse, Saint-Julien, Ferney-Voltaire, Thonon, Léman Express (CEVA). Trafic dense mais transport public performant."
      }
    ]
  };

  const HEALTH_POLICY = {
    nationalLaws: [
      { id: "loi-lamal", year: "1994", canton: "CH", title: "LAMal", subtitle: "Loi fédérale sur l'assurance-maladie", summary: "Base universelle obligatoire en Suisse : soins aigus, médicaments, maintien à domicile et forfait soins en EMS.", managerImpact: "Encadre le financement des soins, la liberté de choix, les listes hospitalières/EMS cantonales et la tarification.", sources: ["lamal"] },
      { id: "loi-opas", year: "1995", canton: "CH", title: "OPAS (art. 7 & 7a)", subtitle: "Ordonnance sur les prestations de l'assurance des soins", summary: "Détaille les soins pris en charge en EMS/domicile et fixe les 12 classes de soins (20 min à >220 min/j) et le plafond résident (23 CHF/j).", managerImpact: "Conditionne la facturation quotidienne des EMS via PLAISIR/BESA/RAI-NH.", sources: ["opas"] },
      { id: "loi-lippi", year: "2006", canton: "CH", title: "LIPPI", subtitle: "Institutions pour personnes invalides / handicapées", summary: "Oblige chaque canton à garantir un nombre suffisant de places, des concepts d'accompagnement et un contrôle qualité.", managerImpact: "Socle juridique des foyers polyhandicap (ex-MAS), foyers DI et ateliers protégés.", sources: ["lippi"] },
      { id: "loi-co", year: "1911 / maj", canton: "CH", title: "CO (art. 319–362)", subtitle: "Code des obligations — Contrat de travail", summary: "Réglemente l'essai, les délais de congé, la protection contre le congé en temps inopportun (art. 336c), le certificat de travail (art. 330a) et les heures supplémentaires.", managerImpact: "Incontournable pour éviter les prud'hommes lors de licenciements, certificats ou absences maladie.", sources: ["co"] },
      { id: "loi-ltr", year: "1964 / maj", canton: "CH", title: "LTr & OLT 1–2", subtitle: "Loi fédérale sur le travail", summary: "Temps maximal hebdomadaire (45 h / 50 h), repos quotidien (11 h), pauses, travail de nuit/dimanche et **service de piquet**.", managerImpact: "L'OLT 2 contient des dispositions spéciales pour les hôpitaux, cliniques et EMS (planification 24/7).", sources: ["ltr"] },
      { id: "loi-nlpd", year: "2023", canton: "CH", title: "nLPD", subtitle: "Nouvelle loi fédérale sur la protection des données", summary: "Équivalent suisse du RGPD (sanctions pénales personnelles jusqu'à 250 000 CHF !). Registre des traitements et annonce rapide de violation grave.", managerImpact: "S'applique aux données RH, candidats et résidents. Les institutions publiques appliquent en plus LIPAD (GE) / LPrD (VD).", sources: ["nlpd"] },
      { id: "loi-cc-pa", year: "2013", canton: "CH", title: "Protection de l'adulte (CC)", subtitle: "Mesures limitant la liberté (MLML) & directives anticipées", summary: "Encadre strictement les contentions, fermetures de portes, PAFA et le rôle du représentant thérapeutique (art. 377–387 CC).", managerImpact: "Tout protocole MLML doit être documenté, proportionné, réévalué et traçable en cas d'inspection ou de plainte APEA/TPAE.", sources: ["ccPa"] },
      { id: "loi-ldal", year: "2017", canton: "CH", title: "LDAl · ODAlOUs · OHyg", subtitle: "Droit alimentaire et hygiène", summary: "Impose le devoir d'autocontrôle (art. 73 ODAlOUs), la méthode HACCP, les températures critiques et la déclaration des 14 allergènes (OIA).", managerImpact: "Responsabilité directe du DA et du chef de cuisine face au SCAV (GE) et à l'OFCO (VD).", sources: ["ldal", "odalous", "ohyg", "oia"] },
      { id: "loi-lsp-vd", year: "1985 / maj", canton: "Vaud", title: "LSP (Vaud)", subtitle: "Loi sur la santé publique vaudoise", summary: "Autorisations d'exploiter et de diriger, droits des patients, secret professionnel, surveillance DGS et sanctions.", managerImpact: "Toute modification de direction ou de capacité doit être notifiée à la DGS Vaud.", sources: ["vdLsp", "vdDgs"] },
      { id: "loi-lpms-vd", year: "2008 / maj", canton: "Vaud", title: "LPMES / LEMS (Vaud)", subtitle: "Politique médico-sociale et handicap vaudoise", summary: "Organise le soutien à l'hébergement, la planification cantonale EMS/CAT et le financement des institutions socio-éducatives.", managerImpact: "Base des contrats de prestations DGCS/DAH et du contrôle financier.", sources: ["vdDgcs"] },
      { id: "loi-ls-ge", year: "2006 / maj", canton: "Genève", title: "LS (Genève)", subtitle: "Loi sur la santé genevoise", summary: "Définit les droits des patients, les autorisations d'exploiter/exercer, la qualité des soins et la commission de surveillance des professions de la santé.", managerImpact: "Obligation de signalement et de coopération lors d'une inspection ou plainte patient.", sources: ["geDgs"] },
      { id: "loi-liph-ge", year: "2019", canton: "Genève", title: "LIPH (Genève)", subtitle: "Loi sur l'intégration des personnes handicapées", summary: "Modernise la politique handicap genevoise vers l'inclusion, le libre choix du lieu de vie et la participation des usagers.", managerImpact: "Pilote les nouveaux projets des fondations (habitats inclusifs, désinstitutionalisation partielle).", sources: ["geDcs"] }
    ],
    strategicPriorities: [
      { title: "Stratégie fédérale Santé2030", scope: "CH", points: ["Transformation numérique (CARA / DEP obligatoire élargi)", "Pénurie de personnel soignant (initiative soins infirmiers acceptée en 2021 — bourses & conditions)", "Maîtrise des coûts et qualité (ANQ / Commission fédérale pour la qualité)", "Vieillissement et maintien à domicile"] },
      { title: "Priorités Canton de Vaud (DSAS)", scope: "Vaud", points: ["Développement massif des appartements protégés/encadrés et UAT", "Renforcement de la coordination BRIO ↔ CMS ↔ Hôpitaux", "Planification handicap inclusive (logements indépendants, soutien aux proches aidants)", "Pénurie de relève : incitation à former des apprentis (CFC ASSC/ASE/GEI)"] },
      { title: "Priorités Canton de Genève (DSM / DCS)", scope: "Genève", points: ["Plan stratégique handicap 2017–2030 (inclusion & autodétermination)", "Consolidation des EMS et développement des IEPA / Foyers de jour", "Convergence HUG ↔ IMAD ↔ FEGEMS pour fluidifier les urgences", "Enjeu frontalier : fidélisation des soignants et qualité de vie au travail"] }
    ]
  };

  D.ESTABLISHMENTS = ESTABLISHMENTS;
  D.ACTORS = ACTORS;
  D.FINANCING = FINANCING;
  D.HEALTH_POLICY = HEALTH_POLICY;
})();
