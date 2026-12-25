/* ==========================================================================
   Mosaïque Suisse · VD & GE — Annuaire d'établissements réels (annuaire.js)
   60 établissements couvrant les 7 domaines sur les cantons de Vaud & Genève.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const DIRECTORY_DOMAINS = [
    "Sanitaire public & universitaire",
    "Cliniques privées & réadaptation",
    "EMS · Grand âge & PAA",
    "Handicap adulte & Polyhandicap (LIPPI)",
    "Handicap enfance & pédagogie spécialisée",
    "Psychiatrie & santé mentale",
    "Domicile, palliatif & réseaux"
  ];

  const DIRECTORY_ESTABLISHMENTS = [
    // ==================== 1. SANITAIRE PUBLIC & UNIVERSITAIRE (8) ====================
    {
      id: "dir-vd-chuv", name: "CHUV — Centre hospitalier universitaire vaudois", canton: "Vaud", city: "Lausanne",
      domain: "Sanitaire public & universitaire", status: "Établissement public cantonal",
      cct: "Statut État de Vaud / LPers", size: "~12 000 collab.", fit: "Très pertinent",
      summary: "Premier hôpital universitaire vaudois : soins aigus tertiaires, urgences, mère-enfant, recherche UNIL et pôles logistiques centraux.",
      targetRoles: ["Chef·fe de projet organisation", "Responsable qualité / risques", "Contrôleur·se de gestion", "Adjoint·e admin département"],
      website: "https://www.chuv.ch/",
      careerTip: "Consulter recrutement.chuv.ch et mettre en avant organisation, qualité et pilotage de données Power BI."
    },
    {
      id: "dir-ge-hug", name: "HUG — Hôpitaux universitaires de Genève", canton: "Genève", city: "Genève",
      domain: "Sanitaire public & universitaire", status: "Établissement public médical",
      cct: "Statut État de Genève", size: "~13 000 collab.", fit: "Très pertinent",
      summary: "Plus gros employeur genevois (8 sites hospitaliers : Cluse-Roseraie, Trois-Chêne, Belle-Idée, Loëx, Bellerive, Joli-Mont).",
      targetRoles: ["Chef·fe de projet hospitalier", "Responsable qualité / VigiGerme", "Manager support / hôtellerie", "Économiste de la santé"],
      website: "https://www.hug.ch/emploi",
      careerTip: "Valoriser les interfaces urgences → aval (EMS/IMAD) et les projets Lean / parcours patient."
    },
    {
      id: "dir-vd-ehc", name: "EHC — Ensemble hospitalier de la Côte", canton: "Vaud", city: "Morges / Aubonne",
      domain: "Sanitaire public & universitaire", status: "Fondation (FHV)",
      cct: "CCT Santé 21", size: "~2 000 collab.", fit: "Très pertinent",
      summary: "Réseau hospitalier régional vaudois associant soins aigus (Morges), réadaptation/CTR (Aubonne) et EMS intégrés.",
      targetRoles: ["Adjoint·e de direction site/CTR", "Responsable qualité & sécurité", "Resp. services hôteliers & restauration"],
      website: "https://www.ehc.ch/",
      careerTip: "Double atout sanitaire + EMS sur un seul réseau : idéal pour valoriser un parcours polyvalent Master MES."
    },
    {
      id: "dir-vd-ghol", name: "GHOL — Groupement hospitalier de l'Ouest lémanique", canton: "Vaud", city: "Nyon / Rolle",
      domain: "Sanitaire public & universitaire", status: "SA d'intérêt public (FHV)",
      cct: "CCT Santé 21", size: "~1 100 collab.", fit: "Très pertinent",
      summary: "Hôpital régional très proche de Genève et du Pays de Gex : soins aigus, urgences, maternité et CTR/EMS à Rolle.",
      targetRoles: ["Chef·fe de projet organisation", "Responsable qualité", "Responsable logistique / hôtellerie"],
      website: "https://www.ghol.ch/",
      careerTip: "Position géographique idéale pour un frontalier Pays de Gex ou Bassin annemassien."
    },
    {
      id: "dir-vd-ehnv", name: "eHnv — Établissements hospitaliers du Nord vaudois", canton: "Vaud", city: "Yverdon-les-Bains / Orbe / Saint-Loup",
      domain: "Sanitaire public & universitaire", status: "Association (FHV)",
      cct: "CCT Santé 21", size: "~2 300 collab.", fit: "Opportunité cadre",
      summary: "Acteur multi-sites (soins aigus, urgences, maternité, CTR et EMS) couvrant le Nord vaudois.",
      targetRoles: ["Responsable administratif site", "Responsable qualité", "Chef·fe de projet parcours"],
      website: "https://www.ehnv.ch/",
      careerTip: "Culture de proximité FHV plus agile que le CHUV pour un premier poste cadre."
    },
    {
      id: "dir-vd-hrc", name: "HRC — Hôpital Riviera-Chablais", canton: "Vaud", city: "Rennaz",
      domain: "Sanitaire public & universitaire", status: "Établissement intercantonal VD/VS (FHV)",
      cct: "CCT Santé 21", size: "~2 200 collab.", fit: "Opportunité cadre",
      summary: "Hôpital moderne de référence intercantonal Vaud-Valais offrant soins aigus, urgences et plateaux techniques récents.",
      targetRoles: ["Contrôleur·se de gestion", "Chef·fe de projet flux & qualité", "Responsable services support"],
      website: "https://www.hopitalrivierachablais.ch/",
      careerTip: "Mettre en avant votre aisance avec les tableaux de bord et la gestion multi-services."
    },
    {
      id: "dir-vd-hib", name: "HIB — Hôpital intercantonal de la Broye", canton: "Vaud", city: "Payerne / Estavayer",
      domain: "Sanitaire public & universitaire", status: "Établissement intercantonal VD/FR (FHV)",
      cct: "CCT Santé 21", size: "~900 collab.", fit: "Opportunité cadre",
      summary: "Hôpital de proximité VD/FR associant soins aigus, urgences et hébergement médico-social.",
      targetRoles: ["Adjoint·e admin / support", "Responsable qualité & risques", "Chef·fe de projet"],
      website: "https://www.hopital-broye.ch/",
      careerTip: "Structure à taille humaine où un profil polyvalent qualité + gestion est très apprécié."
    },
    {
      id: "dir-ge-loex", name: "HUG — Hôpital de Loëx & Hôpital des Trois-Chêne", canton: "Genève", city: "Bernex / Thônex",
      domain: "Sanitaire public & universitaire", status: "Sites gériatrie & réadaptation (HUG)",
      cct: "Statut État de Genève", size: "Grands sites HUG", fit: "Très pertinent",
      summary: "Pôles genevois phares de gériatrie aiguë, réadaptation et soins intermédiaires en lien direct avec les EMS.",
      targetRoles: ["Chef·fe de projet filière gériatrique", "Coordinateur·trice flux / sorties", "Responsable hôtellerie / qualité"],
      website: "https://www.hug.ch/hopital-des-trois-chene",
      careerTip: "Connaître le fonctionnement SwissDRG / ST Reha et les passerelles vers Info-EMS."
    },

    // ==================== 2. CLINIQUES PRIVÉES & RÉADAPTATION (10) ====================
    {
      id: "dir-ge-latour", name: "Hôpital de La Tour", canton: "Genève", city: "Meyrin",
      domain: "Cliniques privées & réadaptation", status: "Privé sur liste hospitalière GE",
      cct: "Convention interne / privé", size: "~1 000 collab.", fit: "Très pertinent",
      summary: "Seul hôpital privé de Suisse romande doté d'urgences 24/7 et soins intensifs. Forte culture excellence qualité et expérience patient.",
      targetRoles: ["Responsable qualité / accréditation", "Adjoint·e opérations / flux", "Contrôleur·se de gestion"],
      website: "https://www.la-tour.ch/",
      careerTip: "Rémunérations très compétitives et forte exigence sur la culture service/patient."
    },
    {
      id: "dir-ge-grangettes", name: "Clinique des Grangettes (Hirslanden)", canton: "Genève", city: "Chêne-Bougeries",
      domain: "Cliniques privées & réadaptation", status: "Privé (Groupe Hirslanden)",
      cct: "Convention groupe Hirslanden", size: "~900 collab.", fit: "Opportunité cadre",
      summary: "Clinique privée de référence à Genève (oncologie, cardiologie, maternité, chirurgie, hôtellerie haut de gamme).",
      targetRoles: ["Responsable hôtellerie / restauration", "Responsable qualité ISO", "Chef·fe de projet clinique"],
      website: "https://www.hirslanden.ch/fr/clinique-des-grangettes/home.html",
      careerTip: "Souligner votre sens de l'hôtellerie exigeante et votre maîtrise des normes ISO 9001."
    },
    {
      id: "dir-ge-colline", name: "Clinique La Colline (Hirslanden)", canton: "Genève", city: "Genève (Champel)",
      domain: "Cliniques privées & réadaptation", status: "Privé (Groupe Hirslanden)",
      cct: "Convention groupe Hirslanden", size: "~500 collab.", fit: "Opportunité cadre",
      summary: "Clinique chirurgicale et orthopédique de premier plan en plein centre de Genève, centre de médecine du sport.",
      targetRoles: ["Adjoint·e administratif·ve", "Responsable qualité & sécurité", "Resp. services support"],
      website: "https://www.hirslanden.ch/fr/clinique-la-colline/home.html",
      careerTip: "Opportunités transversales communes avec Les Grangettes au sein de Hirslanden Genève."
    },
    {
      id: "dir-ge-beaulieu", name: "Clinique Générale-Beaulieu (Swiss Medical Network)", canton: "Genève", city: "Genève (Champel)",
      domain: "Cliniques privées & réadaptation", status: "Privé (Swiss Medical Network)",
      cct: "Convention SMN", size: "~450 collab.", fit: "Opportunité cadre",
      summary: "Établissement pluridisciplinaire historique genevois (chirurgie, robotique, maternité, médecine nucléaire).",
      targetRoles: ["Responsable qualité", "Responsable hôtelier / intendance", "Contrôleur·se de gestion"],
      website: "https://www.swissmedical.net/fr/hopitaux/generale-beaulieu",
      careerTip: "Valoriser vos compétences en maîtrise des coûts et coordination des prestataires."
    },
    {
      id: "dir-ge-bellerive", name: "HUG — Hôpital de Bellerive & Joli-Mont", canton: "Genève", city: "Collonge-Bellerive / Genève",
      domain: "Cliniques privées & réadaptation", status: "Réadaptation publique (HUG)",
      cct: "Statut État de Genève", size: "Sites réadaptation HUG", fit: "Opportunité cadre",
      summary: "Prise en charge de réadaptation gériatrique, neurologique et soins palliatifs dans le réseau HUG.",
      targetRoles: ["Chef·fe de projet ST Reha", "Coordinateur·trice parcours", "Responsable qualité site"],
      website: "https://www.hug.ch/hopital-de-bellerive",
      careerTip: "Connaître le rôle du logopédiste et d'IDDSI en réadaptation post-AVC est un vrai plus."
    },
    {
      id: "dir-vd-genolier", name: "Clinique de Genolier (Swiss Medical Network)", canton: "Vaud", city: "Genolier (La Côte)",
      domain: "Cliniques privées & réadaptation", status: "Privé (Swiss Medical Network)",
      cct: "Convention SMN", size: "~600 collab.", fit: "Opportunité cadre",
      summary: "Vaisseau amiral de Swiss Medical Network entre Nyon et Genève (oncologie, radiothérapie, chirurgie, réadaptation).",
      targetRoles: ["Adjoint·e de direction exploitation", "Responsable qualité", "Responsable services support"],
      website: "https://www.swissmedical.net/fr/hopitaux/genolier",
      careerTip: "Très bien placé depuis le Pays de Gex / Divonne ; anglais C1 particulièrement apprécié ici !"
    },
    {
      id: "dir-vd-lasource", name: "Clinique de La Source", canton: "Vaud", city: "Lausanne",
      domain: "Cliniques privées & réadaptation", status: "Fondation privée à but non lucratif",
      cct: "Convention interne / référence VD", size: "~650 collab.", fit: "Très pertinent",
      summary: "Plus grande clinique privée à but non lucratif de Vaud, réputée pour son école de soins et son excellence hôtelière.",
      targetRoles: ["Chef·fe de projet organisation", "Responsable qualité / risques", "Resp. restauration & hôtellerie"],
      website: "https://www.lasource.ch/",
      careerTip: "Culture fondation sans actionnaires lucratifs très proche des valeurs associatives/MAS."
    },
    {
      id: "dir-vd-cecil", name: "Clinique Cecil & Bois-Cerf (Hirslanden Lausanne)", canton: "Vaud", city: "Lausanne",
      domain: "Cliniques privées & réadaptation", status: "Privé (Groupe Hirslanden)",
      cct: "Convention groupe Hirslanden", size: "~800 collab.", fit: "Opportunité cadre",
      summary: "Deux cliniques complémentaires lausannoises (cardiologie, chirurgie, orthopédie, réadaptation).",
      targetRoles: ["Responsable qualité", "Contrôleur·se de gestion", "Manager logistique / accueil"],
      website: "https://www.hirslanden.ch/fr/clinique-cecil/home.html",
      careerTip: "Mettre en avant votre expérience gestion d'équipes multidisciplinaires et indicateurs ANQ."
    },
    {
      id: "dir-vd-montchoisi", name: "Clinique de Montchoisi (Swiss Medical Network)", canton: "Vaud", city: "Lausanne",
      domain: "Cliniques privées & réadaptation", status: "Privé (Swiss Medical Network)",
      cct: "Convention SMN", size: "~250 collab.", fit: "Opportunité cadre",
      summary: "Clinique lausannoise réputée en ophtalmologie, orthopédie, radiologie et hospitalisation privée.",
      targetRoles: ["Adjoint·e opérationnel·le", "Responsable qualité ISO", "Responsable facturation LCA/LAMal"],
      website: "https://www.swissmedical.net/fr/hopitaux/montchoisi",
      careerTip: "Petite taille = polyvalence direction/support très proche de ce que vous faites déjà."
    },
    {
      id: "dir-vd-valmont", name: "Clinique Valmont (Swiss Medical Network)", canton: "Vaud", city: "Glion s/ Montreux",
      domain: "Cliniques privées & réadaptation", status: "Réadaptation privée (SMN)",
      cct: "Convention SMN", size: "~220 collab.", fit: "Opportunité cadre",
      summary: "Clinique spécialisée en réadaptation neurologique, orthopédique et gériatrique surplombant le lac Léman.",
      targetRoles: ["Responsable qualité & ST Reha", "Responsable hôtellerie / intendance", "Adjoint·e admin"],
      website: "https://www.swissmedical.net/fr/hopitaux/valmont",
      careerTip: "Parfait si vous maîtrisez dénutrition, IDDSI et parcours de sortie vers le domicile/EMS."
    },

    // ==================== 3. EMS · GRAND ÂGE & PAA (14) ====================
    {
      id: "dir-ge-vessy", name: "Maison de Vessy", canton: "Genève", city: "Veyrier",
      domain: "EMS · Grand âge & PAA", status: "Fondation publique/intérêt public (FEGEMS)",
      cct: "CCT EMS genevois", size: "~220 lits", fit: "Cœur de cible MAS",
      summary: "L'un des plus grands EMS genevois (gériatrie et PAA), véritable institution avec services support complets internes.",
      targetRoles: ["Directeur·trice adjoint·e", "Responsable administratif & support", "Responsable qualité FEGEMS-SQS"],
      website: "https://www.maisondevessy.ch/",
      careerTip: "Établissement majeur proche d'Annemasse / Étrembières ! À approcher absolument."
    },
    {
      id: "dir-ge-tilleuls", name: "EMS Les Tilleuls", canton: "Genève", city: "Genève",
      domain: "EMS · Grand âge & PAA", status: "Fondation (FEGEMS)",
      cct: "CCT EMS genevois", size: "~80–100 lits", fit: "Cœur de cible MAS",
      summary: "EMS genevois reconnu pour son accueil de long séjour, ses activités sociales et son exigence qualité.",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité", "Responsable intendance / RH"],
      website: "https://www.fegems.ch/",
      careerTip: "Veiller la bourse à l'emploi de la FEGEMS qui centralise les annonces cadres de ces EMS."
    },
    {
      id: "dir-ge-vesperale", name: "EMS La Vespérale", canton: "Genève", city: "Genève",
      domain: "EMS · Grand âge & PAA", status: "Fondation (FEGEMS)",
      cct: "CCT EMS genevois", size: "~90 lits", fit: "Cœur de cible MAS",
      summary: "EMS urbain accueillant des personnes âgées en gériatrie et psychogériatrie dans le réseau FEGEMS.",
      targetRoles: ["Adjoint·e de direction EMS", "Responsable admin & facturation LAMal", "Référent·e qualité"],
      website: "https://www.fegems.ch/",
      careerTip: "Démontrer en candidature votre connaissance PLAISIR / 3 étages / FEGEMS-SQS."
    },
    {
      id: "dir-ge-valfleuri", name: "EMS Val-Fleuri", canton: "Genève", city: "Genève",
      domain: "EMS · Grand âge & PAA", status: "Fondation (FEGEMS)",
      cct: "CCT EMS genevois", size: "~100 lits", fit: "Cœur de cible MAS",
      summary: "Institution médico-sociale genevoise proposant hébergement long séjour, accompagnement et vie sociale active.",
      targetRoles: ["Adjoint·e de direction", "Responsable RH / admin", "Responsable qualité"],
      website: "https://www.val-fleuri.ch/",
      careerTip: "Mettre en avant votre expérience gestion d'équipe 24/7 et médiation familles."
    },
    {
      id: "dir-ge-vendee", name: "EMS Résidence de la Vendée", canton: "Genève", city: "Lancy (Petit-Lancy)",
      domain: "EMS · Grand âge & PAA", status: "Fondation (FEGEMS)",
      cct: "CCT EMS genevois", size: "~95 lits", fit: "Cœur de cible MAS",
      summary: "EMS situé à Lancy avec accès rapide depuis la frontière sud (Saint-Julien / Plan-les-Ouates).",
      targetRoles: ["Directeur·trice adjoint·e", "Responsable administratif & financier", "Responsable qualité"],
      website: "https://www.lavendee.ch/",
      careerTip: "Idéalement desservi par le tram/CEVA côté Saint-Julien."
    },
    {
      id: "dir-ge-butini", name: "EMS Fondation Butini", canton: "Genève", city: "Genève",
      domain: "EMS · Grand âge & PAA", status: "Fondation (FEGEMS)",
      cct: "CCT EMS genevois", size: "~100 lits", fit: "Cœur de cible MAS",
      summary: "EMS historique genevois engagé dans la bientraitance, les soins coordonnés et l'hôtellerie de qualité.",
      targetRoles: ["Adjoint·e de direction", "Responsable support & hôtellerie", "Responsable qualité"],
      website: "https://www.butini.ch/",
      careerTip: "Parler concrètement d'approche non médicamenteuse, de cuisine Fourchette verte et de CIRS."
    },
    {
      id: "dir-ge-pervenches", name: "EMS Les Pervenches", canton: "Genève", city: "Carouge",
      domain: "EMS · Grand âge & PAA", status: "Fondation (FEGEMS)",
      cct: "CCT EMS genevois", size: "~80 lits", fit: "Cœur de cible MAS",
      summary: "EMS carougeois intégré au tissu urbain local, proche des commodités et transports genevois.",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité", "Responsable administratif"],
      website: "https://www.fegems.ch/",
      careerTip: "Approche directe auprès de la direction très appréciée dans les EMS de taille moyenne."
    },
    {
      id: "dir-vd-saphir", name: "Fondation Saphir", canton: "Vaud", city: "Yverdon-les-Bains / Nord VD",
      domain: "EMS · Grand âge & PAA", status: "Fondation multi-sites (AVDEMS)",
      cct: "CCT Santé 21", size: "~280 lits (4 sites)", fit: "Cœur de cible MAS",
      summary: "Acteur majeur vaudois regroupant plusieurs EMS (gériatrie, PAA, UAT) et services mutualisés solides.",
      targetRoles: ["Directeur·trice adjoint·e", "Responsable qualité / risques", "RAF / Contrôle de gestion", "Resp. services support"],
      website: "https://www.fondationsaphir.ch/",
      careerTip: "Les groupes multi-sites offrent de vraies fonctions supports structurées (qualité, finance, IT)."
    },
    {
      id: "dir-vd-clemence", name: "Fondation Clémence", canton: "Vaud", city: "Lausanne",
      domain: "EMS · Grand âge & PAA", status: "Fondation multi-sites (HévivA/AVDEMS)",
      cct: "CCT Santé 21", size: "~250 lits", fit: "Cœur de cible MAS",
      summary: "Grande fondation lausannoise multi-sites (EMS gériatrie, PAA, accueil temporaire) à la gouvernance moderne.",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité Qualivista", "Responsable hôtellerie / support"],
      website: "https://www.fondation-clemence.ch/",
      careerTip: "Valoriser votre maîtrise des démarches Qualivista et des projets de transformation."
    },
    {
      id: "dir-vd-boissonnet", name: "Fondation Boissonnet", canton: "Vaud", city: "Lausanne",
      domain: "EMS · Grand âge & PAA", status: "Fondation (HévivA)",
      cct: "CCT Santé 21", size: "~110 lits", fit: "Cœur de cible MAS",
      summary: "EMS lausannois dynamique combinant gériatrie, psychogériatrie et ouverture intergénérationnelle.",
      targetRoles: ["Adjoint·e de direction EMS", "Responsable admin & RH", "Responsable qualité"],
      website: "https://www.boissonnet.ch/",
      careerTip: "Vérifier son positionnement qualité Qualivista avant toute candidature."
    },
    {
      id: "dir-vd-rozavere", name: "EMS La Rozavère (Fondation)", canton: "Vaud", city: "Lausanne",
      domain: "EMS · Grand âge & PAA", status: "Fondation (AVDEMS)",
      cct: "CCT Santé 21", size: "~90 lits", fit: "Cœur de cible MAS",
      summary: "Établissement vaudois réputé pour sa démarche bientraitance, ses soins et sa vie sociale.",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité", "Responsable intendance / cuisine"],
      website: "https://www.rozavere.ch/",
      careerTip: "Excellente cible pour mettre en valeur votre culture qualité + relation aux familles."
    },
    {
      id: "dir-vd-silo", name: "Fondation Silo", canton: "Vaud", city: "Écublens",
      domain: "EMS · Grand âge & PAA", status: "Fondation (HévivA)",
      cct: "CCT Santé 21", size: "~180 lits + LAE", fit: "Cœur de cible MAS",
      summary: "Institution vaudoise importante associant EMS, psychiatrie de l'âge avancé, appartements protégés et formation.",
      targetRoles: ["Directeur·trice adjoint·e", "Responsable admin & support", "Responsable qualité & sécurité"],
      website: "https://www.silo.ch/",
      careerTip: "Modèle complet EMS + LAE très porteur dans les orientations cantonales vaudoises."
    },
    {
      id: "dir-vd-marronnier", name: "EMS Le Marronnier", canton: "Vaud", city: "Lutry",
      domain: "EMS · Grand âge & PAA", status: "Fondation (AVDEMS)",
      cct: "CCT Santé 21", size: "~110 lits", fit: "Cœur de cible MAS",
      summary: "EMS vaudois de référence à l'est de Lausanne (gériatrie, PAA, foyer de jour/UAT).",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité", "Responsable services support"],
      website: "https://www.lemarronnier.ch/",
      careerTip: "Mettre en avant la maîtrise des flux BRIO et de l'équilibre budgétaire EMS."
    },
    {
      id: "dir-vd-montcalme", name: "EMS Mont-Calme & Groupe Orpea/Clariane/Tertianum", canton: "Vaud", city: "Lausanne / Nyon / Région lémanique",
      domain: "EMS · Grand âge & PAA", status: "Opérateurs privés multi-sites (ex. Tertianum)",
      cct: "Convention interne / référence cantonale", size: "Réseau romand", fit: "Très pertinent",
      summary: "Tertianum exploite de nombreux EMS et résidences seniors en Suisse romande (VD & GE) avec fortes opportunités cadres.",
      targetRoles: ["Directeur·trice adjoint·e résidence", "Responsable qualité régional", "Responsable hôtelier & restauration"],
      website: "https://www.tertianum.ch/fr",
      careerTip: "Bon tremplin privé pour évoluer rapidement vers une direction d'établissement en Suisse."
    },

    // ==================== 4. HANDICAP ADULTE & POLYHANDICAP LIPPI (14) ====================
    {
      id: "dir-vd-echaud", name: "Fondation Echaud", canton: "Vaud", city: "Cugy",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (AVOP · LIPPI)",
      cct: "CCT secteur social parapublic VD", size: "80 résidents adultes", fit: "Cœur de cible MAS",
      summary: "Établissement socio-éducatif accueillant 80 adultes polyhandicapés ou avec paralysie cérébrale grave — exact jumeau de votre MAS !",
      targetRoles: ["Directeur·trice adjoint·e admin & support (80 %)", "Responsable qualité", "Responsable intendance / cuisine"],
      website: "https://www.echaud.ch/",
      careerTip: "CIBLE N°1 VAUD : votre dossier MAS + services support (finances, RH, cuisine, intendance) coche toutes les cases !"
    },
    {
      id: "dir-vd-ebenhezer", name: "Fondation Eben-Hézer", canton: "Vaud", city: "Lausanne (multi-sites VD)",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (AVOP · LIPPI)",
      cct: "CCT secteur social parapublic VD", size: "~600+ collab.", fit: "Cœur de cible MAS",
      summary: "Plus grande fondation socio-éducative et handicap vaudoise : foyers, ateliers, polyhandicap, vieillissement handicap.",
      targetRoles: ["Adjoint·e de direction site", "Responsable qualité / risques", "RAF / Contrôle de gestion", "Chef·fe de secteur"],
      website: "https://www.eben-hezer.ch/",
      careerTip: "Vivier de postes cadres très régulier : activez une veille mensuelle et contactez les RH sur LinkedIn."
    },
    {
      id: "dir-vd-vernand", name: "Fondation de Vernand", canton: "Vaud", city: "Cheseaux-sur-Lausanne",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (AVOP · LIPPI)",
      cct: "CCT secteur social parapublic VD", size: "~450+ collab.", fit: "Cœur de cible MAS",
      summary: "Acteur majeur du canton de Vaud pour adultes avec déficience intellectuelle, TSA et polyhandicap (hébergement & ateliers).",
      targetRoles: ["Directeur·trice adjoint·e support", "Responsable qualité & sécurité", "Chef·fe de secteur éducatif"],
      website: "https://www.vernand.ch/",
      careerTip: "Proche de Cugy/Lausanne ; souligner votre expertise TSA/polyhandicap et gestion plannings 24/7."
    },
    {
      id: "dir-vd-lavigny", name: "Institution de Lavigny", canton: "Vaud", city: "Lavigny (Morges)",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation reconnue d'intérêt public",
      cct: "CCT Santé 21 / CCT sociale", size: "~550 collab.", fit: "Cœur de cible MAS",
      summary: "Double casquette unique en Suisse romande : **hôpital de neuroréadaptation/épileptologie** + **institution socio-éducative handicap** !",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité / CIRS", "Responsable logistique / restauration"],
      website: "https://www.ilavigny.ch/",
      careerTip: "Idéal pour un profil sanitaire + médico-social. Très bien situé entre Morges, Nyon et Lausanne."
    },
    {
      id: "dir-vd-branche", name: "Fondation La Branche", canton: "Vaud", city: "Savigny (Mollie-Margot)",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (AVOP · LIPPI)",
      cct: "CCT secteur social parapublic VD", size: "~250 collab.", fit: "Cœur de cible MAS",
      summary: "Institution socio-éducative accueillant des adultes en situation de handicap mental/polyhandicap (foyers, ateliers bio/artisanaux).",
      targetRoles: ["Adjoint·e de direction admin/support", "Responsable qualité", "Responsable intendance / cuisine"],
      website: "https://www.labranche.ch/",
      careerTip: "Forte sensibilité alimentation durable/bio : valorisez Fourchette verte et gestion cuisine."
    },
    {
      id: "dir-vd-cherpillod", name: "Fondation Cherpillod", canton: "Vaud", city: "Ballaigues (Nord VD)",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (AVOP · LIPPI)",
      cct: "CCT secteur social parapublic VD", size: "~180 collab.", fit: "Cœur de cible MAS",
      summary: "Institution accueillant enfants et adultes en situation de handicap (déficience intellectuelle et polyhandicap).",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité / risques", "RAF / RH"],
      website: "https://www.fondationcherpillod.ch/",
      careerTip: "Intéressant si accès via Pontarlier/Vallorbe ou Nord vaudois."
    },
    {
      id: "dir-vd-polyval", name: "Fondation Polyval", canton: "Vaud", city: "Lausanne / Vaud",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation ateliers protégés (AVOP)",
      cct: "CCT secteur social parapublic VD", size: "~500 collab. / bénéficiaires", fit: "Très pertinent",
      summary: "Plus grand réseau vaudois d'ateliers socioprofessionnels adaptés (blanchisserie, restauration, conditionnement, espaces verts).",
      targetRoles: ["Adjoint·e de direction", "Responsable logistique / qualité ISO", "Contrôleur·se de gestion"],
      website: "https://www.polyval.ch/",
      careerTip: "Votre double profil gestion économique + mission sociale colle parfaitement à l'équilibre ateliers protégés."
    },
    {
      id: "dir-ge-clairbois", name: "Fondation Clair Bois", canton: "Genève", city: "Chambésy / Lancy / Pinchat / Thônex",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (INSOS GE · LIPPI)",
      cct: "CCT handicap / référence GE", size: "~600 collab.", fit: "Cœur de cible MAS",
      summary: "LA référence genevoise du polyhandicap grave (enfants & adultes, foyers, centres de jour, écoles). Exact équivalent de votre MAS !",
      targetRoles: ["Directeur·trice adjoint·e admin & support", "Responsable qualité / risques", "Chef·fe de secteur", "Responsable intendance/cuisine"],
      website: "https://www.clairbois.ch/",
      careerTip: "CIBLE N°1 GENÈVE : mettez en avant polyhandicap, IDDSI, coordination soins/éducatif et services support."
    },
    {
      id: "dir-ge-foyerhandicap", name: "Fondation Foyer-Handicap", canton: "Genève", city: "Carouge / Onex / Genève",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (INSOS GE · LIPPI)",
      cct: "CCT / statuts institution GE", size: "~450 collab.", fit: "Cœur de cible MAS",
      summary: "Grande institution genevoise pour adultes avec handicap physique/polyhandicap (foyers, ateliers adaptés, transport).",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité", "Responsable RH / admin", "Responsable services support"],
      website: "https://www.foyer-handicap.ch/",
      careerTip: "Très proche de la frontière sud (Carouge/Onex) ; candidatures spontanées accueillies."
    },
    {
      id: "dir-ge-aiguesvertes", name: "Fondation Aigues-Vertes", canton: "Genève", city: "Bernex",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (INSOS GE · LIPPI)",
      cct: "CCT / statuts institution GE", size: "~250+ collab.", fit: "Cœur de cible MAS",
      summary: "Village résidentiel et ateliers uniques à Genève accueillant des personnes vivant avec une déficience intellectuelle.",
      targetRoles: ["Directeur·trice adjoint·e", "Responsable administratif & financier", "Responsable qualité"],
      website: "https://www.aigues-vertes.ch/",
      careerTip: "Cadre exceptionnel, très engagé sur la qualité de vie, l'inclusion et la restauration locale."
    },
    {
      id: "dir-ge-ensemble", name: "Fondation Ensemble", canton: "Genève", city: "Genève (multi-sites)",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (INSOS GE · LIPPI)",
      cct: "CCT / statuts institution GE", size: "~300 collab.", fit: "Cœur de cible MAS",
      summary: "Gère des foyers résidentiels, des appartements accompagnés et des centres de jour pour adultes avec handicap intellectuel.",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité", "Chef·fe de secteur éducatif"],
      website: "https://www.fondation-ensemble.ch/",
      careerTip: "Valoriser le Plan stratégique handicap GE 2017–2030 et la LIPH (autodétermination)."
    },
    {
      id: "dir-ge-sgipa", name: "Fondation Sgipa", canton: "Genève", city: "Genève / Vernier",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation (INSOS GE / AGOEER)",
      cct: "Statut fondation GE", size: "~280 collab.", fit: "Très pertinent",
      summary: "Accompagnement socioprofessionnel, ateliers protégés et hébergement pour adultes présentant une déficience intellectuelle.",
      targetRoles: ["Adjoint·e de direction", "Responsable administratif / contrôle gestion", "Responsable qualité"],
      website: "https://www.sgipa.ch/",
      careerTip: "Mettre en avant la double logique mission sociale + performance atelier/production."
    },
    {
      id: "dir-ge-epi", name: "EPI — Établissements publics pour l'intégration", canton: "Genève", city: "Genève / Versoix / Meyrin",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Établissement public autonome GE",
      cct: "Statut État de Genève / EPI", size: "~900 collab.", fit: "Cœur de cible MAS",
      summary: "Plus grand acteur public genevois du handicap & de la réinsertion (foyers, polyhandicap, ateliers, blanchisserie, restauration).",
      targetRoles: ["Responsable d'unité / adjoint·e", "Chef·fe de projet qualité", "Contrôleur·se de gestion", "Resp. services logistiques"],
      website: "https://www.epi.ge.ch/",
      careerTip: "Acteur public majeur offrant stabilité, CPEG et belles passerelles internes."
    },
    {
      id: "dir-ge-poleautisme", name: "Fondation Pôle Autisme", canton: "Genève", city: "Genève",
      domain: "Handicap adulte & Polyhandicap (LIPPI)", status: "Fondation spécialisée TSA",
      cct: "Statut fondation GE", size: "~150 collab.", fit: "Très pertinent",
      summary: "Centre d'expertise clinique, éducative et de recherche autour des troubles du spectre autistique (enfants & adultes).",
      targetRoles: ["Adjoint·e admin & opérationnel", "Responsable qualité / projets", "Coordinateur·trice parcours"],
      website: "https://www.pole-autisme.ch/",
      careerTip: "Mettre en avant toute expérience TSA / TND / CAA acquise en MAS."
    },

    // ==================== 5. HANDICAP ENFANCE & PÉDAGOGIE SPÉCIALISÉE (6) ====================
    {
      id: "dir-vd-verdeil", name: "Fondation de Verdeil", canton: "Vaud", city: "Lausanne (multi-sites VD)",
      domain: "Handicap enfance & pédagogie spécialisée", status: "Fondation enseignement spécialisé (AVOP)",
      cct: "CCT secteur social parapublic VD", size: "~550 collab.", fit: "Très pertinent",
      summary: "Plus grande fondation vaudoise dédiée à l'enseignement spécialisé et à l'accompagnement éducatif d'enfants et jeunes.",
      targetRoles: ["Adjoint·e admin & services support", "Responsable qualité", "RAF / Contrôle de gestion"],
      website: "https://www.verdeil.ch/",
      careerTip: "Gros parc multi-sites nécessitant un vrai management des services support (bâtiments, IT, RH, cuisine)."
    },
    {
      id: "dir-vd-cphv", name: "CPHV — Centre pédagogique pour élèves handicapés de la vue", canton: "Vaud", city: "Lausanne",
      domain: "Handicap enfance & pédagogie spécialisée", status: "Fondation (DEF / AVOP)",
      cct: "CCT secteur social parapublic VD", size: "~200 collab.", fit: "Opportunité cadre",
      summary: "Institution romande spécialisée dans la déficience visuelle (scolarité, internat, service éducatif itinérant).",
      targetRoles: ["Responsable admin & support", "Responsable qualité & sécurité", "Chef·fe de service"],
      website: "https://www.cphv.ch/",
      careerTip: "Comprendre la gouvernance déf/pédagogique vs DGCS/LIPPI à la majorité (18 ans)."
    },
    {
      id: "dir-vd-cassagne", name: "Fondation La Cassagne / Bâtisseurs", canton: "Vaud", city: "Lausanne",
      domain: "Handicap enfance & pédagogie spécialisée", status: "Fondation éducative (AVOP)",
      cct: "CCT secteur social parapublic VD", size: "~180 collab.", fit: "Opportunité cadre",
      summary: "Accueil éducatif, internat, classes spécialisées et soutien familial pour enfants et adolescents en difficulté.",
      targetRoles: ["Adjoint·e admin & finances", "Responsable qualité", "Responsable intendance"],
      website: "https://www.avop.ch/",
      careerTip: "Suivre régulièrement les annonces AVOP pour les fondations enfance vaudoises."
    },
    {
      id: "dir-ge-omp", name: "OMP — Office médico-pédagogique", canton: "Genève", city: "Genève",
      domain: "Handicap enfance & pédagogie spécialisée", status: "Administration cantonale (DIP GE)",
      cct: "Statut État de Genève", size: "~1 000+ collab.", fit: "Opportunité cadre",
      summary: "Service public genevois réunissant pédagogie spécialisée, consultations psy/logopédie et unités de jour.",
      targetRoles: ["Chef·fe de projet organisation", "Adjoint·e administratif·ve", "Responsable qualité / processus"],
      website: "https://www.ge.ch/organisation/office-medico-pedagogique-omp",
      careerTip: "Postes publiés sur jobs.ge.ch — certains exigent le domicile suisse, vérifier l'annonce."
    },
    {
      id: "dir-ge-astural", name: "Fondation Astural", canton: "Genève", city: "Genève",
      domain: "Handicap enfance & pédagogie spécialisée", status: "Fondation (AGOEER)",
      cct: "CCT / statuts institution GE", size: "~250 collab.", fit: "Très pertinent",
      summary: "Accompagnement éducatif, scolaire et hébergement pour enfants et adolescents présentant des troubles du comportement ou vulnérabilités.",
      targetRoles: ["Adjoint·e de direction support", "Responsable qualité / risques", "RAF / RH"],
      website: "https://www.astural.org/",
      careerTip: "Mettre en avant la gestion de crise, le lien judiciaire/APEA et la sécurité psychologique."
    },
    {
      id: "dir-ge-clairbois-ecole", name: "Clair Bois — Écoles spécialisées (Pinchat / Lancy)", canton: "Genève", city: "Carouge / Lancy",
      domain: "Handicap enfance & pédagogie spécialisée", status: "Pôle enfance Fondation Clair Bois",
      cct: "Statut fondation GE", size: "Intégré à Clair Bois", fit: "Cœur de cible MAS",
      summary: "Scolarisation adaptée, thérapies intégrées (logo, ergo, physio) et internats pour enfants polyhandicapés.",
      targetRoles: ["Adjoint·e support site", "Responsable qualité / nutrition IDDSI", "Coordinateur·trice logistique"],
      website: "https://www.clairbois.ch/",
      careerTip: "Connaître la transition critique 18 ans (DIP → DCS/LIPPI)."
    },

    // ==================== 6. PSYCHIATRIE & SANTÉ MENTALE (5) ====================
    {
      id: "dir-vd-nant", name: "Fondation de Nant", canton: "Vaud", city: "Corsier-sur-Vevey (Est vaudois)",
      domain: "Psychiatrie & santé mentale", status: "Fondation d'intérêt public (FHV)",
      cct: "CCT Santé 21", size: "~900 collab.", fit: "Très pertinent",
      summary: "Secteur psychiatrique de l'Est vaudois : hôpital de Nant, psychiatrie de l'âge avancé, ambulatoire et équipes mobiles.",
      targetRoles: ["Chef·fe de projet qualité / ANQ", "Responsable administratif & support", "Contrôleur·se de gestion"],
      website: "https://www.nant.ch/",
      careerTip: "Belle taille critique avec fonctions support dédiées et fort ancrage TARPSY / PAFA."
    },
    {
      id: "dir-vd-cery", name: "DP-CHUV — Département de psychiatrie (Hôpital de Cery)", canton: "Vaud", city: "Prilly (Lausanne)",
      domain: "Psychiatrie & santé mentale", status: "Hôpital universitaire public (CHUV)",
      cct: "Statut État de Vaud / LPers", size: "~1 600 collab.", fit: "Opportunité cadre",
      summary: "Nouvel hôpital psychiatrique universitaire vaudois (adultes, âge avancé, pédopsychiatrie, équipes mobiles).",
      targetRoles: ["Chef·fe de projet parcours", "Adjoint·e admin département", "Responsable qualité / sécurité"],
      website: "https://www.chuv.ch/fr/psychiatrie",
      careerTip: "Maîtriser TARPSY, MLML/PAFA et les indicateurs qualité ANQ psychiatrie."
    },
    {
      id: "dir-vd-graap", name: "Fondation Graap & Fondation du Levant", canton: "Vaud", city: "Lausanne",
      domain: "Psychiatrie & santé mentale", status: "Fondations reconnues (AVOP/social)",
      cct: "CCT secteur social parapublic VD", size: "~250 collab.", fit: "Opportunité cadre",
      summary: "Acteurs clés de la santé mentale communautaire (Graap : entraide & pairs) et de l'addictologie/réhabilitation (Le Levant).",
      targetRoles: ["Adjoint·e admin & finances", "Responsable qualité", "Coordinateur·trice projets"],
      website: "https://www.graap.ch/",
      careerTip: "Mettre en avant la co-construction avec les usagers et la culture de rétablissement."
    },
    {
      id: "dir-ge-belleidee", name: "HUG — Domaine de Belle-Idée (Psychiatrie)", canton: "Genève", city: "Thônex",
      domain: "Psychiatrie & santé mentale", status: "Département psychiatrie HUG",
      cct: "Statut État de Genève", size: "Grand campus psy HUG", fit: "Très pertinent",
      summary: "Campus psychiatrique genevois de référence situé tout près de la frontière d'Annemasse / Ambilly.",
      targetRoles: ["Chef·fe de projet organisation", "Responsable qualité / sécurité", "Manager support site"],
      website: "https://www.hug.ch/departement-psychiatrie",
      careerTip: "Proximité frontalière directe d'Annemasse (quelques minutes !)."
    },
    {
      id: "dir-ge-trajets", name: "Fondation Trajets & Fondation Phénix", canton: "Genève", city: "Genève / Carouge",
      domain: "Psychiatrie & santé mentale", status: "Fondations d'utilité publique (INSOS/AGOEER)",
      cct: "Statut fondation GE", size: "~250 collab.", fit: "Très pertinent",
      summary: "Réhabilitation psychosociale, logements accompagnés, ateliers de réinsertion (Trajets) et psychiatrie/addictologie (Phénix).",
      targetRoles: ["Adjoint·e de direction", "Responsable qualité & risques", "Chef·fe de secteur"],
      website: "https://www.trajets.org/",
      careerTip: "Culture très horizontale et participative : soigner le savoir-être consensuel."
    },

    // ==================== 7. DOMICILE, PALLIATIF & RÉSEAUX (7) ====================
    {
      id: "dir-ge-imad", name: "IMAD — Institution genevoise de maintien à domicile", canton: "Genève", city: "Carouge (siège + CMAD)",
      domain: "Domicile, palliatif & réseaux", status: "Établissement public autonome GE",
      cct: "CCT IMAD", size: "~3 500 collab.", fit: "Très pertinent",
      summary: "Acteur central du maintien à domicile genevois : soins infirmiers, aide pratique, livraison repas à domicile, IEPA.",
      targetRoles: ["Responsable d'antenne / CMAD", "Chef·fe de projet transition hôpital-domicile", "Responsable qualité / contrôle gestion"],
      website: "https://www.imad-ge.ch/",
      careerTip: "Gros recruteur de cadres organisation, qualité et data ; impact direct d'EFAS."
    },
    {
      id: "dir-ge-tara", name: "La Maison de Tara", canton: "Genève", city: "Chêne-Bougeries",
      domain: "Domicile, palliatif & réseaux", status: "Fondation soins palliatifs",
      cct: "Convention interne GE", size: "~30 collab. + bénévoles", fit: "Opportunité cadre",
      summary: "Maison d'accueil résidentiel de soins palliatifs et d'accompagnement en fin de vie dans un cadre chaleureux.",
      targetRoles: ["Adjoint·e admin & coordination", "Responsable qualité / bénévoles"],
      website: "https://www.lamaisondetara.ch/",
      careerTip: "Sensibilité éthique, accompagnement des familles et rigueur organisationnelle appréciées."
    },
    {
      id: "dir-ge-hospice", name: "Hospice général (Pôle action sociale GE)", canton: "Genève", city: "Genève",
      domain: "Domicile, palliatif & réseaux", status: "Établissement public autonome GE",
      cct: "Statut État de Genève / interne", size: "~1 500 collab.", fit: "Opportunité cadre",
      summary: "Institution centrale de l'action sociale genevoise (centres d'hébergement, aide sociale, accompagnement personnes vulnérables).",
      targetRoles: ["Adjoint·e direction centre", "Chef·fe de projet social", "Responsable qualité / processus"],
      website: "https://www.hospicegeneral.ch/",
      careerTip: "Très bon débouché pour un profil gestion/pilotage d'établissements d'accueil."
    },
    {
      id: "dir-vd-avasad", name: "AVASAD — Assoc. vaudoise d'aide et soins à domicile", canton: "Vaud", city: "Lausanne",
      domain: "Domicile, palliatif & réseaux", status: "Association d'intérêt public",
      cct: "CCT Santé 21", size: "~4 500 collab. (réseau)", fit: "Très pertinent",
      summary: "Faîtière opérationnelle pilotant les 8 associations régionales gérant l'ensemble des CMS vaudois.",
      targetRoles: ["Chef·fe de projet parcours / qualité", "Contrôleur·se de gestion", "Coordinateur·trice régional·e"],
      website: "https://www.avasad.ch/",
      careerTip: "Clé de voûte du virage domiciliaire vaudois — à citer obligatoirement en entretien VD !"
    },
    {
      id: "dir-vd-apromad", name: "APROMAD & ASPMAD (CMS régionaux vaudois)", canton: "Vaud", city: "Morges / Nyon / Lausanne",
      domain: "Domicile, palliatif & réseaux", status: "Associations régionales (AVASAD)",
      cct: "CCT Santé 21", size: "Grands réseaux régionaux", fit: "Très pertinent",
      summary: "Associations régionales gérant les Centres médico-sociaux (CMS) de proximité (soins, ménage, repas, proches aidants).",
      targetRoles: ["Responsable de centre CMS", "Adjoint·e administratif & logistique", "Responsable qualité"],
      website: "https://www.apromad.ch/",
      careerTip: "Très bien situé sur l'arc lémanique (La Côte / Ouest lausannois)."
    },
    {
      id: "dir-vd-riveneuve", name: "Fondation Rive-Neuve (Soins palliatifs)", canton: "Vaud", city: "Blonay (Vevey / Riviera)",
      domain: "Domicile, palliatif & réseaux", status: "Fondation reconnue d'intérêt public",
      cct: "CCT Santé 21", size: "~180 collab.", fit: "Opportunité cadre",
      summary: "Établissement vaudois emblématique de soins palliatifs spécialisés et d'accompagnement en fin de vie.",
      targetRoles: ["Adjoint·e de direction admin/support", "Responsable qualité", "Responsable hôtelier / cuisine"],
      website: "https://www.rive-neuve.ch/",
      careerTip: "Valoriser l'éthique, l'hôtellerie réconfortante et la gestion fine des équipes."
    },
    {
      id: "dir-vd-rsrl", name: "RSRL & BRIO — Réseau Santé Région Lausanne", canton: "Vaud", city: "Lausanne",
      domain: "Domicile, palliatif & réseaux", status: "Réseau régional de coordination",
      cct: "CCT Santé 21 / référence VD", size: "Réseau d'orientation", fit: "Très pertinent",
      summary: "Coordonne les parcours complexes, la sortie d'hospitalisation et l'attribution des places d'EMS (bureau BRIO).",
      targetRoles: ["Coordinateur·trice flux / BRIO", "Chef·fe de projet parcours", "Analyste données santé"],
      website: "https://www.rsrl.ch/",
      careerTip: "Comprendre RSRL/BRIO prouve instantanément que vous maîtrisez le terrain vaudois !"
    }
  ];

  D.DIRECTORY_DOMAINS = DIRECTORY_DOMAINS;
  D.DIRECTORY_ESTABLISHMENTS = DIRECTORY_ESTABLISHMENTS;
})();
