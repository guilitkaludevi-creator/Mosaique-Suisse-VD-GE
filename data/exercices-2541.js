/* ==========================================================================
   Mosaïque Suisse · VD & GE — 16 Exercices pratiques corrigés (Poste 2541)
   Comptabilité MCH2 (4), Contrôle budgétaire (4), Audit financier/SCI/SI (4),
   Audit RH & Masse salariale (4). Chiffres exacts vérifiés en CHF.
   ========================================================================== */
(function () {
  "use strict";
  const D = (window.SUISSE_DATA = window.SUISSE_DATA || {});

  const EXERCICES_2541 = [
    // ==================== 1. COMPTABILITÉ & FINANCES MCH2 (3) ====================
    {
      id: "exo-01", num: 1, category: "Comptabilité & Finances MCH2", difficulty: "Intermédiaire", duration: "15 min", service: "DGOCEJ (Consolidé)",
      title: "Compte de résultats MCH2 à 3 échelons & Degré d'autofinancement",
      scenario: "Vous préparez la synthèse annuelle des comptes MCH2 de votre périmètre pour la commission financière et la DGOCEJ. Reconstituez les échelons clés et évaluez la capacité d'autofinancement des investissements.",
      tableHeaders: ["Rubrique MCH2", "Groupe", "Montant (CHF)"],
      tableRows: [
        ["Taxes & émoluments (autorisations SASLP/SASAJ)", "42 (Rev. opér.)", "420'000"],
        ["Transferts fédéraux / communaux reçus", "46 (Rev. opér.)", "1'380'000"],
        ["Dotation cantonale d'exploitation", "46 (Rev. opér.)", "5'400'000"],
        ["Charges de personnel (LTrait + CPEG/AVS)", "30 (Ch. opér.)", "4'100'000"],
        ["Biens, services & charges d'exploitation", "31 (Ch. opér.)", "620'000"],
        ["Amortissements du patrimoine administratif", "33 (Ch. opér.)", "380'000"],
        ["Subventions & transferts versés", "36 (Ch. opér.)", "1'850'000"],
        ["Dotation nette aux provisions opérationnelles", "3x (Non décaissé)", "100'000"],
        ["Revenus financiers / Charges financières", "44 / 34", "20'000 / 90'000"],
        ["Dépenses d'investissement / Recettes d'inv.", "Classe 5 / Classe 6", "750'000 / 50'000"]
      ],
      questions: [
        "Calculez le **1er échelon (Résultat opérationnel)** et le **Résultat global** (résultat extraordinaire = 0).",
        "Calculez l'**Autofinancement** (équivalent CAF publique) puis les **Investissements nets**.",
        "Calculez le **Degré d'autofinancement (%)** et interprétez-le pour la DGOCEJ."
      ],
      checks: [
        { id: "resOp", label: "Résultat opérationnel", unit: "CHF", expected: 150000, tol: 10 },
        { id: "degAuto", label: "Degré d'autofinancement", unit: "%", expected: 80, tol: 0.2 }
      ],
      solutionSteps: [
        "Revenus opérationnels = 420'000 + 1'380'000 + 5'400'000 = **7'200'000 CHF**.",
        "Charges opérationnelles = 4'100'000 + 620'000 + 380'000 + 1'850'000 + 100'000 = **7'050'000 CHF**.",
        "**Résultat opérationnel (1er échelon)** = 7'200'000 − 7'050'000 = **+150'000 CHF**.",
        "Résultat financier (2e échelon) = 20'000 − 90'000 = **−70'000 CHF** → **Résultat global** = 150'000 − 70'000 = **+80'000 CHF**.",
        "**Autofinancement** = Résultat global (80'000) + Amortissements (380'000) + Dotation provisions (100'000) = **560'000 CHF**.",
        "**Investissements nets** = 750'000 − 50'000 = **700'000 CHF**.",
        "**Degré d'autofinancement** = 560'000 ÷ 700'000 × 100 = **80,0 %**."
      ],
      managerNote: "Un degré d'autofinancement de 80 % est jugé correct à moyen terme (cible idéale ≥ 80–100 %), mais signifie que 140'000 CHF d'investissements nets doivent être couverts par endettement ou prélèvement sur réserves.",
      pitfall: "Ne jamais oublier de réintégrer les amortissements et provisions (charges non décaissées) pour calculer l'autofinancement !"
    },
    {
      id: "exo-02", num: 2, category: "Comptabilité & Finances MCH2", difficulty: "Fondamental", duration: "10 min", service: "OCSIN / DOSI · Projet IT",
      title: "Investissement (Classe 5) vs Fonctionnement (Classe 3) & Amortissement",
      scenario: "La DOSI et l'OCSIN déploient un nouveau portail de gestion des autorisations SASAJ/SASLP mis en service le 1er janvier N (durée d'utilité MCH2 : 5 ans, amortissement linéaire). Vous devez ventiler correctement les factures dans le budget MCH2.",
      tableHeaders: ["Ligne de dépense", "Montant (CHF)", "Indice comptable"],
      tableRows: [
        ["Développement applicatif sur mesure", "180'000", "Création d'actif durable (> seuil)"],
        ["Intégration & paramétrage OCSIN", "60'000", "Nécessaire à la mise en service"],
        ["Licences SaaS annuelles (abonnement)", "42'000", "Droit d'usage annuel"],
        ["Formation initiale des utilisateurs", "18'000", "Compétence RH non activable"],
        ["Maintenance & support annuel", "24'000", "Exploitation courante"]
      ],
      questions: [
        "Quel montant total est **activable en compte des investissements (Classe 5)** ?",
        "Quel est le montant de la **dotation annuelle d'amortissement linéaire (Groupe 33)** ?",
        "Quel sera l'impact total sur le **Compte de résultats de l'année N** (fonctionnement + amortissement) ?"
      ],
      checks: [
        { id: "activable", label: "Total activable (Classe 5)", unit: "CHF", expected: 240000, tol: 10 },
        { id: "amortAn", label: "Amortissement annuel", unit: "CHF", expected: 48000, tol: 10 }
      ],
      solutionSteps: [
        "**Investissements activables (Classe 5)** = Développement (180'000) + Intégration OCSIN (60'000) = **240'000 CHF**.",
        "**Charges de fonctionnement (Classe 3)** = Licences SaaS (42'000) + Formation (18'000) + Maintenance (24'000) = **84'000 CHF**.",
        "**Amortissement linéaire (5 ans)** = 240'000 ÷ 5 = **48'000 CHF / an**.",
        "**Impact total compte de résultats N** = 84'000 (fonctionnement) + 48'000 (amortissement) = **132'000 CHF**."
      ],
      managerNote: "Erreur fréquente en service métier : vouloir passer des licences SaaS ou de la formation en investissement pour « soulager » le budget de fonctionnement. Le service des finances DIP et le SAI recaleront systématiquement cette écriture !",
      pitfall: "Un abonnement SaaS sans propriété du logiciel ni formation du personnel ne s'active jamais au bilan en MCH2."
    },
    {
      id: "exo-03", num: 3, category: "Comptabilité & Finances MCH2", difficulty: "Avancé", duration: "15 min", service: "SASLP / Finance",
      title: "Clôture annuelle : Régularisations transitoires (Cut-off) & Provisions",
      scenario: "Lors du bouclement annuel de l'exercice N, les charges comptabilisées provisoirement s'élèvent à 1'200'000 CHF. Votre revue de clôture identifie 4 événements à rattacher au bon exercice selon le principe de séparation des exercices (cut-off).",
      tableHeaders: ["Événement identifié", "Montant (CHF)", "Statut actuel"],
      tableRows: [
        ["Facture abonnement logiciel (janv.–juin N+1)", "18'000", "Déjà enregistrée en charge N"],
        ["Facture placement d'urgence décembre N", "64'000", "Reçue en janv. N+1 (non saisie)"],
        ["Heures sup validées en décembre N", "12'000", "Payées sur paie de janv. N+1"],
        ["Litige contractuel probable (avis juridique)", "35'000", "Aucune provision passée"]
      ],
      questions: [
        "Indiquez pour chaque ligne le type d'écriture : *Actif transitoire*, *Passif transitoire* ou *Provision*.",
        "Calculez l'**impact net supplémentaire sur les charges de l'exercice N**.",
        "Quel est le montant final des **charges de l'exercice N corrigées** ?"
      ],
      checks: [
        { id: "impactCut", label: "Impact net sur charges N", unit: "CHF", expected: 93000, tol: 10 },
        { id: "chargesFin", label: "Charges N corrigées", unit: "CHF", expected: 1293000, tol: 10 }
      ],
      solutionSteps: [
        "Abonnement N+1 (18'000) → **Actif transitoire** (charge payée d'avance : **−18'000 CHF** sur N).",
        "Facture placement déc. N (64'000) → **Passif transitoire** (charge à payer : **+64'000 CHF** sur N).",
        "Heures sup déc. N (12'000) → **Passif transitoire** (**+12'000 CHF** sur N).",
        "Litige probable (35'000) → **Provision** pour risques (**+35'000 CHF** sur N).",
        "**Impact net** = −18'000 + 64'000 + 12'000 + 35'000 = **+93'000 CHF**.",
        "**Charges N corrigées** = 1'200'000 + 93'000 = **1'293'000 CHF**."
      ],
      managerNote: "C'est exactement ce que vérifient les réviseurs externes et le SAI lors de l'audit annuel : un cut-off bâclé fausse à la fois l'exercice N et le disponible de N+1.",
      pitfall: "Oublier de contre-passer les actifs/passifs transitoires au 1er janvier N+1 créerait un double comptage !"
    },

    // ==================== 2. CONTRÔLE BUDGÉTAIRE (3) ====================
    {
      id: "exo-04", num: 4, category: "Contrôle budgétaire", difficulty: "Fondamental", duration: "10 min", service: "SPS (Pédagogie spéc.)",
      title: "Disponible réel, Engagements fermes & Dépassement légal LGAF",
      scenario: "Fin septembre (M9), la cheffe du SPS vous demande d'approuver un nouveau contrat de prestations thérapeutiques externes de **210'000 CHF** imputable avant fin décembre. Vérifiez la légalité budgétaire avant signature.",
      tableHeaders: ["Position budgétaire SPS (M9)", "Montant (CHF)"],
      tableRows: [
        ["Budget voté annuel par le Grand Conseil", "2'400'000"],
        ["Dépenses réalisées cumulées (M1–M9)", "1'780'000"],
        ["Engagements fermes non encore facturés", "490'000"],
        ["Nouvelle demande de contrat à engager", "210'000"]
      ],
      questions: [
        "Calculez le **Budget disponible réel** avant la nouvelle demande.",
        "Pouvez-vous signer le contrat de 210'000 CHF en l'état ? Calculez le **dépassement net** éventuel.",
        "Quelle procédure LGAF proposez-vous à la DGOCEJ ?"
      ],
      checks: [
        { id: "dispo", label: "Budget disponible réel", unit: "CHF", expected: 130000, tol: 10 },
        { id: "depass", label: "Dépassement net si signé", unit: "CHF", expected: 80000, tol: 10 }
      ],
      solutionSteps: [
        "**Budget disponible** = Budget voté (2'400'000) − Réalisé (1'780'000) − Engagé (490'000) = **130'000 CHF**.",
        "Nouvelle demande = 210'000 CHF → **NON**, dépasserait le crédit voté de 210'000 − 130'000 = **80'000 CHF**.",
        "En vertu du principe de **spécialité LGAF**, tout dépassement sans autorisation préalable est illégal."
      ],
      managerNote: "Rédigez immédiatement une note concise à la DGOCEJ avec 3 options : 1) étaler/décaler 80'000 CHF sur N+1 (prestations exécutées en N+1), 2) identifier un crédit compensable/virement autorisé, 3) déposer une demande de crédit supplémentaire.",
      pitfall: "Regarder seulement `Voté − Réalisé` (620'000 CHF) ferait croire à tort qu'on a de la marge — c'est le piège n°1 des non-financiers !"
    },
    {
      id: "exo-05", num: 5, category: "Contrôle budgétaire", difficulty: "Intermédiaire", duration: "15 min", service: "SASLP (Placements)",
      title: "Décomposition d'écart budgétaire : Effet Volume vs Effet Prix",
      scenario: "La direction s'alarme d'un dépassement mensuel de **+49'800 CHF** sur le poste « Frais de placement mineurs ». Avant de conclure à une hausse tarifaire des institutions, décomposez mathématiquement l'écart.",
      tableHeaders: ["Paramètre mensuel", "Budget", "Réel"],
      tableRows: [
        ["Nombre de places occupées (Volume Q)", "120 places", "132 places"],
        ["Tarif mensuel moyen par place (Prix P)", "2'500 CHF", "2'650 CHF"],
        ["Coût total mensuel (Q × P)", "300'000 CHF", "349'800 CHF"]
      ],
      questions: [
        "Calculez l'**Écart Volume** = `(Q réel − Q budget) × P budget`.",
        "Calculez l'**Écart Prix** = `(P réel − P budget) × Q réel`.",
        "Vérifiez que `Écart Volume + Écart Prix = Écart Total` et formulez l'action managériale."
      ],
      checks: [
        { id: "ecVol", label: "Écart Volume", unit: "CHF", expected: 30000, tol: 10 },
        { id: "ecPrix", label: "Écart Prix", unit: "CHF", expected: 19800, tol: 10 }
      ],
      solutionSteps: [
        "**Écart Volume** = (132 − 120) × 2'500 = 12 × 2'500 = **+30'000 CHF** (60,2 % de la dérive : demande sociale / placements imposés).",
        "**Écart Prix** = (2'650 − 2'500) × 132 = 150 × 132 = **+19'800 CHF** (39,8 % de la dérive : renchérissement / sur-recours à des placements hors canton ou plus lourds).",
        "Contrôle : 30'000 + 19'800 = **+49'800 CHF** = 349'800 − 300'000 ✓."
      ],
      managerNote: "On ne pilote pas un effet volume (qui appelle une discussion politique sur les besoins et la prévention) comme un effet prix (qui appelle une revue des conventions tarifaires et des alternatives locales).",
      pitfall: "Multiplier l'écart prix par `Q budget` au lieu de `Q réel` laisse un « écart mixte » non expliqué."
    },
    {
      id: "exo-06", num: 6, category: "Contrôle budgétaire", difficulty: "Intermédiaire", duration: "12 min", service: "SASAJ (Accueil de jour)",
      title: "Forecast (Atterrissage) corrigé d'une dépense annuelle non linéaire",
      scenario: "Fin août (M8), le budget voté du SASAJ est de **900'000 CHF** et le réalisé cumulé atteint **560'000 CHF**. Attention : ce réalisé inclut une **subvention annuelle unique de 80'000 CHF** versée en mars. De plus, **70'000 CHF** de travaux/prestations ponctuelles fermes seront facturés en novembre.",
      tableHeaders: ["Donnée SASAJ (M8)", "Montant (CHF)"],
      tableRows: [
        ["Budget annuel voté", "900'000"],
        ["Réalisé cumulé M1–M8 (dont 80'000 ponctuel)", "560'000"],
        ["Engagements ponctuels restants (nov.)", "70'000"]
      ],
      questions: [
        "Montrez pourquoi l'extrapolation naïve `(560'000 ÷ 8) × 12 + 70'000` est fausse.",
        "Calculez le **Forecast annuel corrigé** (récurrent réel × 4 mois restants + réalisé + ponctuels).",
        "Calculez l'**écart projeté** par rapport au budget voté (en CHF, négatif = économie)."
      ],
      checks: [
        { id: "forecast", label: "Forecast annuel corrigé", unit: "CHF", expected: 870000, tol: 10 },
        { id: "ecartBud", label: "Écart projeté vs budget", unit: "CHF", expected: -30000, tol: 10 }
      ],
      solutionSteps: [
        "Extrapolation naïve = 70'000/mois × 12 + 70'000 = 910'000 CHF → **FAUX** car elle projette la subvention annuelle unique comme si elle revenait chaque mois !",
        "Réalisé récurrent M1–M8 = 560'000 − 80'000 = **480'000 CHF** → rythme mensuel réel = 480'000 ÷ 8 = **60'000 CHF/mois**.",
        "Projection récurrente M9–M12 (4 mois) = 4 × 60'000 = **240'000 CHF**.",
        "**Forecast corrigé** = 560'000 + 240'000 + 70'000 = **870'000 CHF**.",
        "**Écart projeté** = 870'000 − 900'000 = **−30'000 CHF** (marge disponible !)."
      ],
      managerNote: "C'est toute la valeur ajoutée d'un bon contrôleur de gestion : éviter une fausse alerte politique en retraitant systématiquement les versements saisonniers ou annuels.",
      pitfall: "Ne jamais extrapoler linéairement un réalisé brut sans isoler les primes, 13e salaire, subventions uniques et licences annuelles."
    },

    // ==================== 3. AUDIT FINANCIER, SCI & AIMP (3) ====================
    {
      id: "exo-07", num: 7, category: "Audit financier, SCI & AIMP", difficulty: "Avancé", duration: "15 min", service: "Subventions SASAJ",
      title: "Audit SCI / COSO : Détecter les failles & Chiffrer le risque",
      scenario: "Lors d'un audit interne flash des subventions d'accueil de jour, vous constatez qu'une même personne prépare la décision, signe le bon à payer et envoie la liste à la trésorerie. Voici les 4 versements effectués sans seconde signature ni revue des comptes annuels des crèches.",
      tableHeaders: ["Dossier subvention", "Montant (CHF)", "Anomalie constatée"],
      tableRows: [
        ["Crèche Les Lutins", "85'000", "Pas de double signature ni comptes annuels"],
        ["Crèche Beau-Soleil", "85'000", "Pas de double signature ni comptes annuels"],
        ["Association Accueil Familial", "110'000", "Même personne décide & valide paiement"],
        ["Halte-garderie du Parc", "45'000", "Justificatifs incomplets (exercice N-1)"],
        ["Crèche Rive-Droite (conforme)", "95'000", "Double signature + comptes audités OK"]
      ],
      questions: [
        "Calculez le **montant total des subventions exposées** (non vérifiées conformément au SCI).",
        "Combien de **fonctions incompatibles** doivent être séparées dans un SCI conforme ?",
        "Proposez 3 contrôles clés (RCM) à déployer immédiatement."
      ],
      checks: [
        { id: "expo", label: "Total subventions exposées", unit: "CHF", expected: 325000, tol: 10 },
        { id: "nbfonc", label: "Nb fonctions à séparer", unit: "fonctions", expected: 4, tol: 0 }
      ],
      solutionSteps: [
        "**Total exposé** = 85'000 + 85'000 + 110'000 + 45'000 = **325'000 CHF** (exclut les 95'000 conformes).",
        "**4 fonctions à séparer** : 1) Ordonnancement/Engagement, 2) Réception/Vérification, 3) Comptabilisation, 4) Paiement.",
        "Contrôles RCM : check-list d'éligibilité obligatoire, double signature électronique dès 10'000 CHF, revue annuelle des comptes révisés des bénéficiaires + désactivation des droits informatiques partagés."
      ],
      managerNote: "En cas de passage du SAI ou de la Cour des comptes GE, présenter un plan de remédiation daté et une matrice RCM déjà amorcée démontre une maturité immédiate de direction.",
      pitfall: "Ne pas exclure les dossiers conformes (95'000 CHF) du calcul du risque ou confondre confiance personnelle et contrôle interne."
    },
    {
      id: "exo-08", num: 8, category: "Audit financier, SCI & AIMP", difficulty: "Intermédiaire", duration: "15 min", service: "SASLP / SPS",
      title: "Audit de facturation : Contrôle d'échantillon & Récupération trop-payé",
      scenario: "Vous auditez un échantillon de factures de placements représentant **320'000 CHF** sur un trimestre. Vous identifiez 4 anomalies documentées avec les services métiers.",
      tableHeaders: ["Anomalie auditée", "Détail de calcul", "Impact financier"],
      tableRows: [
        ["Cas A — Facturé après sortie", "18 jours × 320 CHF/jour", "À calculer"],
        ["Cas B — Tarif supérieur à la convention", "(345 − 315 CHF/j) × 90 jours", "À calculer"],
        ["Cas C — Facture mensuelle payée en double", "1 × 9'450 CHF", "9'450 CHF"],
        ["Cas D — Participation non déduite", "Oubli déduction fixe", "1'290 CHF"]
      ],
      questions: [
        "Calculez le **total du trop-payé à récupérer** auprès des institutions.",
        "Calculez le **taux d'anomalie financier (%)** sur l'échantillon audité (320'000 CHF).",
        "Décidez s'il faut étendre l'audit à 100 % des factures et quel contrôle préventif créer."
      ],
      checks: [
        { id: "tropPaye", label: "Total trop-payé", unit: "CHF", expected: 19200, tol: 10 },
        { id: "tauxAnom", label: "Taux d'anomalie", unit: "%", expected: 6, tol: 0.2 }
      ],
      solutionSteps: [
        "Cas A = 18 × 320 = **5'760 CHF**.",
        "Cas B = 30 × 90 = **2'700 CHF**.",
        "Cas C = **9'450 CHF** · Cas D = **1'290 CHF**.",
        "**Total trop-payé** = 5'760 + 2'700 + 9'450 + 1'290 = **19'200 CHF**.",
        "**Taux d'anomalie** = 19'200 ÷ 320'000 × 100 = **6,0 %** (très élevé : le seuil de matérialité tolérable est souvent autour de 1–2 % !)."
      ],
      managerNote: "Un taux d'erreur de 6 % impose : 1) d'émettre immédiatement des notes de crédit/demandes de remboursement, 2) d'étendre l'audit à l'année entière, 3) d'instaurer un rapprochement mensuel automatisé entre base placements actifs et facturation.",
      pitfall: "Valider des factures récurrentes « au fil de l'eau » sans les croiser avec les dates d'entrée/sortie métier."
    },
    {
      id: "exo-09", num: 9, category: "Audit financier, SCI & AIMP", difficulty: "Intermédiaire", duration: "10 min", service: "Logistique DIP / OCSIN",
      title: "Audit Marchés publics (AIMP 2019) : Repérer un fractionnement illégal",
      scenario: "Pour éviter la lourdeur d'un appel d'offres, un responsable passe trois commandes distinctes de prestations de conseil et paramétrage IT similaires auprès du même prestataire au cours de l'année N.",
      tableHeaders: ["Commande", "Date", "Montant (CHF)", "Procédure utilisée"],
      tableRows: [
        ["Bon n°1 — Audit outil A", "Février N", "95'000", "Gré à gré"],
        ["Bon n°2 — Paramétrage outil A", "Mai N", "90'000", "Gré à gré"],
        ["Bon n°3 — Support avancé outil A", "Octobre N", "85'000", "Gré à gré"]
      ],
      questions: [
        "Calculez le **montant cumulé annuel** du besoin homogène.",
        "Rappelez le **seuil cantonal AIMP** (fournitures/services) déclenchant une procédure ouverte ou sélective publiée sur `simap.ch`.",
        "Quel est le risque juridique et quelle procédure aurait dû être suivie ?"
      ],
      checks: [
        { id: "cumulAimp", label: "Montant cumulé annuel", unit: "CHF", expected: 270000, tol: 10 },
        { id: "seuilAimp", label: "Seuil ouverte/sélective services", unit: "CHF", expected: 250000, tol: 10 }
      ],
      solutionSteps: [
        "**Cumul annuel** = 95'000 + 90'000 + 85'000 = **270'000 CHF**.",
        "Seuil indicatif cantonal AIMP (services) : gré à gré ≤ 150'000 CHF · invitation ≤ 250'000 CHF · **ouverte/sélective > 250'000 CHF**.",
        "À 270'000 CHF, le fractionnement est **strictement interdit** : le contrat aurait dû faire l'objet d'une **procédure ouverte ou sélective** publiée sur **simap.ch**."
      ],
      managerNote: "Risques : annulation de la commande, recours d'un concurrent, rapport critique de la Cour des comptes GE et sanction disciplinaire. Mettez en place une alerte trimestrielle cumul fournisseur/objet dans le contrôle budgétaire !",
      pitfall: "Croire que chaque bon de commande est jugé séparément alors que l'AIMP raisonne sur la valeur globale du besoin."
    },

    // ==================== 4. AUDIT RH & MASSE SALARIALE (3) ====================
    {
      id: "exo-10", num: 10, category: "Audit RH & Masse salariale", difficulty: "Fondamental", duration: "12 min", service: "SEASP",
      title: "Budgétisation de la Masse salariale publique (ETP, LTrait & CPEG)",
      scenario: "Vous élaborez l'enveloppe RH annuelle d'une unité du SEASP pour le budget N+1. Les salaires bruts ci-dessous incluent déjà le 13e salaire ; le taux moyen de charges sociales employeur (AVS/AI/APG/AC/LAA/AF/CPEG) est estimé à **22 %**.",
      tableHeaders: ["Catégorie (LTrait GE)", "Effectif (ETP)", "Brut annuel / 1 ETP (CHF)"],
      tableRows: [
        ["Intervenants psychosociaux (Classe 18)", "10,0 ETP", "112'000"],
        ["Adjoint·e admin & finances (Classe 20)", "1,0 ETP", "128'000"]
      ],
      questions: [
        "Calculez le total des **salaires bruts annuels**.",
        "Calculez le montant des **charges sociales employeur (22 %)**.",
        "Calculez la **masse salariale chargée totale** à inscrire au Groupe 30 MCH2."
      ],
      checks: [
        { id: "chargesSoc", label: "Charges sociales employeur (22 %)", unit: "CHF", expected: 274560, tol: 50 },
        { id: "masseTot", label: "Masse salariale chargée totale", unit: "CHF", expected: 1522560, tol: 50 }
      ],
      solutionSteps: [
        "Salaires bruts = (10 × 112'000) + (1 × 128'000) = 1'120'000 + 128'000 = **1'248'000 CHF**.",
        "**Charges sociales (22 %)** = 1'248'000 × 0,22 = **274'560 CHF**.",
        "**Masse salariale chargée (Groupe 30)** = 1'248'000 + 274'560 = **1'522'560 CHF**."
      ],
      managerNote: "Ne budgétisez jamais un recrutement en salaire brut uniquement ! À Genève, en intégrant l'effet annuités (LTrait) et la CPEG, le coût complet employeur est environ ×1,22 à ×1,25 du brut.",
      pitfall: "Oublier d'inclure l'indexation, le glissement d'annuités ou les remplacements maladie/maternité dans le budget RH."
    },
    {
      id: "exo-11", num: 11, category: "Audit RH & Masse salariale", difficulty: "Intermédiaire", duration: "15 min", service: "SPS (Pont direct avec votre MAS)",
      title: "Audit Absentéisme : Taux, ETP perdus & Coût caché des remplacements",
      scenario: "Exactement comme dans votre audit terrain à la MAS (26,7 % d'absentéisme), vous analysez une équipe de **40 ETP** (base 220 jours travaillés/an par ETP). Sur l'année, **792 jours d'absence** (maladie/accident) ont été enregistrés, et **60 %** ont dû être remplacés en urgence par des vacataires/intérimaires facturés **560 CHF/jour** (arrondir les jours remplacés à l'entier le plus proche).",
      tableHeaders: ["Indicateur RH", "Valeur constatée"],
      tableRows: [
        ["Effectif théorique", "40 ETP"],
        ["Jours travaillés théoriques / ETP / an", "220 jours"],
        ["Jours d'absence cumulés (maladie/accident)", "792 jours"],
        ["Part remplacée en urgence (60 %)", "475 jours"],
        ["Coût journalier d'un remplacement", "560 CHF/jour"]
      ],
      questions: [
        "Calculez le **taux d'absentéisme (%)** et les **ETP équivalents perdus** (792 ÷ 220).",
        "Calculez le **coût direct annuel des remplacements** (475 × 560 CHF).",
        "Proposez un plan d'action RH en 3 volets (individuel, collectif, pilotage mensuel)."
      ],
      checks: [
        { id: "tauxAbs", label: "Taux d'absentéisme", unit: "%", expected: 9, tol: 0.2 },
        { id: "coutRemp", label: "Coût direct remplacements", unit: "CHF", expected: 266000, tol: 100 }
      ],
      solutionSteps: [
        "Capacité théorique annuelle = 40 × 220 = **8'800 jours**.",
        "**Taux d'absentéisme** = 792 ÷ 8'800 × 100 = **9,0 %** (équivalent **3,6 ETP** absents toute l'année !).",
        "**Coût direct remplacements** = 475 × 560 = **266'000 CHF / an** (à ajouter au maintien de salaire non récupéré IJM/LAA !)."
      ],
      managerNote: "C'est l'exercice idéal pour briller en entretien DIP/DGOCEJ : vous reliez directement votre diagnostic chiffré de la MAS à la maîtrise budgétaire publique genevoise.",
      pitfall: "Oublier de distinguer l'absentéisme court (désorganisation/fatigue) de l'absentéisme long (souvent concentré sur peu de dossiers, nécessitant suivi RH/réinsertion AI)."
    },
    {
      id: "exo-12", num: 12, category: "Audit RH & Masse salariale", difficulty: "Avancé", duration: "15 min", service: "SEASP",
      title: "Audit de charge & Défense d'une demande d'ETP auprès de la DGOCEJ",
      scenario: "Le SEASP vous signale un engorgement chronique des rapports d'évaluation demandés par les tribunaux et demande un renfort d'effectif. Objectivez le besoin en **ETP** avant de présenter le dossier à la DGOCEJ.",
      tableHeaders: ["Paramètre de charge SEASP", "Valeur"],
      tableRows: [
        ["Nombre de mandats judiciaires reçus / an", "432 mandats"],
        ["Temps moyen direct complet par mandat", "30 heures"],
        ["Horaire hebdomadaire contractuel État de GE", "40 h / semaine"],
        ["Semaines effectivement travaillées / an", "45 semaines"],
        ["Part de temps direct mandat (hors réunions/admin)", "80 %"],
        ["Effectif actuel affecté aux mandats", "7,5 ETP"]
      ],
      questions: [
        "Calculez la **charge totale annuelle** (en heures) et la **capacité productive nette d'1 ETP**.",
        "Déduisez l'**effectif cible nécessaire (ETP)** puis le **besoin net de renfort (ETP à demander)**.",
        "Quels indicateurs qualitatifs et leviers d'optimisation vérifiez-vous *avant* de demander 1,5 ETP ?"
      ],
      checks: [
        { id: "chargeTot", label: "Charge totale annuelle", unit: "heures", expected: 12960, tol: 10 },
        { id: "etpBesoin", label: "Renfort net nécessaire", unit: "ETP", expected: 1.5, tol: 0.1 }
      ],
      solutionSteps: [
        "**Charge totale annuelle** = 432 × 30 = **12'960 heures**.",
        "**Capacité productive nette / 1 ETP** = 40 h × 45 sem. × 0,80 = 1'800 × 0,80 = **1'440 h / ETP / an**.",
        "**Effectif cible** = 12'960 ÷ 1'440 = **9,0 ETP**.",
        "**Renfort net nécessaire** = 9,0 − 7,5 = **1,5 ETP**."
      ],
      managerNote: "Un jury DGOCEJ adore cette approche : avant de demander un crédit d'ETP permanent, prouvez que vous avez vérifié les gains possibles sur les processus (standardisation trames, suppression doubles saisies avec la DOSI) puis présentez le chiffrage net en ETP et CHF !",
      pitfall: "Diviser 12'960 h par 2'080 h théoriques (52 × 40 h) oublierait vacances, fériés, maladie et temps de coordination — erreur fatale de sous-dimensionnement."
    },

    // ==================== 5. COMPLÉMENTS DAY 1 (4 EXERCICES) ====================
    {
      id: "exo-13", num: 13, category: "Comptabilité & Finances MCH2", difficulty: "Intermédiaire", duration: "10 min", service: "DGOCEJ (Douzièmes prov.)",
      title: "Douzièmes provisoires & Plafond légal LGAF au 1er trimestre",
      scenario: "Le budget de l'exercice N n'est pas voté au 1er janvier. L'administration bascule en régime des **douzièmes provisoires**. Sur votre périmètre, le budget voté N−1 du groupe 31 était de **3'600'000 CHF**. Les demandes des services pour le T1 (janvier–mars) totalisent **970'000 CHF**.",
      tableHeaders: ["Ligne demandée au T1 (janv.–mars)", "Montant (CHF)", "Caractère"],
      tableRows: [
        ["Budget voté annuel N−1 (Groupe 31)", "3'600'000", "Base légale de calcul"],
        ["Dépenses récurrentes indispensables T1", "620'000", "Continuité de service"],
        ["Placements / prestations urgentes T1", "180'000", "Obligation légale"],
        ["Nouveau projet d'étude non urgent T1", "170'000", "Reportable après vote"]
      ],
      questions: [
        "Calculez le **plafond légal cumulé du T1** (3 douzièmes provisoires).",
        "Calculez le **dépassement du plafond T1** si toutes les demandes (970'000 CHF) étaient engagées.",
        "Quelle décision recommandez-vous immédiatement aux chef·fe·s de service ?"
      ],
      checks: [
        { id: "plafondT1", label: "Plafond légal T1 (3/12es)", unit: "CHF", expected: 900000, tol: 10 },
        { id: "depassT1", label: "Dépassement si tout engagé", unit: "CHF", expected: 70000, tol: 10 }
      ],
      solutionSteps: [
        "1 douzième provisoire mensuel = 3'600'000 ÷ 12 = **300'000 CHF/mois**.",
        "**Plafond légal T1 (3 mois)** = 3 × 300'000 = **900'000 CHF**.",
        "Total demandé au T1 = 620'000 + 180'000 + 170'000 = **970'000 CHF**.",
        "**Dépassement net** = 970'000 − 900'000 = **70'000 CHF**."
      ],
      managerNote: "Refuser l'engagement immédiat du nouveau projet non urgent de 170'000 CHF : vous redescendez à **800'000 CHF** (100'000 CHF sous le plafond) en garantissant 100 % des obligations légales jusqu'au vote du Grand Conseil.",
      pitfall: "Oublier qu'en régime de douzièmes provisoires, seules les dépenses indispensables à la marche courante sont autorisées — même sous le plafond."
    },
    {
      id: "exo-14", num: 14, category: "Contrôle budgétaire", difficulty: "Intermédiaire", duration: "12 min", service: "SPS / SASLP",
      title: "Spécialité LGAF & Compensation intra-groupe (Groupe 36 vs 31)",
      scenario: "En octobre, un besoin légal supplémentaire de **65'000 CHF** apparaît sur le **Groupe 36** (subventions & placements). Vous repérez trois poches de marge disponibles dans les budgets voisins : saurez-vous distinguer ce qui est légalement compensable en interne de ce qui exige un crédit supplémentaire ?",
      tableHeaders: ["Poche budgétaire identifiée", "Groupe MCH2", "Marge (CHF)", "Statut LGAF"],
      tableRows: [
        ["Besoin urgent supplémentaire (placements)", "Groupe 36", "65'000", "À couvrir"],
        ["Sous-consommation convention A", "Groupe 36", "30'000", "Même groupe"],
        ["Sous-consommation convention B", "Groupe 36", "15'000", "Même groupe"],
        ["Économie fournitures & IT courants", "Groupe 31", "40'000", "Autre groupe"]
      ],
      questions: [
        "Quel montant maximal est **compensable en interne au sein du même Groupe 36** (virement autorisé) ?",
        "Quel **crédit supplémentaire minimal** devez-vous solliciter (sans piocher illégalement dans le Groupe 31) ?"
      ],
      checks: [
        { id: "compG36", label: "Compensation intra-groupe 36", unit: "CHF", expected: 45000, tol: 10 },
        { id: "credSupp", label: "Crédit supplémentaire résiduel", unit: "CHF", expected: 20000, tol: 10 }
      ],
      solutionSteps: [
        "**Compensation intra-groupe 36** = 30'000 + 15'000 = **45'000 CHF** (autorisée via virement interne documenté).",
        "Les 40'000 CHF du **Groupe 31** relèvent d'une autre nature/spécialité : interdiction de transférer librement vers le Groupe 36 sans autorisation formelle.",
        "**Crédit supplémentaire minimal** = 65'000 − 45'000 = **20'000 CHF**."
      ],
      managerNote: "Présenter exactement ce calcul à la DGOCEJ prouve votre rigueur : vous maximisez d'abord les marges légitimes du Groupe 36 avant de demander seulement 20'000 CHF (et non 65'000 CHF) en crédit complémentaire.",
      pitfall: "Considérer que le budget global est fongible entre groupes de comptes (`31` vers `36` ou `30` vers `5x`)."
    },
    {
      id: "exo-15", num: 15, category: "Audit financier, SCI & AIMP", difficulty: "Fondamental", duration: "10 min", service: "OCSIN / DOSI · LIPAD",
      title: "Audit trimestriel des droits d'accès applicatifs (LIPAD)",
      scenario: "Dans le cadre du SCI et de la protection des données sensibles (**LIPAD**), vous contrôlez les **200 comptes utilisateurs actifs** ayant accès aux dossiers enfants/familles des 4 services.",
      tableHeaders: ["Type d'anomalie relevée (sur 200 comptes)", "Nombre de comptes"],
      tableRows: [
        ["Collaborateurs partis mais compte toujours actif", "9"],
        ["Collaborateurs mutés gardant leurs anciens droits", "7"],
        ["Comptes génériques / partagés sans titulaire", "5"],
        ["Droits d'export massif non justifiés", "7"]
      ],
      questions: [
        "Calculez le **nombre total d'anomalies** d'habilitation détectées.",
        "Calculez le **taux de non-conformité (%)** sur les 200 comptes audités.",
        "Définissez l'action corrective immédiate auprès d'OCSIN / DOSI et du/de la référent·e LIPAD."
      ],
      checks: [
        { id: "nbAnom", label: "Nombre total d'anomalies", unit: "comptes", expected: 28, tol: 0 },
        { id: "tauxNc", label: "Taux de non-conformité", unit: "%", expected: 14, tol: 0.2 }
      ],
      solutionSteps: [
        "**Total anomalies** = 9 + 7 + 5 + 7 = **28 comptes non conformes**.",
        "**Taux de non-conformité** = 28 ÷ 200 × 100 = **14,0 %** (critique sur des données sensibles LIPAD !)."
      ],
      managerNote: "Révocation prioritaire des 9 comptes de sortants et 5 comptes partagés dans la journée, vérification des journaux d'accès (logs), notification au/à la référent·e LIPAD et verrouillage obligatoire dans la check-list de sortie RH.",
      pitfall: "Tolérer des comptes génériques partagés (« accueil@… ») qui détruisent toute traçabilité individuelle en cas d'incident."
    },
    {
      id: "exo-16", num: 16, category: "Audit RH & Masse salariale", difficulty: "Avancé", duration: "12 min", service: "RH DIP / SEASP",
      title: "Arrêt longue durée (LTrait / IJM) & Surcoût net de remplacement",
      scenario: "Un poste Classe 18 budgété à **11'000 CHF/mois chargés** est en arrêt maladie longue durée à 100 % pendant **10 mois**. L'assurance perte de gain / IJM rembourse **80 %** du salaire maintenu. Pour éviter la rupture de service, vous engagez un remplacement temporaire coûtant **95'000 CHF chargés** sur la même période.",
      tableHeaders: ["Élément financier (10 mois)", "Montant / Règle"],
      tableRows: [
        ["Salaire chargé maintenu (budget initial)", "10 × 11'000 = 110'000 CHF"],
        ["Taux de remboursement assurance IJM / LAA", "80 % du salaire maintenu"],
        ["Coût total du remplacement temporaire", "95'000 CHF"]
      ],
      questions: [
        "Calculez le montant des **indemnités IJM / LAA récupérées** sur 10 mois.",
        "Calculez le **surcoût net final pour le budget** par rapport au poste initialement voté (`110'000 CHF`)."
      ],
      checks: [
        { id: "recupIjm", label: "Indemnités IJM récupérées", unit: "CHF", expected: 88000, tol: 10 },
        { id: "surcoutNet", label: "Surcoût net vs budget initial", unit: "CHF", expected: 7000, tol: 10 }
      ],
      solutionSteps: [
        "**Indemnités IJM récupérées** = 110'000 × 0,80 = **88'000 CHF**.",
        "Coût réel net supporté par l'État = 110'000 (maintenu) − 88'000 (IJM) + 95'000 (remplaçant) = **117'000 CHF**.",
        "**Surcoût net vs budget initial** = 117'000 − 110'000 = **7'000 CHF** (soit `95'000 − 88'000`)."
      ],
      managerNote: "C'est l'erreur classique lors des revues RH : croire que le remplaçant coûte +95'000 CHF de dépassement alors que la récupération IJM couvre déjà 88'000 CHF. Vérifiez chaque trimestre que les recettes IJM sont bien imputées dans le bon compte !",
      pitfall: "Oublier le délai de carence réel ou retarder la déclaration d'arrêt auprès de l'assurance, ce qui bloque la trésorerie."
    }
  ];

  D.EXERCICES_2541 = EXERCICES_2541;
})();
