/* Banque de questions fixes. Sources : fiches et exercices du Drive E4 (sujets 2025 Seven-Park et 2026 Cashless)
   + cours BD / qualité logicielle du Drive de cours. ⚠ = point à vérifier avec le professeur (comme dans les fiches). */
(function (g) {
  const E4 = (g.E4 = g.E4 || {});
  const Q = (E4.QUESTIONS = []);

  // qcm : la bonne réponse est toujours la première, le moteur mélange à l'affichage.
  const qcm = (topic, id, q, good, bad, expl, o) => Q.push(Object.assign({ id, topic, type: "qcm", q, choices: [good].concat(bad), answer: 0, expl }, o));
  const num = (topic, id, q, answer, unit, expl, o) => Q.push(Object.assign({ id, topic, type: "num", q, answer, unit, expl }, o));
  const txt = (topic, id, q, sample, rule, expl, o) => Q.push(Object.assign({ id, topic, type: "txt", q, sample, expl }, rule, o));
  const ord = (topic, id, q, items, expl, o) => Q.push(Object.assign({ id, topic, type: "order", q, items, expl }, o));

  /* ───────── 1 · Méthode ───────── */
  qcm("methode", "m1", "Combien de temps dure le domaine professionnel de l'E4 ?", "4 h 30 (sur 6 h au total)", ["3 h", "6 h", "1 h 30"], "E4 : 6 h, coef. 4 = 4 h 30 domaine professionnel + 1 h 30 physique.");
  qcm("methode", "m2", "L'énoncé dit « justifier ». Tu réponds juste « oui ». Combien de points ?", "0 : un oui/non seul ne vaut rien", ["La moitié des points", "Tous les points", "Ça dépend du correcteur uniquement"], "Justifier, expliquer, conclure : il faut l'argument.");
  qcm("methode", "m3", "Quel est le bon ordre de rédaction d'un calcul ?", "Formule avec les lettres → application numérique → résultat + unité", ["Résultat seul", "Application numérique → formule → résultat", "Résultat → formule → unité"], "Les points sont donnés à chaque étape : formule, calcul, unité.");
  qcm("methode", "m4", "« Montrer que le résultat vaut 71 dB » : que fais-tu ?", "Le résultat est donné, je dois détailler le calcul qui y mène", ["Je recopie 71 dB", "Je cherche une autre valeur", "Je passe la question"], "« Montrer / démontrer que » = le résultat est donné, la démarche est notée.");
  qcm("methode", "m5", "Une question te bloque 10 minutes. Que fais-tu ?", "Je passe et j'y reviens plus tard", ["Je reste dessus jusqu'à trouver", "Je laisse tout le reste", "Je recopie l'énoncé"], "Gestion du temps : passer une question bloquante et y revenir. Les parties de physique sont indépendantes.");
  num("methode", "m6", "Tu as 270 min pour 45 questions. Combien de minutes en moyenne par question ?", 6, "min", "270 ÷ 45 = 6 min par question.");
  qcm("methode", "m7", "« Déterminer / mesurer » sur un oscillogramme, comment répondre ?", "Nombre de divisions × calibre, avec la méthode écrite", ["Lire la valeur du calibre seulement", "Estimer au hasard", "Donner uniquement l'unité"], "Lecture graphique : divisions × base de temps (ou calibre vertical).");

  /* ───────── 2 · UML ───────── */
  qcm("uml", "u1", "🎟️ Sur le diagramme, la vérification du solde est TOUJOURS faite lors d'un paiement. Quelle relation remplace le « ? »", "«include»", ["«extend»", "Héritage", "Association"], "Obligatoire = include.");
  qcm("uml", "u2", "🎟️ Sur le diagramme, « Recevoir un reçu par mail » est facultatif. Quelle relation remplace le « ? »", "«extend»", ["«include»", "Composition", "Dépendance"], "Optionnel ou conditionnel = extend.");
  qcm("uml", "u3", "Dans un diagramme de classes, quel symbole désigne un attribut PRIVÉ ?", "− (moins)", ["+ (plus)", "# (dièse)", "~ (tilde)"], "+ public, − privé, # protégé.");
  qcm("uml", "u4", "D'après le diagramme de classes, Ihm est liée à Cycle. Cycle a la méthode « +demandeDcy() ». Ihm peut-elle l'appeler ?", "Oui : il y a un lien Ihm → Cycle et la méthode est publique", ["Non : toutes les méthodes sont privées", "Non : il faut hériter", "Oui, même sans lien"], "Deux conditions : un lien entre les classes ET une méthode publique.", { src: "2026" });
  qcm("uml", "u5", "D'après le diagramme, Ihm n'est PAS liée à CompteurImpulsion, qui contient « −compteur ». Ihm peut-elle lire compteur ?", "Non : attribut privé et aucun lien entre les classes", ["Oui : il suffit de connaître son nom", "Oui : dans le même projet", "Oui, si la classe est publique"], "Un attribut privé (−) n'est jamais accessible de l'extérieur.", { src: "2026" });
  qcm("uml", "u6", "Qui est un acteur SECONDAIRE dans un cas d'utilisation ?", "Le serveur de paiement (sollicité par le système)", ["Le festivalier qui déclenche le cas", "L'usager du parking", "Le gestionnaire qui lance la supervision"], "Acteur secondaire : sollicité par le système (serveur, BDD, banque, capteur). On le place à droite.");
  qcm("uml", "u7", "Dans un diagramme de séquence, que représente une flèche en pointillés ?", "Un retour", ["Un appel de méthode", "Un héritage", "Une exigence"], "Flèche pleine = appel, pointillée = retour. Les lignes de vie sont verticales, le temps descend.");
  qcm("uml", "u8", "Losange plein ◆ entre deux classes : que signifie-t-il ?", "Composition : la partie n'existe pas sans le tout", ["Héritage", "Simple association facultative", "Instanciation"], "Composition ◆ : la classe composée n'existe pas sans le tout.");
  qcm("uml", "u9", "Dans un diagramme de déploiement, qu'est-ce qu'un nœud ?", "Un matériel (Raspberry Pi, serveur, smartphone)", ["Une classe", "Un fichier SQL", "Un acteur"], "Nœud = matériel, artefact = logiciel déployé dessus (App mobile, API, BDD).");
  qcm("uml", "u10", "En SysML, quelle relation indique qu'un test vérifie une exigence ?", "«verify»", ["«satisfy»", "«refine»", "«deriveReqt»"], "«verify» : un test vérifie. «satisfy» : un bloc réalise. «refine» : précise. «deriveReqt» : déduit.");
  qcm("uml", "u11", "Cardinalité « 1..* » sur une liaison : que signifie-t-elle ?", "Un ou plusieurs", ["Exactement zéro", "Un seul exactement", "Zéro ou un"], "Sept stands équipés chacun d'un terminal NFC → 1..* terminaux par site.", { src: "2026" });
  qcm("uml", "u12", "Un module Adafruit fait 32 points de large. L'afficheur fait 192 points de large. Combien de modules ?", "6", ["4", "8", "12"], "192 ÷ 32 = 6 modules.", { src: "2025" });

  /* ───────── 3 · Trames ───────── */
  txt("trames", "t1", "📟 L'afficheur reçoit la suite hexa 4F 4B 21. Quel texte ASCII ? (O = 4F, K = 4B, ! = 21)", "OK!", { accept: ["ok!", "ok !"] }, "4F = « O », 4B = « K », 21 = « ! » → OK!");
  txt("trames", "t2", "Écris les codes ASCII hexadécimaux du texte « 12/5 » (séparés par des espaces). « 1 »=31, « 2 »=32, « / »=2F, « 5 »=35.", "31 32 2F 35", { accept: ["31 32 2f 35", "31322f35"] }, "« 1 » = 31, « 2 » = 32, « / » = 2F, « 5 » = 35.");
  num("trames", "t3", "Convertis 0xB4 en décimal.", 180, "", "B = 11 → 16 × 11 + 4 = 180.", { hint: "valeur = 16 × h + l, avec B = 11" });
  txt("trames", "t4", "Convertis 0xB4 en binaire (8 bits).", "1011 0100", { accept: ["10110100", "1011 0100"] }, "B = 1011, 4 = 0100 → 1011 0100.", { hint: "Un chiffre hexa = 4 bits" });
  qcm("trames", "t5", "Pourquoi tous les afficheurs reçoivent-ils la trame mais un seul réagit ?", "Bus partagé : seul celui dont l'adresse correspond exécute la commande", ["Chaque afficheur a sa propre ligne", "Les autres sont éteints", "La trame est chiffrée"], "Format : Adresse / Commande / Donnée. L'adresse désigne l'afficheur concerné.", { src: "2025" });
  qcm("trames", "t6", "Quel est le code ASCII hexadécimal de la lettre « a » minuscule ?", "0x61", ["0x41", "0x31", "0x7A"], "« A »…« Z » = 0x41…0x5A, « a »…« z » = 0x61…0x7A.");
  qcm("trames", "t7", "Voici le début d'une matrice de pixels (1 = LED allumée). Quelles sont les deux premières lettres du mot ?", "C puis O", ["O puis C", "E puis D", "L puis O"], "Chaque 1 = une LED allumée ; les lettres font environ 5 colonnes de large, séparées par une colonne vide. Ici : C (5 colonnes) puis O.", { src: "2025" });

  /* ───────── 4 · OSI / REST / TLS ───────── */
  ord("osi", "o1", "🌐 Range ces protocoles de la couche la plus BASSE à la plus HAUTE.", ["Ethernet", "IP", "TCP", "HTTP"], "Ethernet (2 Liaison) → IP (3 Réseau) → TCP (4 Transport) → HTTP (7 Application).");
  qcm("osi", "o2", "IP est dans quelle couche du modèle OSI ?", "3 – Réseau", ["2 – Liaison", "4 – Transport", "7 – Application"], "IP : couche 3 Réseau.");
  qcm("osi", "o3", "Quel verbe HTTP crée un nouveau stand sur /api/stands ?", "POST", ["GET", "DELETE", "PATCH"], "POST crée. Réponse attendue : 201.", { src: "2026" });
  qcm("osi", "o4", "Quelle requête supprime le stand 12 ?", "DELETE /api/stands/12", ["GET /api/stands/12", "POST /api/stands/12", "PUT /api/stands"], "DELETE supprime la ressource désignée. Succès : 200 (ou 204).");
  qcm("osi", "o5", "Que signifie un code HTTP 401 ?", "Non authentifié", ["Ressource introuvable", "Erreur interne du serveur", "Création réussie"], "401 non authentifié · 403 interdit · 404 introuvable · 500 erreur serveur.");
  qcm("osi", "o6", "Que signifie un code HTTP 404 ?", "Ressource introuvable", ["Non authentifié", "Erreur du serveur", "OK"], "404 = introuvable (erreur côté client).");
  qcm("osi", "o7", "Quel code de réponse après la création réussie d'une ressource ?", "201", ["200", "401", "500"], "201 = créé.");
  qcm("osi", "o8", "Que garantit TLS 1.3 ?", "Confidentialité, intégrité et authentification", ["Seulement la compression", "Seulement la vitesse", "Uniquement le routage"], "HTTPS = HTTP dans TLS.");
  qcm("osi", "o9", "Quel verbe HTTP sert à LIRE la liste des stands ?", "GET", ["POST", "PUT", "DELETE"], "GET lit, réponse attendue 200.");
  qcm("osi", "o10", "TCP appartient à quelle couche OSI ?", "4 – Transport", ["3 – Réseau", "2 – Liaison", "7 – Application"], "TCP et UDP : couche 4 Transport.");
  qcm("osi", "o11", "Quel verbe HTTP modifie une ressource existante ?", "PUT / PATCH", ["GET", "DELETE", "POST uniquement"], "PUT/PATCH modifient.");

  /* ───────── 5 · WebSocket ───────── */
  ord("websocket", "w1", "🔌 Remets dans l'ordre l'établissement d'une connexion WebSocket.", ["TCP SYN", "SYN-ACK", "ACK", "HTTP GET + Upgrade", "101 Switching Protocols", "Trames WebSocket"], "SYN → SYN-ACK → ACK → GET Upgrade → 101 Switching Protocols → trames WebSocket.", { src: "2026" });
  txt("websocket", "w2", "Octet masqué 0x12, clé 0x5A. Quel octet brut (en hexa, 2 chiffres) ?", "48", { accept: ["48", "0x48"] }, "0001 0010 ⊕ 0101 1010 = 0100 1000 = 0x48 = « H ».", { hint: "XOR : 1 si les bits sont différents" });
  num("websocket", "w3", "L'octet 2 d'une trame vaut 0x87. Quelle est la longueur du payload (en octets) ?", 7, "octets", "0x87 = 1000 0111 : bit 7 = 1 (masquage actif), les 7 autres bits = 000 0111 = 7.", { src: "2026" });
  qcm("websocket", "w4", "Pourquoi utilise-t-on XOR pour masquer ?", "L'opération est réversible : la même formule masque et démasque", ["C'est un chiffrement fort", "Il compresse les données", "Il remplace TLS"], "masqué ⊕ clé = brut ET brut ⊕ clé = masqué.");
  qcm("websocket", "w5", "Le masquage WebSocket protège-t-il la confidentialité ?", "Non : la clé est envoyée dans la trame, c'est TLS qui chiffre", ["Oui, c'est un chiffrement AES", "Oui, grâce à la clé secrète", "Oui, il est irréversible"], "Le but du masquage : empêcher un proxy de prendre le contenu pour du HTTP.");
  txt("websocket", "w6", "Octet masqué 0x21, clé 0x5A. Quel octet brut en hexa ? (2 chiffres)", "7B", { accept: ["7b", "0x7b"] }, "0010 0001 ⊕ 0101 1010 = 0111 1011 = 0x7B = « { ».");
  qcm("websocket", "w7", "La clé de masquage fait 4 octets. Quelle clé pour le 5e octet du payload ?", "La clé n° 1 (utilisée en boucle)", ["La clé n° 4", "La clé n° 5", "Aucune"], "Clé utilisée en boucle : 1, 2, 3, 4, 1, 2…");
  qcm("websocket", "w8", "Quel code HTTP confirme le passage du HTTP au WebSocket ?", "101 Switching Protocols", ["200 OK", "301 Moved", "404 Not Found"], "Le serveur répond 101 après le GET avec Upgrade.");

  /* ───────── 6 · Cyber ───────── */
  qcm("cyber", "c1", "🔓 Formulaire de login : SELECT * FROM users WHERE email='X' AND pwd='Y'. Quelle attaque permet d'entrer sans mot de passe ?", "Une injection SQL (ex. ' OR '1'='1)", ["Un déni de service", "Un ransomware", "Un hameçonnage"], "La saisie est interprétée comme du SQL.");
  qcm("cyber", "c2", "Quelle parade principale contre l'injection SQL ?", "Requêtes préparées et validation des entrées", ["Un antivirus", "Une sauvegarde 3-2-1", "Un VLAN dédié"], "Ne jamais concaténer la saisie dans la requête : utiliser un paramètre.");
  qcm("cyber", "c3", "Quelle parade contre l'hameçonnage ?", "Sensibilisation des utilisateurs et MFA", ["Mise à jour du BIOS", "Requêtes préparées", "Fibre optique"], "Hameçonnage : faux message pour voler des identifiants.");
  qcm("cyber", "c4", "Des fichiers chiffrés contre rançon : de quoi s'agit-il et quelle parade ?", "Ransomware : sauvegardes hors ligne et mises à jour", ["Hameçonnage : MFA", "DoS : pare-feu", "Injection : requêtes préparées"], "La sauvegarde hors ligne permet de restaurer sans payer.");
  qcm("cyber", "c5", "Laquelle n'est PAS une bonne pratique de mot de passe ?", "Le réutiliser sur plusieurs services", ["12 caractères ou plus", "Un mot de passe unique par service", "Un coffre-fort + authentification multifacteur"], "Bonnes pratiques ANSSI : long, unique, coffre-fort, MFA.");
  qcm("cyber", "c6", "Que signifie la règle de sauvegarde 3-2-1 ?", "3 copies, sur 2 supports, dont 1 hors site", ["3 serveurs, 2 pare-feu, 1 VLAN", "3 mots de passe, 2 jours, 1 mois", "3 heures, 2 minutes, 1 seconde"], "Sauvegardes datées et conservées à part.");
  qcm("cyber", "c7", "Qu'est-ce que le principe de moindre privilège ?", "Chaque compte n'a que les droits strictement nécessaires", ["Tout le monde est administrateur", "Un seul mot de passe pour tous", "Désactiver les mises à jour"], "Moindre privilège + mises à jour + sauvegardes 3-2-1.");
  qcm("cyber", "c8", "Le serveur est saturé de requêtes : quelle menace et quelle parade ?", "Déni de service : pare-feu, filtrage", ["Ransomware : sauvegardes", "Hameçonnage : sensibilisation", "Injection SQL : requêtes préparées"], "Déni de service = saturation du serveur.");

  /* ───────── 7 · Architecture ───────── */
  qcm("archi", "a1", "🛡️ Sur le schéma du pare-feu ASA, inside = 100 et outside = 0. Quel est le niveau de la zone DMZ ?", "50 (entre inside 100 et outside 0)", ["100", "0", "10"], "inside 100 · DMZ 50 · outside 0. Haut → bas : autorisé. Bas → haut : bloqué sauf règle.", { src: "2026" });
  qcm("archi", "a2", "Où placer un serveur API accessible depuis Internet ?", "Dans la DMZ", ["Dans le réseau interne (inside) sans filtrage", "Directement sur outside", "Sur le poste du technicien"], "DMZ : serveurs exposés isolés du LAN interne.");
  qcm("archi", "a3", "Sur le plan, la liaison entre le bâtiment PGR et l'AP2 fait environ 185 m. Quelle liaison est possible ?", "Fibre (multimode jusqu'à 300 m ou monomode)", ["RJ45 (100 m max)", "Wi-Fi (100 m max)", "Aucune"], "Seules les fibres dépassent 185 m. ⚠ distance mesurée avec l'échelle, à ± 10 m près : la conclusion ne change pas.", { src: "2026" });
  qcm("archi", "a4", "Quelle est la distance maximale d'un câble RJ45 ?", "100 m", ["30 m", "300 m", "plusieurs km"], "RJ45 : 100 m. Fibre multimode : 300 m. Monomode : plusieurs km.");
  qcm("archi", "a5", "Un trunk sert à…", "Transporter plusieurs VLAN sur un même lien", ["Isoler un seul poste", "Amplifier le Wi-Fi", "Chiffrer les données"], "VLAN = réseau séparé logiquement. Trunk = plusieurs VLAN sur un lien.");
  qcm("archi", "a6", "Pourquoi ne pas exposer la base de données directement à Internet ?", "Elle doit rester inaccessible de l'extérieur : seule l'API la contacte", ["Elle serait plus lente", "Elle coûte plus cher", "Les VLAN l'interdisent"], "API dans la DMZ ; BDD dans le réseau interne (ou DMZ séparée).");
  num("archi", "a7", "Sur le plan, la barre d'échelle de 100 m mesure 116 px et la liaison PGR–AP2 mesure 215 px. Quelle est la longueur réelle de la liaison (en m, arrondie au mètre) ?", 185, "m", "215 ÷ 116 × 100 ≈ 185 m.", { tolAbs: 3, src: "2026" });

  /* ───────── 8 · IPv4 ───────── */
  num("ipv4", "i1", "Combien d'hôtes utilisables dans un réseau /26 ?", 62, "hôtes", "h = 32 − 26 = 6 → 2⁶ − 2 = 62.");
  txt("ipv4", "i2", "Écris le masque /27 en décimal pointé.", "255.255.255.224", { accept: ["255.255.255.224"] }, "/27 → 3 bits d'hôtes empruntés dans le dernier octet : 224.");
  num("ipv4", "i3", "Découper 192.168.20.0/24 en 4 sous-réseaux égaux : quel nouveau préfixe /n ? (donne n)", 26, "", "4 = 2² → 2 bits empruntés → /26 (masque .192, 62 hôtes).");
  txt("ipv4", "i4", "Hôte 192.168.20.77/26 : quelle adresse réseau ?", "192.168.20.64", { accept: ["192.168.20.64"] }, "Pas de 64 : 77 est dans le bloc 64–127.");
  txt("ipv4", "i5", "Hôte 192.168.20.77/26 : quelle adresse de broadcast ?", "192.168.20.127", { accept: ["192.168.20.127"] }, "Broadcast = 64 + 64 − 1 = 127. Plage utilisable : .65 à .126.");
  qcm("ipv4", "i6", "25 machines à connecter. Quel masque minimal ?", "/27 (30 hôtes)", ["/28 (14 hôtes)", "/29 (6 hôtes)", "/30 (2 hôtes)"], "2^h − 2 ≥ 25 → h = 5 → /27 = 255.255.255.224 (30 hôtes). /28 n'en offre que 14.");
  num("ipv4", "i7", "Quel est le pas entre deux réseaux avec le masque 255.255.255.192 ?", 64, "adresses", "pas = 256 − 192 = 64.");
  num("ipv4", "i8", "Combien d'hôtes utilisables dans un réseau /28 ?", 14, "hôtes", "2⁴ − 2 = 14.");
  qcm("ipv4", "i9", "Pourquoi retire-t-on 2 au nombre d'adresses d'un réseau ?", "Adresse réseau et adresse de broadcast non utilisables par des hôtes", ["Passerelle et DNS", "Deux adresses de secours", "Le masque et la route"], "hôtes = 2^h − 2.");

  /* ───────── 9 · Cisco ───────── */
  txt("cisco", "k1", "🖧 Passer en mode configuration globale (depuis le mode privilégié).", "configure terminal", { accept: ["configure terminal", "conf t", "config t", "configure t"] }, "enable → configure terminal. Le prompt devient Switch(config)#.");
  txt("cisco", "k2", "Créer le VLAN 30.", "vlan 30", { accept: ["vlan 30"] }, "En mode config : vlan 30, puis name Stands.");
  txt("cisco", "k3", "Dans la configuration du VLAN 30, le nommer « Stands ».", "name Stands", { accept: ["name stands"] }, "name Stands.");
  txt("cisco", "k4", "Sur l'interface fa0/5, la déclarer en port d'accès.", "switchport mode access", { accept: ["switchport mode access"] }, "Port d'accès = un seul VLAN.");
  txt("cisco", "k5", "Toujours sur fa0/5, l'affecter au VLAN 30.", "switchport access vlan 30", { accept: ["switchport access vlan 30"] }, "switchport access vlan 30.");
  txt("cisco", "k6", "Mettre l'interface gi0/1 en trunk.", "switchport mode trunk", { accept: ["switchport mode trunk"] }, "Trunk : plusieurs VLAN sur un lien.");
  txt("cisco", "k7", "Vérifier les VLAN et les ports associés.", "show vlan brief", { accept: ["show vlan brief", "show vlan", "sh vlan brief", "sh vlan"] }, "show vlan brief.");
  txt("cisco", "k8", "Sauvegarder la configuration (une commande).", "write memory", { accept: ["write memory", "wr", "write", "copy running-config startup-config", "copy run start"] }, "write memory enregistre la configuration courante.");
  qcm("cisco", "k9", "Le prompt affiche Switch(config-if)#. Dans quel mode es-tu ?", "Configuration d'interface", ["Mode utilisateur", "Mode privilégié", "Configuration globale"], "Switch> utilisateur · Switch# privilégié · Switch(config)# global · Switch(config-if)# interface.");
  ord("cisco", "k10", "Remets dans l'ordre : mettre fa0/5 dans le VLAN 30 « Stands ».", ["enable", "configure terminal", "vlan 30", "name Stands", "interface fa0/5", "switchport access vlan 30"], "On crée le VLAN avant d'y rattacher le port.");

  /* ───────── 10 · SQL / BD ───────── */
  txt("sql", "s1", "🗃️ Table stands(id, event_id, label…). Donne le label de tous les stands de l'évènement d'id 2.", "SELECT label FROM stands WHERE event_id = 2;", { must: ["select\\s+label\\s+from\\s+stands", "where\\s+event_id\\s*=\\s*2"] }, "SELECT label FROM stands WHERE event_id = 2;", { src: "2026" });
  txt("sql", "s2", "Passe le statut du bracelet de nfc_uid '04A1B2C3' à 'bloqué'. (table bracelets)", "UPDATE bracelets SET status = 'bloqué' WHERE nfc_uid = '04A1B2C3';", { must: ["^update\\s+bracelets\\s+set\\s+status\\s*=\\s*'bloqu[ée]'", "where\\s+nfc_uid\\s*=\\s*'04a1b2c3'"] }, "Sans WHERE, tous les bracelets seraient bloqués !", { src: "2026" });
  txt("sql", "s3", "Affiche le solde (current_balance) des bracelets de l'utilisateur dont l'email est a@b.fr. Tables : bracelets(user_id…), users(id, email…).", "SELECT bracelets.current_balance FROM bracelets JOIN users ON bracelets.user_id = users.id WHERE users.email = 'a@b.fr';", { must: ["select\\s+.*current_balance", "join\\s+users", "(bracelets\\.)?user_id\\s*=\\s*users\\.id|users\\.id\\s*=\\s*(bracelets\\.)?user_id", "email\\s*=\\s*'a@b\\.fr'"] }, "Jointure : bracelets.user_id (clé étrangère) = users.id (clé primaire).", { src: "2026", hint: "JOIN … ON clé_étrangère = id" });
  qcm("sql", "s4", "DELETE FROM bracelets; (sans WHERE). Que se passe-t-il ?", "Toutes les lignes sont supprimées", ["Rien", "Une seule ligne", "Une erreur de syntaxe"], "Pas de WHERE = toutes les lignes touchées.");
  qcm("sql", "s5", "Champ « adresse » = « 12 rue X 69000 Lyon ». Quelle règle est violée ?", "La 1re forme normale (valeurs non atomiques)", ["La 3e forme normale", "L'intégrité référentielle", "La clé primaire"], "Séparer en adresse, code_postal, ville.");
  qcm("sql", "s6", "Pour un INSERT dans une table dont l'id est auto-incrémenté, que fais-tu de l'id ?", "Je ne le renseigne pas : la base le génère", ["Je mets toujours 0", "Je le saisis à la main", "Je le mets entre apostrophes"], "Clé auto-incrémentée non renseignée.");
  qcm("sql", "s7", "Une clé étrangère (FK), c'est…", "Une colonne qui référence la clé primaire d'une autre table", ["Une clé primaire dupliquée", "Un index de tri", "Un mot de passe haché"], "Ex. bracelets.user_id référence users.id.");
  qcm("sql", "s8", "Quels départements sont insérés ?  INSERT 11; SAVEPOINT p; INSERT 12; INSERT 13; ROLLBACK TO p; INSERT 14; INSERT 15; COMMIT;", "11, 14 et 15", ["11, 12, 13, 14, 15", "14 et 15 seulement", "Aucun"], "ROLLBACK TO p annule 12 et 13 (après le point), pas le 11.", { src: "drive" });
  qcm("sql", "s9", "INSERT 3; INSERT 4; ROLLBACK;  Que contient la table ?", "Ni 3 ni 4", ["3 et 4", "Seulement 3", "Seulement 4"], "ROLLBACK annule toute la transaction.", { src: "drive" });
  qcm("sql", "s10", "Que fait un LEFT JOIN entre categorie et produit ?", "Garde toutes les catégories, même sans produit", ["Garde uniquement les catégories avec produits", "Supprime les doublons", "Trie par catégorie"], "LEFT JOIN : toutes les lignes de gauche, NULL à droite si pas de correspondance.", { src: "drive" });
  txt("sql", "s11", "Employés (employeid, nom, prenom) sans supérieur hiérarchique (colonne superieurhierarchique).", "SELECT employeid, nom, prenom FROM employe WHERE superieurhierarchique IS NULL;", { must: ["select\\s+.*from\\s+employe", "where\\s+superieurhierarchique\\s+is\\s+null"] }, "Comparer à NULL : IS NULL (et non = NULL).", { src: "drive" });
  qcm("sql", "s12", "Quelle différence entre WHERE et HAVING ?", "WHERE filtre les lignes avant GROUP BY, HAVING filtre les groupes après", ["Aucune", "HAVING est réservé aux textes", "WHERE s'utilise seulement avec JOIN"], "HAVING SUM(...) > 100 filtre sur un agrégat.", { src: "drive" });
  txt("sql", "s13", "Compte le nombre de produits hors catalogue (table produit, booléen horscatalogue).", "SELECT COUNT(*) FROM produit WHERE horscatalogue = true;", { must: ["select\\s+count\\s*\\(", "from\\s+produit", "where\\s+horscatalogue\\s*(=\\s*true|is\\s+true)?"] }, "COUNT(*) + WHERE.", { src: "drive" });
  qcm("sql", "s14", "Comment trouver les produits jamais commandés ?", "WHERE produitid NOT IN (SELECT produitid FROM lignescommande)", ["WHERE produitid IN (SELECT produitid FROM lignescommande)", "GROUP BY produitid", "ORDER BY produitid"], "Aussi possible : LEFT JOIN … WHERE lignes.produitid IS NULL, ou EXCEPT.", { src: "drive" });
  qcm("sql", "s15", "Dans le code, comment éviter l'injection SQL pour supprimer un chien par id ?", "Un paramètre : delete from chiens where idchien = @id", ["Concaténer : \"… where idchien =\" + id", "Mettre la requête en majuscules", "Changer de base de données"], "La concaténation ouvre la faille d'injection SQL.", { src: "drive" });
  txt("sql", "s16", "Prix moyen des produits par catégorie : complète « SELECT C.NomCategorie, ___(P.PrixUnitaire) FROM … GROUP BY C.NomCategorie ». Quelle fonction ?", "AVG", { accept: ["avg", "avg()", "avg(p.prixunitaire)"] }, "AVG = moyenne. Avec un agrégat, toutes les autres colonnes du SELECT vont dans le GROUP BY.", { src: "drive" });

  /* ───────── 11 · Sauvegarde ───────── */
  txt("sauvegarde", "b1", "💾 Écris la ligne cron qui lance /opt/save.sh tous les jours à 3 h 15.", "15 3 * * * /opt/save.sh", { must: ["^15 3 \\* \\* \\* /opt/save\\.sh$"] }, "minute heure jour mois jour_semaine → 15 3 * * *.", { src: "2025" });
  txt("sauvegarde", "b2", "Même script /opt/save.sh, du lundi au vendredi à 22 h.", "0 22 * * 1-5 /opt/save.sh", { must: ["^0 22 \\* \\* 1-5 /opt/save\\.sh$"] }, "Jours de la semaine : 1-5 = lundi à vendredi.");
  txt("sauvegarde", "b3", "Sauvegarde la base « cashless » dans le fichier cashless.sql avec mysqldump (utilisateur root, mot de passe demandé).", "mysqldump -u root -p cashless > cashless.sql", { must: ["^mysqldump\\s+-u\\s*root\\s+-p\\s*cashless\\s*>\\s*cashless\\.sql$"] }, "mysqldump -u root -p cashless > cashless.sql");
  qcm("sauvegarde", "b4", "Pourquoi la réplication maître/esclave ne remplace-t-elle pas une sauvegarde ?", "Une erreur ou suppression sur le maître est répliquée aussitôt", ["Elle est trop lente", "Elle ne copie que les nouvelles tables", "Elle chiffre les données"], "Il faut des sauvegardes datées, conservées à part.");
  qcm("sauvegarde", "b5", "Dans l'ordre, quels sont les champs d'une ligne cron ?", "minute, heure, jour du mois, mois, jour de la semaine", ["heure, minute, jour, mois, année", "jour, mois, heure, minute, seconde", "seconde, minute, heure, jour, mois"], "La minute vient AVANT l'heure.");
  qcm("sauvegarde", "b6", "Que signifie « 30 6 * * 1 » ?", "Tous les lundis à 6 h 30", ["Tous les jours à 30 h 6", "Le 6 du mois à 1 h 30", "Le 30 juin"], "minute 30, heure 6, jour de semaine 1 = lundi.");

  /* ───────── 12 · RGPD ───────── */
  num("rgpd", "r1", "Une violation de données est détectée. Sous combien d'heures prévenir la CNIL (art. 33) ?", 72, "h", "Art. 33 : 72 h.");
  qcm("rgpd", "r2", "Quand faut-il prévenir les personnes concernées (art. 34) ?", "Quand la violation présente un risque élevé pour leurs droits", ["Toujours, immédiatement", "Jamais", "Seulement si la CNIL le demande"], "Pas nécessaire si les données sont chiffrées.");
  qcm("rgpd", "r3", "Laquelle n'est PAS un droit RGPD des personnes ?", "Le droit de modifier le code source du site", ["Droit d'accès", "Droit de rectification", "Droit à l'effacement"], "Droits : accès, rectification, effacement, opposition (+ limitation, portabilité).");
  qcm("rgpd", "r4", "Le principe de minimisation, c'est…", "Ne collecter que les données strictement nécessaires", ["Garder les données le plus longtemps possible", "Chiffrer toutes les données", "Les copier sur deux serveurs"], "Minimisation · finalité · durée limitée · exactitude · sécurité.");
  qcm("rgpd", "r5", "🚨 Un site perd les emails (sans mots de passe) de 200 clients. Quel article impose de prévenir la CNIL ?", "L'article 33 (72 h)", ["L'article 34", "L'article 12", "Aucun"], "Art. 33 : CNIL sous 72 h. Art. 34 : personnes concernées si risque élevé. ⚠ évaluer le risque est une analyse personnelle : à valider avec ton professeur.");

  /* ───────── 13 · Tests ───────── */
  qcm("tests", "j1", "Dans assertEquals(a, b), que met-on en premier ?", "La valeur attendue", ["La valeur obtenue", "Le nom du test", "Le message d'erreur"], "assertEquals(valeur attendue, résultat obtenu).");
  qcm("tests", "j2", "Fiche de recette : 4 tests OK sur 5, le dernier est NOK. Le module est-il validé ?", "Non : corriger puis refaire la recette", ["Oui à 80 %", "Oui si le dernier est mineur", "Ça dépend du client uniquement"], "Un seul NOK ⇒ module non validé.");
  txt("tests", "j3", "Écris le test JUnit de definirQuantite(int) sachant que 33 cL doivent donner 132 impulsions (objet : debitMetre).", "assertEquals(132.0, debitMetre.definirQuantite(33), 0.001);", { must: ["assertequals\\s*\\(\\s*132", "definirquantite\\s*\\(\\s*33\\s*\\)"] }, "L'attendu d'abord. ⚠ le nom exact de la méthode et la tolérance sont à adapter à ton sujet.", { src: "2026" });
  num("tests", "j4", "33 cL à 2,5 cm³ par impulsion : combien d'impulsions ?", 132, "impulsions", "33 cL = 330 cm³ ; 330 ÷ 2,5 = 132.");
  qcm("tests", "j5", "Quelles colonnes dans une fiche de recette ?", "Entrée · Attendu · Obtenu · Verdict", ["Nom · Prénom · Date", "Bug · Priorité · Auteur", "Classe · Méthode · Visibilité"], "Verdict : OK ou NOK.");
  qcm("tests", "j6", "À quoi sert une méthode taguée [AssemblyInitialize] dans un projet de tests ?", "Réinitialiser la base de test avant l'exécution de la série", ["Corriger automatiquement les bugs", "Supprimer les tests qui échouent", "Compiler le projet"], "Chaque lancement repart d'une base propre : les tests ne s'influencent pas.", { src: "drive" });
  qcm("tests", "j7", "Un test unitaire vérifie…", "Une petite unité de code (une méthode) de façon isolée", ["Tout le réseau", "L'interface utilisateur uniquement", "La charge du serveur"], "Unité = méthode / classe, avec valeur attendue et résultat obtenu.");

  /* ───────── 14-15 · Boucle, RS485 ───────── */
  num("boucle", "l1", "🌀 Boucle de 6 m × 2,5 m. Calcule le périmètre U = 2 × (L + l).", 17, "m", "U = 2 × (6 + 2,5) = 17 m.", { src: "2025" });
  num("boucle", "l2", "U = 17 m → N = 3 spires. Calcule L = U × (N² + N) en µH.", 204, "µH", "L = 17 × (9 + 3) = 204 µH ∈ [80 ; 300] ✔", { src: "2025" });
  qcm("boucle", "l3", "L = 204 µH est-elle dans la plage optimale ?", "Oui : 80 µH ≤ 204 µH ≤ 300 µH", ["Non : trop faible", "Non : trop élevée", "On ne peut pas savoir"], "Plage optimale : 80 – 300 µH.");
  num("rs485", "p1", "Calcule la durée d'un bit à 9600 bauds (en µs, arrondi).", 104, "µs", "Tbit = 1 / 9600 ≈ 104 µs.", { tolAbs: 1 });
  qcm("rs485", "p2", "Pourquoi une liaison différentielle résiste-t-elle mieux au bruit ?", "Le bruit s'ajoute pareil sur A et B : la différence VA − VB l'annule", ["Elle est plus rapide", "Elle utilise plus de tension", "Elle est chiffrée"], "uAB = VA − VB.");
  qcm("rs485", "p3", "Quelle plage valide 9600 bauds à ± 5 % ?", "de 9120 à 10 080 bit/s", ["de 9000 à 10 000 bit/s", "de 9500 à 9700 bit/s", "de 8600 à 10 600 bit/s"], "9600 × 0,95 = 9120 ; 9600 × 1,05 = 10 080.");
  num("rs485", "p4", "Mesure la durée de la trame sur l'oscillogramme (4 octets de 8 bits + start + stop). Quel est le débit en bit/s ?", 9524, "bit/s", "Durée ≈ 8,4 div × 0,5 ms = 4,2 ms ; Nt = 4 × 10 = 40 bits ; D = 40 / 4,2·10⁻³ ≈ 9524 bit/s → dans la plage ✔.", { tol: 0.03, hint: "durée = nombre de divisions × base de temps" });

  /* ───────── 16 · Réflectométrie ───────── */
  qcm("reflecto", "q1", "📡 Observe l'écho sur l'oscillogramme : que penser du câble ?", "Circuit ouvert (ρ = +1)", ["Court-circuit", "Ligne adaptée", "Câble neuf"], "Même signe → circuit ouvert. Signe opposé → court-circuit. Pas d'écho → adaptée.", { src: "2025" });
  qcm("reflecto", "q2", "Quel écho avec un court-circuit ?", "Un écho de signe opposé", ["Un écho de même signe", "Aucun écho", "Un écho double"], "ρ = −1.");
  qcm("reflecto", "q3", "Quel écho avec une ligne bien adaptée ?", "Aucun écho", ["Un écho positif", "Un écho négatif", "Un écho double"], "ρ = 0.");
  num("reflecto", "q4", "Lis Δt (entre l'impulsion et l'écho) sur l'oscillogramme. Avec v = 2·10⁸ m/s, quelle est la distance au défaut ?", 50, "m", "d = v × Δt / 2 = 2·10⁸ × 500·10⁻⁹ / 2 = 50 m.");
  qcm("reflecto", "q5", "Pourquoi diviser par 2 en réflectométrie ?", "L'onde fait un aller-retour", ["La vitesse est divisée", "On mesure deux câbles", "C'est une convention"], "Δt correspond à 2 fois la distance.");

  /* ───────── 17 · Décibels ───────── */
  num("decibels", "d1", "📶 FSL à 868 MHz sur 1 km ? (en dB)", 91.2, "dB", "FSL = 32,45 + 20·log(868) + 20·log(1) = 32,45 + 58,77 + 0 ≈ 91,2 dB.", { tolAbs: 0.3 });
  num("decibels", "d2", "Convertis 0,1 mW en dBm.", -10, "dBm", "10·log(0,1) = −10 dBm.", { tolAbs: 0.2 });
  num("decibels", "d3", "Convertis 100 mW en dBm.", 20, "dBm", "10·log(100) = 20 dBm.", { tolAbs: 0.2 });
  qcm("decibels", "d4", "Peut-on additionner 20 dBm et 10 dBm ?", "Non : ce sont des puissances, on ne les additionne pas", ["Oui : 30 dBm", "Oui : 200 dBm", "Seulement en Wi-Fi"], "dBm + dB = dBm (20 dBm + 3 dB = 23 dBm).");
  num("decibels", "d5", "Un point d'accès émet 20 dBm, PIRE maximale 30 dBm. Gain d'antenne maximal ?", 10, "dBi", "20 + G ≤ 30 → G ≤ 10 dBi.", { tolAbs: 0.1 });
  num("decibels", "d6", "Pe = 14 dBm, Ge = 3 dBi, Gr = 2 dBi, FSL = 91,2 dB. Calcule Pr.", -72.2, "dBm", "Pr = 14 + 3 + 2 − 91,2 = −72,2 dBm.", { tolAbs: 0.3 });
  qcm("decibels", "d7", "Sensibilité −137 dBm, marge 10 dB, Pr = −72,2 dBm : liaison possible ?", "Oui : −72,2 ≥ −127 dBm", ["Non : Pr est trop grande", "Non : −72 < −137", "On ne peut pas conclure"], "Liaison OK si Pr ≥ sensibilité + marge = −127 dBm.");
  qcm("decibels", "d8", "Quelle est la bonne formule de la puissance reçue ?", "Pr = Pe + Ge + Gr − FSL", ["Pr = Pe − Ge − Gr + FSL", "Pr = Pe × Ge × Gr", "Pr = FSL − Pe"], "Les dB s'additionnent ; l'atténuation se soustrait.");

  /* ───────── 18 · Débitmètre ───────── */
  num("debitmetre", "e1", "🍺 Un verre de 40 cL, 2,5 cm³ par impulsion. Combien d'impulsions ?", 160, "impulsions", "40 cL = 400 cm³ ; 400 ÷ 2,5 = 160.", { src: "2026" });
  num("debitmetre", "e2", "Lis l'intervalle entre deux impulsions sur l'oscillogramme. Quelle est leur fréquence ?", 50, "Hz", "f = 1 / 0,020 = 50 Hz.");
  num("debitmetre", "e3", "f = 50 Hz et 2,5 cm³ par impulsion. Débit en cm³/s ?", 125, "cm³/s", "Q = 50 × 2,5 = 125 cm³/s.");
  num("debitmetre", "e4", "125 cm³/s en L/h ?", 450, "L/h", "125 × 3600 / 1000 = 450 L/h.");
  num("debitmetre", "e5", "À 125 cm³/s, combien de secondes pour remplir 40 cL ?", 3.2, "s", "400 ÷ 125 = 3,2 s.", { tol: 0.02 });

  /* ───────── 19 · Pont / CAN ───────── */
  num("mesure", "f1", "⚖️ Sur le schéma du pont, calcule ΔU = E × ΔR / R0 en mV.", 5, "mV", "ΔU = 5 × 0,35 / 350 = 5 mV.");
  num("mesure", "f2", "ΔU = 5 mV amplifié par un gain de 100. Tension en sortie (V) ?", 0.5, "V", "5 mV × 100 = 0,5 V.");
  num("mesure", "f3", "CAN 12 bits, pleine échelle 3,3 V. Quantum en mV ?", 0.806, "mV", "q = 3,3 / 2¹² = 3,3 / 4096 ≈ 0,806 mV.", { tol: 0.01 });
  num("mesure", "f4", "Même CAN : valeur numérique pour 1,65 V ?", 2048, "", "N = 1,65 / q = 2048 (la moitié de 4096).");
  qcm("mesure", "f5", "Pourquoi choisir un CAN avec plus de bits ?", "Le quantum est plus petit : meilleure résolution", ["Il consomme moins", "Il va plus vite", "Il amplifie le signal"], "q = U_PE / 2ⁿ.");
  ord("mesure", "f6", "Remets la chaîne de mesure dans l'ordre.", ["Jauges de contrainte", "Pont de Wheatstone", "Amplificateur", "CAN"], "Jauges → pont → amplificateur (×gain) → CAN.");

  /* ───────── 20 · NFC ───────── */
  num("nfc", "n1", "📲 TB = 9,4 µs. Quel débit en kbit/s ?", 106, "kbit/s", "D = 1 / 9,4·10⁻⁶ ≈ 106 kbit/s (100 si TB = 10 µs).", { tol: 0.06, src: "2026" });
  qcm("nfc", "n2", "Quelle est la fréquence de la porteuse NFC (ISO 14443) ?", "13,56 MHz", ["125 kHz", "868 MHz", "2,4 GHz"], "13,5 MHz + 0,6 × 0,1 MHz = 13,56 MHz ✔.");
  txt("nfc", "n3", "REQA = 0100110. Quelle valeur hexadécimale ? (2 chiffres)", "26", { accept: ["26", "0x26"] }, "0010 0110 = 0x26.");
  txt("nfc", "n4", "WUPA = 1010010. Quelle valeur hexadécimale ? (2 chiffres)", "52", { accept: ["52", "0x52"] }, "0101 0010 = 0x52.");
  qcm("nfc", "n5", "Codage Miller : à quoi ressemble un « 1 » ?", "Une pause au milieu du bit", ["Une pause au début", "Aucune pause", "Deux pauses"], "« 0 » après 0 : pause au début · « 0 » après 1 : aucune pause.");
  qcm("nfc", "n6", "Miller : un « 0 » qui suit un « 1 ».", "Aucune pause", ["Pause au milieu", "Pause au début", "Deux pauses"], "« 0 » après 1 : aucune pause.");
  qcm("nfc", "n7", "Miller : un « 0 » qui suit un « 0 ».", "Pause au début du bit", ["Pause au milieu", "Aucune pause", "Pause à la fin"], "« 0 » après 0 : pause au début.");

  qcm("nfc", "n8", "Lis le relevé : quelle suite de bits (b0 → b5) est transmise ?", "100110", ["101100", "011001", "110010"], "b0 : pause au milieu → 1 · b1 : aucune pause, il suit un 1 → 0 · b2 : pause au début, il suit un 0 → 0 · b3 et b4 : pause au milieu → 1 1 · b5 : aucune pause après un 1 → 0.");
  qcm("nfc", "n9", "Sur le spectre, quelle est la fréquence de la raie principale ?", "13,56 MHz", ["13,0 MHz", "13,5 MHz", "14,0 MHz"], "Centre 13,5 MHz ; la raie est à 0,6 division de plus, 1 division = 100 kHz : 13,5 + 0,06 = 13,56 MHz.");

  /* ───────── 21 · Pièges ───────── */
  num("pieges", "z1", "⚠️ Convertis 33 cL en cm³.", 330, "cm³", "× 10.");
  num("pieges", "z2", "Convertis 7,5 ms en secondes.", 0.0075, "s", "× 10⁻³ → 7,5·10⁻³ s.", { tol: 0.01 });
  num("pieges", "z3", "Convertis 310 ns en secondes (écriture scientifique acceptée : 3,1e-7).", 3.1e-7, "s", "× 10⁻⁹ → 3,1·10⁻⁷ s.", { tol: 0.01 });
  num("pieges", "z4", "Convertis 868 MHz en GHz.", 0.868, "GHz", "÷ 1000.", { tol: 0.01 });
  qcm("pieges", "z5", "Combien d'hôtes dans un réseau avec h bits d'hôtes ?", "2^h − 2", ["2^h", "2^h + 2", "h − 2"], "On retire l'adresse réseau et le broadcast.");
  qcm("pieges", "z6", "Quelle erreur classique en réflectométrie ?", "Oublier le ÷ 2 (aller-retour)", ["Utiliser des secondes", "Utiliser des mètres", "Mesurer en divisions"], "d = v × Δt / 2.");
})(typeof window !== "undefined" ? window : globalThis);
