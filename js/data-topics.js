/* Thèmes de l'E4 (21 fiches du Drive) : leçon flash + pièges. */
(function (g) {
  const E4 = (g.E4 = g.E4 || {});

  E4.TOPICS = [
    {
      id: "methode", n: 1, emoji: "🧭", dom: "pro", nom: "Méthode et épreuve",
      mission: "Le plan de bataille",
      lesson: {
        points: [
          "E4 : 6 h, coefficient 4 → 4 h 30 domaine professionnel (≈ 6 min / question) + 1 h 30 physique (≈ 4 min / question).",
          "Formule avec les lettres → application numérique → résultat avec son unité → phrase de conclusion.",
          "« Justifier », « expliquer », « conclure » : un « oui/non » seul vaut 0.",
          "Une question bloque ? Passe, reviens plus tard. Garde 20 min de relecture.",
        ],
        formulas: [{ n: "Temps par question", f: "t = durée disponible ÷ nombre de questions" }],
        traps: ["Montrer que… : le résultat est donné, il faut le calcul qui y mène.", "Les parties de physique sont indépendantes : prends la valeur donnée si la tienne manque."],
      },
    },
    {
      id: "uml", n: 2, emoji: "🧩", dom: "pro", nom: "UML et SysML",
      mission: "Dessine le système avant qu'il ne plante",
      lesson: {
        points: [
          "Cas d'utilisation : acteur principal à gauche (il déclenche), acteur secondaire à droite (sollicité : base, serveur, capteur).",
          "«include» = obligatoire (le cas inclus fait partie du déroulement). «extend» = optionnel ou conditionnel.",
          "Classe : + public, − privé, # protégé. Losange plein = composition (la partie ne vit pas sans le tout).",
          "Séquence : lignes de vie verticales, le temps descend, flèche pleine = appel, pointillée = retour.",
          "SysML : «deriveReqt» déduit, «refine» précise, «satisfy» un bloc réalise, «verify» un test vérifie.",
          "Déploiement : nœud = matériel (Raspberry Pi, serveur), artefact = logiciel déployé (API, BDD).",
        ],
        formulas: [],
        traps: ["Pour qu'une classe A appelle m() de B : il faut un lien A–B ET que m() soit publique.", "Un attribut privé (−) n'est jamais accessible de l'extérieur."],
      },
    },
    {
      id: "trames", n: 3, emoji: "📟", dom: "pro", nom: "Trames RS485, ASCII, conversions",
      mission: "Parle à l'afficheur du parking",
      lesson: {
        points: [
          "Trame : adresse / commande / données / contrôle. Bus partagé : tous reçoivent, seul l'afficheur adressé agit.",
          "Un caractère = un octet ASCII : « 0 »…« 9 » = 0x30…0x39 ; « A »…« Z » = 0x41…0x5A ; « a »…« z » = 0x61…0x7A ; « / » = 0x2F.",
        ],
        formulas: [{ n: "Hexa → décimal", f: "valeur = 16 × h + l   (ex. 0xB4 = 16×11 + 4 = 180)" }],
        traps: ["A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.", "Un chiffre hexa = 4 bits : 0xB = 1011."],
      },
    },
    {
      id: "osi", n: 4, emoji: "🌐", dom: "pro", nom: "OSI, API REST, TLS",
      mission: "Fais parler les terminaux avec le serveur",
      lesson: {
        points: [
          "OSI : 7 Application (HTTP, DNS) · 6 Présentation (TLS) · 5 Session · 4 Transport (TCP, UDP) · 3 Réseau (IP) · 2 Liaison (Ethernet, MAC) · 1 Physique.",
          "REST : GET lire · POST créer · PUT/PATCH modifier · DELETE supprimer.",
          "Codes : 200/201 OK/créé · 400, 401 (non authentifié), 403 (interdit), 404 (introuvable) · 500 erreur serveur.",
          "TLS 1.3 : confidentialité + intégrité + authentification. HTTPS = HTTP dans TLS.",
        ],
        formulas: [],
        traps: ["⚠ La couche de TLS est donnée différemment selon les cours (5, 6…). Suis ton professeur.", "Succès d'une création → 201, pas 200."],
      },
    },
    {
      id: "websocket", n: 5, emoji: "🔌", dom: "pro", nom: "WebSocket et masquage XOR",
      mission: "Démasque le message intercepté",
      lesson: {
        points: [
          "Connexion : TCP SYN → SYN-ACK → ACK → HTTP GET + Upgrade → 101 Switching Protocols → trames WebSocket.",
          "Octet 2 : bit 7 = 1 → masquage actif ; les 7 autres bits = longueur du payload.",
          "Clé de 4 octets, utilisée en boucle (1, 2, 3, 4, 1, 2…).",
          "Le masquage n'est PAS du chiffrement : la clé est dans la trame. Il évite qu'un proxy prenne le contenu pour du HTTP. La confidentialité, c'est TLS.",
        ],
        formulas: [{ n: "Démasquage", f: "octet brut = octet masqué ⊕ octet de clé   (XOR bit à bit : 1 si les bits diffèrent)" }],
        traps: ["La même formule masque ET démasque (XOR réversible).", "Pense en binaire : 0x12 ⊕ 0x5A → 0001 0010 ⊕ 0101 1010 = 0100 1000 = 0x48 = « H »."],
      },
    },
    {
      id: "cyber", n: 6, emoji: "🛡️", dom: "pro", nom: "Cybersécurité",
      mission: "Protège le festival des pirates",
      lesson: {
        points: [
          "Injection SQL → requêtes préparées + validation des entrées.",
          "Hameçonnage → sensibilisation, MFA. Ransomware → sauvegardes hors ligne, mises à jour.",
          "Déni de service → pare-feu, filtrage. Mot de passe faible → long, unique, coffre-fort, MFA.",
          "Moindre privilège + mises à jour + sauvegardes 3-2-1.",
        ],
        formulas: [],
        traps: ["Concaténer une saisie dans une requête SQL = faille. Utilise un paramètre (@id)."],
      },
    },
    {
      id: "archi", n: 7, emoji: "🏗️", dom: "pro", nom: "Architecture réseau : DMZ, VLAN, distances",
      mission: "Câble le site sans tout griller",
      lesson: {
        points: [
          "Pare-feu ASA : inside 100 · DMZ 50 · outside 0. Haut → bas autorisé, bas → haut bloqué sauf règle.",
          "DMZ : serveurs exposés (API, web) isolés du LAN interne. La BDD ne doit pas être joignable depuis Internet.",
          "VLAN : réseau séparé logiquement. Trunk : plusieurs VLAN sur un même lien.",
          "Distances max : RJ45 100 m · Wi-Fi 30–100 m · fibre multimode 300 m · fibre monomode plusieurs km.",
        ],
        formulas: [{ n: "Distance sur plan", f: "distance réelle = longueur mesurée ÷ longueur de l'échelle × valeur de l'échelle" }],
        traps: ["Plus de 100 m entre deux bâtiments : le cuivre est exclu, il faut la fibre."],
      },
    },
    {
      id: "ipv4", n: 8, emoji: "🧮", dom: "pro", nom: "IPv4 et sous-réseaux",
      mission: "Découpe le réseau en parts égales",
      lesson: {
        points: [
          "/26 = 255.255.255.192 → 62 hôtes · /27 = .224 → 30 · /28 = .240 → 14 · /25 = .128 → 126.",
          "Pas entre deux réseaux = 256 − dernier octet du masque (ex. .192 → 64). Les réseaux commencent à 0, 64, 128, 192…",
          "Broadcast = adresse réseau + pas − 1. Plage utilisable : réseau + 1 → broadcast − 1.",
        ],
        formulas: [
          { n: "Adresses d'un réseau", f: "adresses = 2^h    hôtes = 2^h − 2   (h = bits à 0 du masque = 32 − n)" },
          { n: "Découper en N sous-réseaux", f: "2^s ≥ N   → nouveau masque = n + s" },
        ],
        traps: ["Oublier le « − 2 » (adresse réseau et broadcast)."],
      },
    },
    {
      id: "cisco", n: 9, emoji: "🖧", dom: "pro", nom: "Commutateur Cisco (CLI)",
      mission: "Configure le switch sans te perdre dans les modes",
      lesson: {
        points: [
          "Prompt = mode : Switch> utilisateur · Switch# privilégié · Switch(config)# configuration · Switch(config-if)# interface.",
          "enable → configure terminal → vlan 30 → name Stands.",
          "Port d'accès : interface fa0/5 → switchport mode access → switchport access vlan 30.",
          "Trunk : interface gi0/1 → switchport mode trunk.",
          "Vérifier : show vlan brief · show running-config · sauvegarder : write memory.",
        ],
        formulas: [],
        traps: ["Une commande dans le mauvais mode ne passe pas : regarde le prompt."],
      },
    },
    {
      id: "sql", n: 10, emoji: "🗃️", dom: "pro", nom: "Bases de données et SQL",
      mission: "Interroge la base du festival",
      lesson: {
        points: [
          "SELECT champs FROM table WHERE condition; · JOIN t2 ON t1.clé_étrangère = t2.id",
          "INSERT INTO table (champs) VALUES (valeurs); · UPDATE table SET champ = val WHERE …; · DELETE FROM table WHERE …;",
          "GROUP BY regroupe, HAVING filtre après le regroupement (WHERE filtre avant).",
          "LEFT JOIN garde toutes les lignes de gauche, même sans correspondance. « Jamais commandé » : NOT IN, ou LEFT JOIN … IS NULL.",
          "Transaction : COMMIT valide, ROLLBACK annule tout, ROLLBACK TO savepoint annule depuis le point.",
          "1re forme normale : une seule valeur par champ.",
        ],
        formulas: [],
        traps: ["Pas de WHERE = toutes les lignes touchées.", "Texte entre apostrophes. Clé auto-incrémentée : ne pas la renseigner."],
      },
    },
    {
      id: "sauvegarde", n: 11, emoji: "💾", dom: "pro", nom: "Sauvegarde, cron, réplication",
      mission: "Ne perds jamais une donnée",
      lesson: {
        points: [
          "cron : minute (0–59) · heure (0–23) · jour du mois (1–31) · mois (1–12) · jour de semaine (0–7, 1 = lundi), puis la commande.",
          "15 3 * * * = tous les jours à 3 h 15 · 0 22 * * 1-5 = du lundi au vendredi à 22 h.",
          "Dump : mysqldump -u root -p cashless > cashless.sql",
          "Réplication ≠ sauvegarde : l'esclave copie aussi les erreurs du maître.",
        ],
        formulas: [],
        traps: ["Dans cron, la MINUTE vient avant l'heure."],
      },
    },
    {
      id: "rgpd", n: 12, emoji: "⚖️", dom: "pro", nom: "RGPD",
      mission: "Gère la fuite de données",
      lesson: {
        points: [
          "Art. 33 : violation → prévenir la CNIL sous 72 h.",
          "Art. 34 : prévenir les personnes seulement si risque élevé pour leurs droits. Pas nécessaire si données chiffrées.",
          "Principes : minimisation, finalité, durée limitée, exactitude, sécurité.",
          "Droits : accès, rectification, effacement, opposition (+ limitation, portabilité).",
        ],
        formulas: [],
        traps: ["⚠ Le raisonnement sur le niveau de risque est une analyse personnelle dans les fiches : compare avec ton professeur."],
      },
    },
    {
      id: "tests", n: 13, emoji: "✅", dom: "pro", nom: "Tests unitaires et recette",
      mission: "Prouve que ça marche",
      lesson: {
        points: [
          "assertEquals(valeur attendue, résultat obtenu) : l'attendu en premier.",
          "Fiche de recette : Entrée · Attendu · Obtenu · Verdict (OK / NOK).",
          "Un seul NOK ⇒ module non validé : corriger, refaire la recette.",
          "[AssemblyInitialize] : réinitialise la base de test avant la série de tests.",
        ],
        formulas: [{ n: "Impulsions du débitmètre", f: "N = V ÷ Vimp   (1 cL = 10 cm³ ; 33 cL ÷ 2,5 cm³ = 132)" }],
        traps: ["⚠ Le sujet 2026 parle de 140 impulsions pour 33 cL : incohérent avec 132. Garde 132 et signale l'écart."],
      },
    },
    {
      id: "boucle", n: 14, emoji: "🌀", dom: "phys", nom: "Boucle de détection (LC)",
      mission: "Détecte la voiture dans le parking",
      lesson: {
        points: [
          "Tableau des spires N selon le périmètre U : 3–6 m → 5 · 6–10 m → 4 · 10–20 m → 3 · 20–25 m → 2.",
          "Plage optimale de l'inductance : 80 – 300 µH.",
          "Fréquence : f = 1 / T (T en secondes).",
        ],
        formulas: [
          { n: "Périmètre", f: "U = 2 × (L_boucle + l)" },
          { n: "Inductance (µH)", f: "L = U × (N² + N)" },
          { n: "Fréquence LC", f: "f = 1 / (2π √(L·C))   (L en H, C en F)" },
        ],
        traps: ["Convertis µH et µF en H et F avant le calcul."],
      },
    },
    {
      id: "rs485", n: 15, emoji: "📈", dom: "phys", nom: "RS485 et oscilloscope",
      mission: "Lis l'oscillogramme comme un pro",
      lesson: {
        points: [
          "Un octet = 8 bits + 1 start + 1 stop = 10 bits.",
          "Durée lue = divisions × base de temps.",
          "Tolérance ±5 % sur 9600 bauds : de 9120 à 10 080.",
          "Liaison différentielle : uAB = VA − VB ; le bruit commun s'annule.",
        ],
        formulas: [
          { n: "Bits d'une trame", f: "Nt = octets × 10" },
          { n: "Débit", f: "D = Nt / durée" },
          { n: "Durée d'un bit", f: "Tbit = 1 / D   (9600 bauds → 104 µs)" },
        ],
        traps: ["Lecture graphique : nombre de divisions × calibre, pas la valeur du calibre seule."],
      },
    },
    {
      id: "reflecto", n: 16, emoji: "📡", dom: "phys", nom: "Réflectométrie",
      mission: "Trouve où le câble est coupé",
      lesson: {
        points: [
          "Écho de même signe → circuit ouvert (ρ = +1). Signe opposé → court-circuit (ρ = −1). Pas d'écho → ligne adaptée (ρ = 0).",
          "v = 2·10⁸ m/s dans le câble (donnée du sujet).",
        ],
        formulas: [{ n: "Distance au défaut", f: "d = v × Δt / 2   (÷ 2 : aller-retour)" }],
        traps: ["Oublier le ÷ 2.", "ns → s : × 10⁻⁹."],
      },
    },
    {
      id: "decibels", n: 17, emoji: "📶", dom: "phys", nom: "Décibels et bilan de liaison",
      mission: "La liaison LoRa tient-elle jusqu'à la passerelle ?",
      lesson: {
        points: [
          "Les dB s'additionnent. dBm + dB = dBm. dBm + dBm : interdit.",
          "Liaison OK si Pr ≥ sensibilité + marge. PIRE = P + G ≤ 30 dBm (hypothèse des fiches).",
        ],
        formulas: [
          { n: "Atténuation espace libre", f: "FSL = 32,45 + 20·log(f MHz) + 20·log(d km)" },
          { n: "Puissance reçue", f: "Pr = Pe + Ge + Gr − FSL" },
          { n: "dBm", f: "P(dBm) = 10·log(P en mW)" },
        ],
        traps: ["f en MHz, d en km dans la formule de FSL."],
      },
    },
    {
      id: "debitmetre", n: 18, emoji: "🍺", dom: "phys", nom: "Débitmètre à impulsions",
      mission: "Remplis le verre au centilitre près",
      lesson: {
        points: ["1 impulsion = 2,5 cm³ (OF-10).", "100 % détecté jusqu'à 200 Hz.", "1 cL = 10 cm³ ; 1 L/h = 1000 / 3600 cm³/s."],
        formulas: [
          { n: "Impulsions", f: "N = V / Vimp" },
          { n: "Fréquence", f: "f = 1 / ΔT" },
          { n: "Débit", f: "Q = f × Vimp" },
        ],
        traps: ["cm³/s → L/h : × 3600 ÷ 1000 (soit × 3,6)."],
      },
    },
    {
      id: "mesure", n: 19, emoji: "⚖️", dom: "phys", nom: "Pont de jauges, ampli, CAN",
      mission: "Pèse un fût de bière avec des microvolts",
      lesson: {
        points: ["Chaîne : jauges → pont → amplificateur (gain) → CAN.", "Plus de bits = quantum plus petit = meilleure résolution."],
        formulas: [
          { n: "Pont de Wheatstone", f: "ΔU = E × ΔR / R0" },
          { n: "Quantum du CAN", f: "q = U_PE / 2ⁿ" },
          { n: "Valeur numérique", f: "N = U / q" },
        ],
        traps: ["Applique le gain de l'amplificateur avant le CAN."],
      },
    },
    {
      id: "nfc", n: 20, emoji: "📲", dom: "phys", nom: "NFC : Miller, débit, porteuse",
      mission: "Décode le bracelet du festivalier",
      lesson: {
        points: [
          "Porteuse 13,56 MHz (ISO 14443-A).",
          "Miller : « 1 » → pause au milieu ; « 0 » après 0 → pause au début ; « 0 » après 1 → aucune pause.",
          "REQA = 0100110 (0x26) · WUPA = 1010010 (0x52).",
        ],
        formulas: [{ n: "Débit", f: "D = 1 / TB   (TB ≈ 9,4 µs → 106 kbit/s)" }],
        traps: ["⚠ Contrôle chaque case de la figure sur ton propre document."],
      },
    },
    {
      id: "pieges", n: 21, emoji: "⚠️", dom: "phys", nom: "Pièges classiques et unités",
      mission: "Évite les points perdus bêtement",
      lesson: {
        points: ["ms → s : × 10⁻³ · µs → s : × 10⁻⁶ · ns → s : × 10⁻⁹ · cL → cm³ : × 10 · MHz → GHz : ÷ 1000.", "dBm + dBm interdit · ÷ 2 en réflectométrie · hôtes = 2^h − 2."],
        formulas: [],
        traps: ["Relis toujours l'unité demandée avant de répondre."],
      },
    },
  ];

  E4.TOPIC = {};
  E4.TOPICS.forEach((t) => (E4.TOPIC[t.id] = t));
})(typeof window !== "undefined" ? window : globalThis);
