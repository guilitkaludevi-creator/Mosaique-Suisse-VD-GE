/* ==========================================================================
   Mosaïque Suisse · VD & GE — Restauration en établissement (restauration.js)
   Modèles, LDAl/ODAlOUs/OHyg, SCAV GE & OFCO VD, HACCP, Températures, IDDSI 0-7,
   Dénutrition, Protocole TIAC, Labels & Ratios de pilotage.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const RESTAURATION_DATA = {
    models: [
      {
        id: "interne-chaud", name: "Cuisine sur place (internalisée · liaison chaude)",
        badge: "Fréquent en EMS & Foyers", costRange: "10 – 14 CHF denrées/j + ETP internes",
        pros: ["Maîtrise directe de la qualité, fraîcheur et personnalisation (textures IDDSI, envies fin de vie)", "Lien social fort : le chef participe à la Commission menus et fête les anniversaires", "Réactivité immédiate en cas de régime aigu ou d'événement institutionnel"],
        cons: ["Investissements lourds en équipements (fours mixtes, hottes, cellules de refroidissement)", "Gestion RH complète (absences, piquet week-end, rotation équipe cuisine)", "Responsabilité directe intégrale face au SCAV / OFCO"],
        daClauses: "Vérifier l'état du parc froid/chaud (budget investissement), le planning annuel (vacances/remplacements), la conformité du manuel d'autocontrôle et le ratio de coût denrées par repas."
      },
      {
        id: "liaison-froide", name: "Cuisine centrale & satellites (liaison froide +3 °C)",
        badge: "Multi-sites / Hôpitaux", costRange: "8,5 – 12 CHF denrées/j + logistique",
        pros: ["Mutualisation des coûts de production et des équipes sur plusieurs sites", "Sécurité bactériologique élevée grâce au refroidissement rapide (+65 °C → +10 °C en ≤ 2 h)", "Standardisation facile des recettes diététiques et allergènes"],
        cons: ["Perte potentielle de souplesse sensorielle et risque d'assèchement si remise en température mal maîtrisée", "Dépendance logistique stricte (camions frigorifiques, traçabilité température de transport)", "Besoin d'offices de régénération équipés et formés sur chaque unité"],
        daClauses: "Contrôler les relevés de température à la livraison et après remise en température (≥ +70 °C à cœur), les DLC internes et la réactivité en cas d'annulation/ajout de dernière minute."
      },
      {
        id: "concedee", name: "Restauration concédée / sous-traitance (SRC)",
        badge: "SV Group · Eldora · Novae · Compass", costRange: "Contrat au forfait repas ou livre ouvert",
        pros: ["Décharge opérationnelle et RH (remplacements maladie/vacances gérés par le prestataire)", "Accès à des outils digitaux HACCP, centrales d'achats puissantes et diététiciennes groupe", "Prévisibilité budgétaire si contrat négocié proprement"],
        cons: ["Moindre attachement émotionnel possible si turn-over élevé des gérants", "Coût parfois supérieur en frais de structure/marge prestataire", "Risque de dilution de responsabilité (l'institution reste légalement responsable devant le SCAV/OFCO !)"],
        daClauses: "Audit contractuel indispensable : SLA qualité/température, pénalités, réversibilité, transparence sur les marges/ristournes fournisseurs, clause d'approvisionnement local (GRTA/Vaud+), et présence obligatoire du gérant à la Commission menus."
      },
      {
        id: "mixte-achats", name: "Modèle hybride (interne + centrale d'achats faîtière)",
        badge: "Optimal 60–120 lits", costRange: "9 – 12,5 CHF denrées/j",
        pros: ["Combine la chaleur d'une cuisine interne avec la puissance de négociation (ex. achats groupés FEGEMS/AVDEMS/FHV/Cadec)", "Conserve le savoir-faire maison sur les plats signatures et textures modifiées", "Flexibilité sur les produits frais locaux (maraîchers vaudois/genevois)"],
        cons: ["Demande une discipline de commande (pas d'achats hors catalogue incontrôlés)", "Nécessite un chef de cuisine gestionnaire (et pas seulement artisan)"],
        daClauses: "Suivre mensuellement le taux de respect des marchés négociés, la rotation FIFO/FEFO des stocks, le taux de gaspillage (assiettes retour) et la qualité des livraisons."
      }
    ],
    legalFramework: [
      { code: "LDAl", name: "Loi fédérale sur les denrées alimentaires", role: "Base légale protégeant la santé des consommateurs et interdisant la tromperie (origine, qualité)." },
      { code: "ODAlOUs (art. 73)", name: "Ordonnance sur les denrées alimentaires et objets usuels", role: "Impose le **devoir d'autocontrôle** à toute entreprise/institution servant des repas. La charge de la preuve incombe à l'établissement !" },
      { code: "OHyg", name: "Ordonnance sur l'hygiène", role: "Fixe les exigences de locaux, marche en avant, hygiène du personnel, nettoyage et **températures de conservation/service**." },
      { code: "OIA", name: "Ordonnance concernant l'information sur les denrées", role: "Oblige à pouvoir informer sur les **14 allergènes majeurs** et l'origine des viandes/poissons (même en EMS/cafétéria : à l'écrit ou par personnel instruit)." },
      { code: "SCAV (GE)", name: "Service de la consommation et des affaires vétérinaires", role: "Autorité d'inspection inopinée à Genève. Contrôle physique, prélèvements microbiologiques, évaluation de la gestion HACCP, pouvoir de fermeture immédiate." },
      { code: "OFCO (VD)", name: "Office de la consommation (Vaud)", role: "Autorité d'inspection denrées alimentaires et eau potable sur le canton de Vaud. Même rigueur sur le manuel d'autocontrôle et les preuves écrites." }
    ],
    inspectionChecklist: [
      "Concept d'autocontrôle HACCP signé, daté et réellement appliqué (pas un classeur poussiéreux !)",
      "Relevés quotidiens des températures (frigos, congélateurs, plats chauds, refroidissements rapides, livraisons)",
      "Traçabilité amont/aval des matières premières & étiquetage secondaire (date d'ouverture + nouvelle DLC)",
      "Conservation des **plats témoins** (100–150 g par composant, 5 à 7 jours à ≤ +3 °C ou congelés selon plan interne) — vital en cas de suspicion TIAC",
      "Plan de nettoyage et désinfection (PND) signé avec fiches de sécurité produits chimiques stockées séparément",
      "Registre de formation continue hygiène du personnel (y compris auxiliaires/intérimaires et personnel d'office)",
      "Séparation propre / sale (**marche en avant** physique ou temporelle), état des joints de frigo, siphons, grilles d'aération",
      "Contrat et rapports de lutte contre les nuisibles (dératisation / désinsectisation) et entretien hottes/bacs à graisse",
      "Déclaration écrite ou registre accessible des **14 allergènes** et provenance des viandes/poissons"
    ],
    haccpPrinciples: [
      { num: 1, title: "Analyser les dangers", desc: "Identifier les dangers biologiques (Listeria, Salmonella, Campylobacter), chimiques (résidus produits nettoyage) et physiques (verre, os, fragments plastique)." },
      { num: 2, title: "Déterminer les CCP", desc: "Points critiques pour la maîtrise : réception frais, cuisson à cœur, maintien chaud (+65 °C), refroidissement rapide, remise en température (+70 °C)." },
      { num: 3, title: "Fixer les limites critiques", desc: "Seuils mesurables et non négociables (ex. viande hachée ≤ +2 °C, maintien au chaud ≥ +65 °C, refroidissement ≤ 2 h)." },
      { num: 4, title: "Système de surveillance", desc: "Mesures régulières et tracées (sondes calibrées, fiches papier ou application type Epack Hygiène)." },
      { num: 5, title: "Actions correctives", desc: "Quoi faire IMMÉDIATEMENT si dérive (ex. plat froid à +9 °C → destruction ou cuisson immédiate si possible, consigner l'écart et la cause)." },
      { num: 6, title: "Procédures de vérification", desc: "Audits internes mensuels par le DA/qualité, étalonnage thermomètres, prélèvements microbiologiques annuels (surfaces + plats)." },
      { num: 7, title: "Documentation & archivage", desc: "Conserver tous les relevés et preuves (généralement 1 à 2 ans) prêts à présenter lors d'une inspection inopinée SCAV/OFCO." }
    ],
    temperatures: [
      { id: "t-rec-frais", zone: "cold", value: "≤ +5 °C", label: "Produits frais courants & réception", detail: "Laitages, pâtisseries, fruits/légumes préparés, plats cuisinés froids (tolérance transport brève selon guide GHP)." },
      { id: "t-viande", zone: "cold", value: "≤ +2 °C", label: "Viande hachée, abats, poisson frais", detail: "Denrées les plus sensibles : contrôle prioritaire à la réception et stockage dans la zone la plus froide." },
      { id: "t-volaille", zone: "cold", value: "≤ +4 °C", label: "Viande fraîche & volaille", detail: "Stockage séparé des produits prêts à consommer pour éviter les contaminations croisées (Campylobacter)." },
      { id: "t-surgele", zone: "frozen", value: "≤ −18 °C", label: "Congélation & surgelés", detail: "Chaîne du froid continue. Décongélation obligatoire en enceinte réfrigérée (≤ +5 °C), jamais à température ambiante !" },
      { id: "t-cuisson", zone: "hot", value: "≥ +70 °C", label: "Cuisson à cœur (viandes & préparations)", detail: "Maintenir ≥ +70 °C à cœur (ou +72 °C / 2 min selon préparation à risque). Idéal +75 °C pour volaille et haché." },
      { id: "t-chaud", zone: "hot", value: "≥ +65 °C", label: "Maintien au chaud & distribution", detail: "Règle d'or OHyg : ne jamais descendre sous +65 °C (zone dangereuse bactérienne : +10 °C à +65 °C)." },
      { id: "t-refroid", zone: "critical", value: "+65 → +10 °C ≤ 2 h", label: "Refroidissement rapide", detail: "Indispensable en liaison froide / préparation anticipée. Cellule obligatoire ; mise en chambre froide ensuite ≤ +3 °C." },
      { id: "t-remise", zone: "critical", value: "≥ +70 °C < 1 h", label: "Remise en température", detail: "Une seule remise en température autorisée. Les restes exposés au buffet/office ne sont jamais réservés le lendemain." },
      { id: "t-lave", zone: "hot", value: "80–85 °C", label: "Rinçage lave-vaisselle professionnel", detail: "Garantit la désinfection thermique de la vaisselle. Contrôle visuel quotidien des bras de lavage et température de cuve (55–65 °C)." }
    ],
    iddsiLevels: [
      { level: 0, type: "Boisson", color: "#f8fafc", name: "Liquide clair (Thin)", test: "S'écoule totalement par la seringue IDDSI de 10 ml en 10 s (0 ml restant).", indication: "Hydratation standard (eau, thé, bouillon filtré).", trap: "Ne jamais servir à un résident prescrit en boisson épaissie (risque élevé de fausse route silencieuse !)." },
      { level: 1, type: "Boisson", color: "#cbd5e1", name: "Légèrement épais (Slightly thick)", test: "1 à 4 ml restants dans la seringue après 10 s. Plus épais que l'eau, buvable à la paille.", indication: "Troubles légers de la déglutition, parfois nourrissons ou dysphagie débutante.", trap: "Vérifier l'épaississant utilisé : un liquide chauffé ou reposé peut changer de viscosité." },
      { level: 2, type: "Boisson", color: "#fbcfe8", name: "Peu épais (Mildly thick)", test: "4 à 8 ml restants dans la seringue après 10 s. Coule lentement.", indication: "Dysphagie légère à modérée sur évaluation logopédique.", trap: "Anciennement appelé « texture nectar ». Attention aux mélanges approximatifs « à la cuillère » faits en étage !" },
      { level: 3, type: "Boisson / Aliment", color: "#fde68a", name: "Modérément épais / Liquéfié", test: "8 à 10 ml restants. Ne se tient pas sur une fourchette (coule entre les dents).", indication: "Compotes lisses, veloutés très fluides, boissons type « miel ».", trap: "Ne pas confondre avec le niveau 4 : un liquide trop liquide provoque toux et pneumopathie d'inhalation." },
      { level: 4, type: "Boisson / Aliment", color: "#86efac", name: "Très épais / Purée lisse (Pureed)", test: "Ne coule pas entre les dents de la fourchette. Tombe d'une cuillère inclinée d'un seul bloc sans coller.", indication: "Texture **mixée lisse** standard en EMS et polyhandicap (sans morceaux, sans grains, sans peau).", trap: "Éviter l'eau de relargage (séparation liquide/solide dans l'assiette) — liants adaptés obligatoires ! Soigner le dressage (moulage/couleurs)." },
      { level: 5, type: "Aliment", color: "#fdba74", name: "Haché & humide (Minced & moist)", test: "Particules molles ≤ 4 mm (adultes). S'écrase facilement à la fourchette, cohésif.", indication: "Personnes avec mastication réduite ou fatigabilité importante (sans besoin de purée totale).", trap: "Les aliments friables, secs ou à double texture (ex. soupe avec morceaux) sont formellement proscrits." },
      { level: 6, type: "Aliment", color: "#93c5fd", name: "Mou & bouchées (Soft & bite-sized)", test: "Bouchées ≤ 15 mm (taille pouce). S'écrase complètement à la pression du pouce sur la fourchette (l'ongle blanchit).", indication: "Besoins de mastication simplifiée, risque d'étouffement sur morceaux durs ou fibreux.", trap: "Interdire pain sec, croûtes, peaux de tomates, viandes filandreuses ou riz non lié." },
      { level: 7, type: "Aliment", color: "#c4b5fd", name: "Normal / Facile à mastiquer (EC7)", test: "Texture habituelle variée. Sous-catégorie 7EC : tendre et facile à couper sur le bord de la fourchette.", indication: "Résidents sans trouble de déglutition ni risque d'étouffement majeur.", trap: "Toujours vérifier l'évolution clinique : un résident niveau 7 peut basculer en 6 ou 5 après une infection ou un AVC." }
    ],
    nutritionSpecials: [
      { title: "Dénutrition & dépistage", detail: "Grand fléau en EMS (>30 % des résidents) et polyhandicap. Outils suisses : **MNA** (Mini Nutritional Assessment), **NRS-2002**, pesée mensuelle obligatoire et calcul perte de poids (alerte dès ≥ 5 % en 1 mois ou ≥ 10 % en 6 mois)." },
      { title: "Enrichissement naturel & CNO", detail: "Avant les compléments nutritionnels oraux (CNO, coûteux et parfois mal acceptés), privilégier l'enrichissement naturel (poudre de lait, crème entière, fromage râpé, beurre clarifié, purée d'amande) et le fractionnement (collations riches)." },
      { title: "Manger-Mains (Finger Food)", detail: "Indispensable en unités **EMS PAA** (Alzheimer/démences) : portions savoureuses saisissables avec les doigts sans couverts (bouchées, flans, croquettes tendres). Préserve dignité, autonomie et apport calorique !" },
      { title: "Binôme Clinique ↔ Cuisine", detail: "Règle absolue : la prescription de texture **IDDSI** est posée après bilan du **logopédiste** (orthophoniste en FR) et du médecin, adaptée nutritionnellement par la **diététicienne ASDD**, et exécutée au quotidien par le chef de cuisine + vérifiée au service par les ASSC/soins." },
      { title: "Hydratation & prévention canicule", detail: "Objectif 1,5 L/jour selon prescription (gélifiés/eaux aromatisées/boissons épaissies). Protocoles canicule cantonaux activés automatiquement par les DGS VD et GE." },
      { title: "Protocole de crise TIAC", detail: "Toxi-Infection Alimentaire Collective (≥ 2 cas groupés digestifs) : 1) Alerte immédiate Direction + Médecin répondant + HPCI/VigiGerme. 2) **Isolement & blocage des plats témoins** et denrées suspectes. 3) Déclaration obligatoire **Médecin cantonal** & **SCAV (GE) / OFCO (VD)**. 4) Mesures d'isolement gastro, désinfection virucide, suivi clinique et communication transparente familles/Conseil." }
    ],
    labelsAndManagement: [
      { title: "Fourchette verte Senior / Adulte", detail: "Label suisse de référence en alimentation équilibrée, savoureuse et durable. Très valorisé par les familles et les cantons romands." },
      { title: "GRTA (Genève) & Vaud+ (Vaud)", detail: "Labels de proximité cantonaux (Genève Région – Terre Avenir / Vaud+). De plus en plus inscrits comme objectifs RSE dans les contrats de prestations." },
      { title: "Beelong & anti-gaspillage", detail: "Beelong mesure l'éco-score des menus en Suisse romande. Pesée des déchets alimentaires 2×/an (objectif : réduire la perte assiette et surproduction)." },
      { title: "Commission menus", detail: "Instance semi-formelle réunissant chef de cuisine, DA/intendant, diététicienne ASDD, animateur, soignant et résidents. Un levier majeur de satisfaction !" },
      { title: "Ratios & KPIs du DA", detail: "Coût denrées : **8 à 14 CHF/jour/résident** (3 repas + collations, selon niveau local/bio). ETP cuisine : repère indicatif ~1 ETP pour 12 à 18 résidents selon internalisation/textures/self collaborateurs. Inventaire FIFO/FEFO mensuel." },
      { title: "Cafétéria institutionnelle", detail: "Point de rencontre informel stratégique entre familles, résidents et équipes. Fixation tarifaire des repas personnel (avantage en nature AVS à cadrer selon normes fiscales/CCT)." }
    ]
  };

  D.RESTAURATION_DATA = RESTAURATION_DATA;
})();
