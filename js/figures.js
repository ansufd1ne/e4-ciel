/* Figures SVG : les « documents » du sujet (diagrammes, schémas, oscillogrammes…) recréés pour pouvoir répondre.
   Chaque fonction renvoie { svg, cap }. Les valeurs lues sur les figures sont dessinées à l'échelle. */
(function (g) {
  const E4 = (g.E4 = g.E4 || {});
  const INK = "#1b2431", MUT = "#5b6678", BLUE = "#2f6fed", GRN = "#1f9d63", RED = "#d64550", AMB = "#d9791a", PAPER = "#ffffff", SOFT = "#eef2f8";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fr = (x) => String(x).replace(".", ",");

  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 13}" text-anchor="${o.a || "middle"}" fill="${o.f || INK}" font-weight="${o.w || 400}"${o.m ? ' font-family="ui-monospace,Menlo,monospace"' : ""}${o.i ? ' font-style="italic"' : ""}>${esc(s)}</text>`;
  const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r == null ? 6 : o.r}" fill="${o.fill || PAPER}" stroke="${o.stroke || INK}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || INK}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}${o.arrow ? ` marker-end="url(#${o.arrow === "open" ? "ahO" : "ahS"})"` : ""}/>`;
  const C = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill || PAPER}" stroke="${o.stroke || INK}" stroke-width="${o.sw || 1.5}"/>`;
  const wrap = (w, h, inner, label) =>
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif"><defs><marker id="ahS" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker><marker id="ahO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10" fill="none" stroke="${INK}" stroke-width="1.6"/></marker></defs>${inner}</svg>`;
  const fig = (w, h, inner, label, cap) => ({ svg: wrap(w, h, inner, label), cap });
  const actor = (x, y, name) =>
    `${C(x, y, 9)}${L(x, y + 9, x, y + 36)}${L(x - 14, y + 20, x + 14, y + 20)}${L(x, y + 36, x - 12, y + 56)}${L(x, y + 36, x + 12, y + 56)}${T(x, y + 74, name, { s: 12 })}`;

  /* ───────── UML ───────── */
  const classBox = (x, y, w, name, attrs, meths) => {
    const hh = 26, la = 18;
    const ha = attrs.length * la + 8, hm = meths.length * la + 8;
    let s = R(x, y, w, hh + ha + hm, { r: 3 }) + `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${SOFT}" stroke="${INK}" stroke-width="1.5"/>` + T(x + w / 2, y + 18, name, { w: 700 });
    s += L(x, y + hh + ha, x + w, y + hh + ha);
    attrs.forEach((a, i) => (s += T(x + 8, y + hh + 17 + i * la, a, { a: "start", s: 12, m: true })));
    meths.forEach((m, i) => (s += T(x + 8, y + hh + ha + 17 + i * la, m, { a: "start", s: 12, m: true })));
    return { s, h: hh + ha + hm };
  };

  const F = (E4.F = {});

  F.classIhm = () => {
    const a = classBox(10, 14, 168, "Ihm", ["−affichage : String"], ["+main()", "+demandeCycle()"]);
    const b = classBox(238, 14, 182, "Cycle", ["−cycleEnCours : boolean", "−volume : int"], ["+demandeDcy()", "+quantiteAtteinte()", "+setVolume(int)"]);
    const c = classBox(482, 14, 176, "CompteurImpulsion", ["−compteur : int", "−nombreTotal : int"], ["+setQuantite(int)"]);
    const inner = a.s + b.s + c.s + L(178, 70, 238, 70) + T(190, 62, "1", { s: 12 }) + T(226, 62, "1", { s: 12 }) +
      `<polygon points="420,70 432,62 444,70 432,78" fill="${INK}"/>` + L(444, 70, 482, 70) + T(470, 62, "1", { s: 12 }) + T(436, 94, "1", { s: 12 }) +
      T(334, 205, "◆ = composition", { s: 12, f: MUT });
    return fig(672, 215, inner, "Diagramme de classes : Ihm, Cycle, CompteurImpulsion", "Document 2.1 · Diagramme de classes partiel (+ public, − privé)");
  };
  F.classDebit = () => {
    const a = classBox(150, 14, 330, "DebitMetre", ["−volumeParImpulsion : double = 2,5"], ["+definirQuantite(int cL) : double", "+getNombreImpulsions() : int"]);
    return fig(630, 130, a.s, "Classe DebitMetre", "Document 13.1 · Classe à tester (2,5 cm³ par impulsion)");
  };

  F.useCase = (variant) => {
    const inner = R(150, 10, 410, 200, { r: 4, stroke: MUT }) + T(355, 30, "Système : Festival Cashless", { s: 12, f: MUT, w: 600 }) +
      actor(60, 70, "Festivalier") + L(80, 105, 205, 118) +
      `<ellipse cx="260" cy="118" rx="82" ry="30" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>` + T(260, 122, "Payer par bracelet", { s: 13 }) +
      (variant === "include"
        ? `<ellipse cx="470" cy="70" rx="72" ry="28" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>` + T(470, 74, "Vérifier le solde", { s: 13 }) +
          L(325, 98, 405, 78, { dash: "6 4", arrow: "open" }) + T(372, 80, "« ? »", { s: 14, w: 700, f: RED })
        : `<ellipse cx="470" cy="165" rx="82" ry="28" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>` + T(470, 169, "Recevoir un reçu par mail", { s: 12 }) +
          L(398, 150, 322, 133, { dash: "6 4", arrow: "open" }) + T(372, 152, "« ? »", { s: 14, w: 700, f: RED }));
    return fig(580, 225, inner, "Diagramme de cas d'utilisation", variant === "include" ? "Cas d'utilisation : toujours vérifier le solde à chaque paiement" : "Cas d'utilisation : le reçu par mail est facultatif");
  };

  F.sequence = () => {
    const xs = [90, 300, 510], names = ["Terminal Cashless", "Serveur API", "Base de données"];
    let s = "";
    xs.forEach((x, i) => (s += R(x - 70, 8, 140, 30, { fill: SOFT }) + T(x, 28, names[i], { w: 600, s: 12 }) + L(x, 38, x, 235, { dash: "4 4", stroke: MUT })));
    s += L(90, 80, 300, 80, { arrow: "solid" }) + T(195, 72, "demandeSolde()", { s: 12, m: true });
    s += L(300, 120, 510, 120, { arrow: "solid" }) + T(405, 112, "SELECT solde …", { s: 12, m: true });
    s += L(510, 160, 300, 160, { arrow: "open", dash: "6 4" }) + T(405, 152, "résultat", { s: 12, m: true });
    s += L(300, 200, 90, 200, { arrow: "open", dash: "6 4" }) + T(195, 192, "solde", { s: 12, m: true });
    return fig(600, 245, s, "Diagramme de séquence", "Diagramme de séquence (le temps descend)");
  };

  F.deployment = (card) => {
    const node = (x, st, name, art) => R(x, 52, 168, 104, { fill: SOFT }) + `<polygon points="${x},52 ${x + 10},42 ${x + 178},42 ${x + 168},52" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>` + `<polygon points="${x + 168},52 ${x + 178},42 ${x + 178},146 ${x + 168},156" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>` + T(x + 84, 76, st, { s: 12, f: MUT }) + T(x + 84, 95, name, { w: 700 }) + R(x + 22, 108, 124, 34, { r: 3 }) + T(x + 84, 129, art, { s: 12 });
    let s = node(10, "«device»", "Terminal Cashless", "App mobile") + node(224, "«server»", "Serveur APIs", "API REST") + node(438, "«server»", "Serveur BDD", "SGBDR SQL");
    s += L(178, 104, 224, 104) + L(392, 104, 438, 104);
    s += T(201, 170, "Wi-Fi / 5G", { s: 11 }) + T(201, 184, "(TLS 1.3)", { s: 11 }) + T(415, 170, "TCP/IP", { s: 11 });
    if (card) s += T(190, 118, "1..*", { a: "start", s: 11, w: 700, f: RED }) + T(222, 118, "1", { a: "end", s: 11, w: 700, f: RED });
    return fig(630, 200, s, "Diagramme de déploiement", "Document 4.1 · Diagramme de déploiement" + (card ? " (sept stands équipés chacun d'un terminal)" : ""));
  };

  F.ledPanel = () => {
    const w = 560, k = w / 192, mw = 32 * k, mh = 16 * k;
    const s = R(20, 40, w, mh, { fill: "#f6e9c8", r: 3 }) + R(20, 40, mw, mh, { fill: "#8fd3ff", r: 3 }) + T(20 + mw / 2, 40 + mh / 2 - 2, "1 module", { s: 12, w: 700 }) + T(20 + mw / 2, 40 + mh / 2 + 14, "32 × 16 pts", { s: 11 }) +
      L(20, 26, 20 + w, 26, { arrow: "open" }) + L(20 + w, 26, 20, 26, { arrow: "open" }) + T(20 + w / 2, 20, "largeur totale : 192 points", { s: 13, w: 600 }) +
      T(20 + w / 2, 40 + mh / 2 + 5, "afficheur (modules identiques)", { s: 13, f: MUT });
    return fig(600, 40 + mh + 20, s, "Afficheur à LED", "Schéma de l'afficheur : un module Adafruit fait 32 × 16 points");
  };

  F.pixels = () => {
    const C5 = ["01110", "10001", "10000", "10000", "10000", "10001", "01110"], O5 = ["01110", "10001", "10001", "10001", "10001", "10001", "01110"];
    let s = "";
    for (let r = 0; r < 7; r++) {
      const row = C5[r] + "0" + O5[r];
      for (let c = 0; c < row.length; c++) {
        const on = row[c] === "1", x = 30 + c * 36, y = 14 + r * 36;
        s += R(x, y, 32, 32, { r: 4, fill: on ? "#ffb224" : SOFT, stroke: on ? "#b97a00" : "#c9d1de", sw: 1 }) + T(x + 16, y + 21, row[c], { s: 14, f: on ? INK : "#9aa6b8", m: true });
      }
    }
    return fig(450, 276, s, "Matrice de pixels", "Début d'une matrice de pixels (1 = LED allumée) : les 2 premières lettres");
  };

  F.frameBus = () => {
    let s = T(300, 18, "Trame émise sur le bus", { s: 12, f: MUT }) +
      R(90, 28, 110, 36, { fill: "#d8e6ff" }) + T(145, 51, "Adresse", { w: 700 }) + R(200, 28, 130, 36, { fill: "#ffe7bf" }) + T(265, 51, "Commande", { w: 700 }) + R(330, 28, 130, 36, { fill: "#d9f3e4" }) + T(395, 51, "Donnée", { w: 700 }) +
      L(275, 64, 275, 100, { arrow: "solid" }) + L(30, 110, 570, 110, { sw: 3 }) + T(550, 100, "bus RS485", { s: 12, f: MUT });
    [110, 275, 440].forEach((x, i) => (s += L(x, 110, x, 146) + R(x - 56, 146, 112, 40, { fill: SOFT }) + T(x, 165, "Afficheur " + (i + 1), { w: 600, s: 13 }) + T(x, 180, "adresse " + (i + 1), { s: 11, f: MUT, m: true })));
    return fig(600, 200, s, "Bus RS485 et afficheurs", "Bus partagé : tous les afficheurs reçoivent la trame");
  };

  F.wsFrame = () => {
    const v = ["81", "87", "5a", "3c", "71", "0e", "21", "1e", "07", "2c", "60", "09", "0c"];
    const col = (i) => (i < 2 ? "#d8e6ff" : i < 6 ? "#ffe7bf" : "#d9f3e4");
    let s = T(20, 28, "Octet n°", { a: "start", s: 12, f: MUT }) + T(20, 62, "Valeur (hexa)", { a: "start", s: 12, f: MUT });
    v.forEach((h, i) => {
      const x = 118 + i * 42;
      s += T(x + 20, 28, i + 1, { s: 12, f: MUT }) + R(x, 40, 40, 32, { fill: col(i), r: 4, sw: 1.2 }) + T(x + 20, 62, h, { m: true, w: 700 });
    });
    s += R(118, 96, 12, 12, { fill: "#d8e6ff", r: 2 }) + T(136, 107, "octets 1-2 : en-tête", { a: "start", s: 11 }) + R(268, 96, 12, 12, { fill: "#ffe7bf", r: 2 }) + T(286, 107, "octets 3-6 : clé", { a: "start", s: 11 }) + R(410, 96, 12, 12, { fill: "#d9f3e4", r: 2 }) + T(428, 107, "octets 7-13 : payload masqué", { a: "start", s: 11 });
    return fig(680, 124, s, "Trame WebSocket cliente en hexadécimal", "Document 5.1 · Capture de la trame cliente (port 8080 du Raspberry Pi)");
  };

  F.login = () => {
    const s = R(120, 10, 320, 170, { r: 10, fill: SOFT }) + T(280, 38, "CISS – Connexion opérateur", { w: 700 }) +
      T(140, 66, "Email", { a: "start", s: 12, f: MUT }) + R(140, 72, 280, 28, { r: 6 }) + T(150, 91, "jean@ciss.com", { a: "start", s: 13 }) +
      T(140, 120, "Mot de passe", { a: "start", s: 12, f: MUT }) + R(140, 126, 280, 28, { r: 6 }) + T(150, 145, "• • • • • • •", { a: "start", s: 13 }) +
      R(335, 160, 85, 14, { r: 7, fill: BLUE, stroke: BLUE }) + T(377, 171, "Valider", { s: 11, f: "#fff", w: 700 }) +
      R(10, 196, 540, 30, { fill: "#101820", r: 6 }) + T(20, 216, "SELECT * FROM users WHERE email='…' AND pwd='…'", { a: "start", s: 13, f: "#9be7a0", m: true });
    return fig(560, 236, s, "Formulaire de connexion", "Document 6.1 · Formulaire et requête construite par le serveur");
  };

  /* ───────── Réseau ───────── */
  F.asa = (showDmz) => {
    const band = (y, h, name, lvl, fill, items) => R(150, y, 330, h, { fill, r: 8 }) + T(165, y + 22, name + (lvl === "" ? "" : "  ·  niveau " + lvl), { a: "start", w: 700, s: 13 }) + items;
    let s = band(10, 84, "inside", "100", "#e6f4ea", R(180, 44, 110, 36) + T(235, 67, "PC", { s: 13 }) + R(310, 44, 140, 36) + T(380, 67, "Switch 2", { s: 13 })) +
      band(106, 84, "DMZ", showDmz ? "50" : "?", "#fff3dc", T(315, 160, "zone à compléter", { s: 12, f: MUT, i: true })) +
      band(202, 84, "outside", "0", "#fde8ea", R(235, 236, 160, 36) + T(315, 259, "Internet", { s: 13 }));
    s += R(20, 100, 100, 100, { fill: "#d8e6ff" }) + T(70, 146, "Pare-feu", { w: 700 }) + T(70, 163, "ASA 5506", { s: 12 }) + L(120, 52, 150, 52) + L(120, 148, 150, 148) + L(120, 244, 150, 244);
    return fig(600, 300, s, "Architecture du pare-feu ASA à trois zones", "Document 7.2 · Pare-feu ASA 5506 : trois interfaces (inside, DMZ, outside)" + (showDmz ? "" : " — niveau de la DMZ à retrouver"));
  };
  F.asaItems = () => {
    const base = F.asa(true);
    const extra = R(495, 40, 100, 34, { fill: "#ffe7bf" }) + T(545, 62, "Serveur API", { s: 12, w: 600 }) + R(495, 84, 100, 34, { fill: "#ffe7bf" }) + T(545, 106, "Base de données", { s: 11, w: 600 }) + T(545, 134, "(à placer dans", { s: 11, f: MUT }) + T(545, 148, "la bonne zone)", { s: 11, f: MUT });
    return { svg: base.svg.replace("</svg>", extra + "</svg>").replace('viewBox="0 0 600 300"', 'viewBox="0 0 610 300"'), cap: "Où placer le serveur API (accessible depuis Internet) et la base de données ?" };
  };

  F.plan = (labelled) => {
    const x1 = 70, x2 = 285, y = 70;
    let s = R(x1 - 40, y - 34, 80, 68, { fill: "#dfe6f2", r: 4 }) + T(x1, y - 40, "Bâtiment PGR", { s: 12, w: 700 }) + C(x1, y, 5, { fill: INK }) +
      R(x2 - 40, y - 34, 80, 68, { fill: "#dfe6f2", r: 4 }) + T(x2, y - 40, "Point d'accès AP2", { s: 12, w: 700 }) + C(x2, y, 5, { fill: INK }) +
      L(x1 + 6, y, x2 - 6, y, { dash: "7 5", stroke: RED, arrow: "open" }) + T((x1 + x2) / 2, y - 8, labelled ? "≈ 185 m" : "215 px", { s: 12, f: RED, w: 600 });
    s += L(x1, 146, x1 + 116, 146, { sw: 3 }) + L(x1, 138, x1, 154) + L(x1 + 116, 138, x1 + 116, 154) + T(x1 + 58, 170, "100 m", { s: 12, w: 700 }) + T(x1 + 58, 184, "= 116 px", { s: 12, f: MUT });
    return fig(360, 196, s, "Plan du site à l'échelle", labelled ? "Document 7.1 · Plan du site : liaison entre le bâtiment PGR et le point d'accès AP2" : "Document 7.1 · Plan du site : la liaison PGR–AP2 mesure 215 px sur le plan ; la barre d'échelle (100 m) mesure 116 px");
  };

  F.trunk = () => {
    const cols = [BLUE, GRN, AMB], ids = [10, 20, 30];
    let s = "";
    ids.forEach((id, i) => { const y = 30 + i * 62; s += R(10, y, 96, 40, { fill: SOFT }) + T(58, y + 25, "PC VLAN " + id, { s: 12 }) + L(106, y + 20, 190, 100 + (i - 1) * 10, { stroke: cols[i], sw: 2.5 }); });
    s += R(190, 60, 120, 80, { fill: "#d8e6ff" }) + T(250, 96, "Switch", { w: 700 }) + T(250, 114, "SW1", { s: 12 }) + L(310, 100, 430, 100, { sw: 4 }) + T(370, 88, "un seul lien", { s: 12, f: MUT }) + T(370, 122, "VLAN 10 + 20 + 30", { s: 12, w: 600 }) + R(430, 70, 100, 60, { fill: "#ffe7bf" }) + T(480, 105, "Routeur", { w: 700 }) + T(370, 150, "mode du port ? ", { s: 13, f: RED, w: 700 });
    return fig(540, 210, s, "Lien portant plusieurs VLAN", "Un lien entre le commutateur et le routeur doit transporter plusieurs VLAN");
  };

  F.cisco = (o) => {
    o = o || { vlan: 30, name: "Stands", port: 5 };
    let s = R(10, 20, 110, 44, { fill: SOFT }) + T(65, 47, "PC Stand 1", { s: 13 }) + R(10, 100, 110, 44, { fill: SOFT }) + T(65, 127, "PC Stand 2", { s: 13 }) +
      R(230, 50, 130, 90, { fill: "#d8e6ff" }) + T(295, 88, "Switch SW1", { w: 700 }) + T(295, 106, "Cisco Catalyst", { s: 11, f: MUT }) +
      L(120, 42, 230, 72) + T(176, 46, "Fa0/" + o.port, { s: 12, f: BLUE, w: 700 }) + L(120, 122, 230, 118) + T(176, 138, "Fa0/" + (o.port + 1), { s: 12, f: BLUE, w: 700 }) +
      L(360, 95, 470, 95, { sw: 3 }) + T(415, 85, "Gi0/1", { s: 12, f: BLUE, w: 700 }) + R(470, 65, 100, 60, { fill: "#ffe7bf" }) + T(520, 100, "Routeur", { w: 700 }) +
      T(300, 176, `Les stands vont dans le VLAN ${o.vlan} « ${o.name} »`, { s: 12, w: 600 }) + T(300, 192, "Le lien Gi0/1 vers le routeur doit transporter plusieurs VLAN", { s: 12, f: MUT });
    return fig(590, 204, s, "Schéma du commutateur Cisco", "Document 9.1 · Schéma du réseau");
  };

  F.subnetNet = () => {
    let s = R(220, 14, 150, 50, { fill: "#ffe7bf" }) + T(295, 36, "Routeur", { w: 700 }) + T(295, 53, "192.168.20.0/24", { s: 12, m: true });
    ["Stands", "Technique", "Administration", "Invités"].forEach((n, i) => { const x = 14 + i * 142; s += L(295, 64, x + 60, 120) + R(x, 120, 120, 46, { fill: SOFT }) + T(x + 60, 148, n, { s: 12, w: 600 }); });
    s += T(295, 196, "4 services de taille identique : un sous-réseau chacun", { s: 12, f: MUT });
    return fig(590, 208, s, "Réseau à découper en 4 sous-réseaux", "Document 8.1 · Réseau à découper");
  };

  F.link = (o) => {
    const s = R(10, 40, 150, 90, { fill: SOFT }) + T(85, 66, "Capteur LoRa", { w: 700 }) + T(85, 88, `Pe = ${o.Pe} dBm`, { s: 12, m: true }) + T(85, 106, `Ge = ${o.Ge} dBi`, { s: 12, m: true }) +
      R(440, 40, 150, 90, { fill: SOFT }) + T(515, 66, "Passerelle", { w: 700 }) + T(515, 88, `Gr = ${o.Gr} dBi`, { s: 12, m: true }) + (o.sens != null ? T(515, 106, `S = ${o.sens} dBm`, { s: 12, m: true }) : "") +
      L(160, 85, 440, 85, { dash: "3 5", arrow: "open" }) + T(300, 70, o.d || "", { s: 12 }) + T(300, 104, "atténuation en espace libre", { s: 12, f: MUT }) + (o.fsl ? T(300, 122, "FSL = " + fr(o.fsl) + " dB", { s: 13, w: 700, f: RED, m: true }) : "") +
      (o.marge ? T(300, 160, `marge exigée : ${o.marge} dB`, { s: 12, f: MUT }) : "");
    return fig(600, 176, s, "Liaison radio", "Document 17.1 · Liaison radio (puissance émise, gains d'antennes, atténuation)");
  };

  /* ───────── Bases de données ───────── */
  const tbl = (x, y, w, name, cols) => {
    const hh = 24, lh = 19;
    let s = R(x, y, w, hh + cols.length * lh + 6, { r: 4 }) + `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${SOFT}" stroke="${INK}" stroke-width="1.5"/>` + T(x + w / 2, y + 17, name, { w: 700, s: 13 });
    cols.forEach((c, i) => {
      const nm = typeof c === "string" ? c : c[0], k = typeof c === "string" ? "" : c[1];
      s += T(x + 8, y + hh + 15 + i * lh, nm, { a: "start", s: 12, m: true }) + (k ? T(x + w - 8, y + hh + 15 + i * lh, k, { a: "end", s: 11, w: 700, f: k === "PK" ? AMB : BLUE }) : "");
    });
    return s;
  };
  F.dbFestival = () => {
    const s = tbl(10, 10, 176, "events", [["id", "PK"], "name", "date_start", "date_end", "location", "status"]) +
      tbl(10, 170, 176, "stands", [["id", "PK"], ["event_id", "FK"], "label", "kind", "is_autonomous"]) +
      tbl(236, 60, 196, "bracelets", [["id", "PK"], "nfc_uid", ["event_id", "FK"], ["user_id", "FK"], "status", "current_balance"]) +
      tbl(484, 60, 190, "users", [["id", "PK"], "lastname", "firstname", "email", "password_hash", "is_active"]) +
      L(186, 60, 236, 116) + T(196, 54, "1", { s: 12, w: 700 }) + T(222, 108, "n", { s: 12, w: 700 }) +
      L(484, 116, 432, 116) + T(472, 108, "1", { s: 12, w: 700 }) + T(444, 108, "n", { s: 12, w: 700 }) +
      L(98, 150, 98, 170) + T(110, 164, "n", { s: 12, w: 700 }) + T(86, 160, "1", { s: 12, w: 700 });
    return fig(690, 306, s, "Schéma de la base du festival", "Document 10.1 · Extrait du schéma (PK = clé primaire, FK = clé étrangère)");
  };
  F.dbEmploye = () => {
    const s = tbl(40, 10, 230, "employe", [["employeid", "PK"], "nom", "prenom", "fonction", ["superieurhierarchique", "FK"], "ville", "datenaissance"]) +
      `<path d="M270 100 H310 V50 H270" fill="none" stroke="${INK}" stroke-width="1.5" marker-end="url(#ahS)"/>` + T(360, 78, "→ employe.employeid", { s: 11, f: MUT, a: "middle" });
    return fig(560, 170, s, "Table employe", "Table employe (le supérieur hiérarchique est un autre employé ; NULL = aucun supérieur)");
  };
  F.dbCatalogue = () => {
    const s = tbl(10, 10, 190, "categorie", [["categorieid", "PK"], "nomcategorie"]) +
      tbl(250, 10, 200, "produit", [["produitid", "PK"], "nomproduit", "prixunitaire", "horscatalogue", ["categorieid", "FK"], ["fournisseurid", "FK"]]) +
      tbl(500, 10, 190, "lignescommande", [["commandeid", "FK"], ["produitid", "FK"], "quantite", "prixunitaire", "remise"]) +
      L(200, 40, 250, 40) + T(208, 34, "1", { s: 12, w: 700 }) + T(238, 34, "n", { s: 12, w: 700 }) + L(450, 40, 500, 40) + T(460, 34, "1", { s: 12, w: 700 }) + T(488, 34, "n", { s: 12, w: 700 });
    return fig(700, 170, s, "Schéma produits et commandes", "Extrait du schéma de la base (catégories, produits, lignes de commande)");
  };
  const grid = (x, y, title, heads, rows, ws, hi) => {
    let s = T(x, y - 6, title, { a: "start", w: 700, s: 13 }), cx = x;
    heads.forEach((h, i) => { s += `<rect x="${cx}" y="${y}" width="${ws[i]}" height="24" fill="${SOFT}" stroke="${INK}" stroke-width="1.2"/>` + T(cx + 8, y + 17, h, { a: "start", s: 12, w: 700, m: true }); cx += ws[i]; });
    rows.forEach((r, j) => { cx = x; r.forEach((c, i) => { s += `<rect x="${cx}" y="${y + 24 + j * 24}" width="${ws[i]}" height="24" fill="${hi && hi.includes(j) ? "#fff3dc" : PAPER}" stroke="${INK}" stroke-width="1"/>` + T(cx + 8, y + 41 + j * 24, c, { a: "start", s: 12, m: true }); cx += ws[i]; }); });
    return s;
  };
  F.dataCatProd = () => {
    const s = grid(10, 30, "categorie", ["categorieid", "nomcategorie"], [["1", "Boissons"], ["2", "Condiments"], ["3", "Desserts"]], [110, 130], []) +
      grid(300, 30, "produit", ["nomproduit", "categorieid"], [["Chai", "1"], ["Chang", "1"], ["Sirop", "2"]], [120, 110], []) ;
    return fig(560, 140, s, "Contenu des tables categorie et produit", "Contenu des tables : aucun produit n'est rattaché à la catégorie « Desserts »");
  };
  F.dataAdresse = () => {
    const s = grid(10, 30, "clients", ["id", "nom", "adresse"], [["7", "Dupont", "12 rue X 69000 Lyon"]], [50, 110, 260], []);
    return fig(450, 100, s, "Table clients", "Extrait de la table clients");
  };

  /* ───────── Physique ───────── */
  F.loop = (L_, l_) => {
    const w = 300, h = Math.max(70, Math.round((w * l_) / L_)), x = 80, y = 40;
    const s = R(x, y, w, h, { fill: "#fff7e6", dash: "8 5", sw: 2.5, r: 4 }) + T(x + w / 2, y + h / 2 + 4, "boucle au sol", { s: 13, f: MUT }) +
      L(x, y - 14, x + w, y - 14, { arrow: "open" }) + L(x + w, y - 14, x, y - 14, { arrow: "open" }) + T(x + w / 2, y - 20, fr(L_) + " m", { w: 700 }) +
      L(x - 16, y, x - 16, y + h, { arrow: "open" }) + L(x - 16, y + h, x - 16, y, { arrow: "open" }) + T(x - 24, y + h / 2 + 4, fr(l_) + " m", { w: 700, a: "end" });
    return fig(420, y + h + 24, s, "Boucle de détection vue de dessus", "Document 14.1 · Boucle de détection (vue de dessus) : " + fr(L_) + " m × " + fr(l_) + " m");
  };

  F.bridge = (o) => {
    const s = `<polygon points="260,24 360,110 260,196 160,110" fill="none" stroke="${INK}" stroke-width="2"/>` +
      R(193, 47, 44, 24, { fill: PAPER, r: 3 }) + T(215, 64, "R0", { s: 12, m: true }) + R(283, 47, 44, 24, { fill: PAPER, r: 3 }) + T(305, 64, "R0", { s: 12, m: true }) +
      R(193, 149, 44, 24, { fill: PAPER, r: 3 }) + T(215, 166, "R0", { s: 12, m: true }) + R(272, 149, 84, 24, { fill: "#ffe7bf", r: 3 }) + T(314, 166, "R0 + ΔR", { s: 12, m: true, w: 700 }) +
      `<path d="M260 24 H70 V196 H260" fill="none" stroke="${INK}" stroke-width="1.5"/>` + R(52, 98, 36, 24, { fill: PAPER, r: 4 }) + T(70, 115, "E", { w: 700 }) +
      L(160, 110, 360, 110, { dash: "5 4" }) + C(260, 110, 17) + T(260, 115, "ΔU", { s: 12, w: 700 }) + C(160, 110, 4, { fill: INK }) + C(360, 110, 4, { fill: INK }) +
      T(450, 70, "E = " + o.E + " V", { a: "start", m: true, s: 13 }) + T(450, 94, "R0 = " + o.R0 + " Ω", { a: "start", m: true, s: 13 }) + T(450, 118, "ΔR = " + fr(o.dR) + " Ω", { a: "start", m: true, s: 13 });
    return fig(600, 214, s, "Pont de Wheatstone", "Document 19.1 · Pont de jauges (une jauge varie de ΔR)");
  };

  /* Oscilloscope : grille 10 × 8, trace en divisions (x de gauche à droite, y vers le haut depuis le centre) */
  const scope = (traces, tb, vb, cap, label) => {
    const X0 = 20, Y0 = 20, W = 520, H = 320, dx = W / 10, dy = H / 8;
    let s = `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="8" fill="#08130d" stroke="#2a3a31" stroke-width="2"/>`;
    for (let i = 0; i <= 10; i++) s += `<line x1="${X0 + i * dx}" y1="${Y0}" x2="${X0 + i * dx}" y2="${Y0 + H}" stroke="${i === 5 ? "#3a6a4e" : "#1d3a2a"}" stroke-width="${i === 5 ? 1.3 : 1}"/>`;
    for (let j = 0; j <= 8; j++) s += `<line x1="${X0}" y1="${Y0 + j * dy}" x2="${X0 + W}" y2="${Y0 + j * dy}" stroke="${j === 4 ? "#3a6a4e" : "#1d3a2a"}" stroke-width="${j === 4 ? 1.3 : 1}"/>`;
    for (let i = 0; i < 50; i++) { const x = X0 + (i * W) / 50; s += `<line x1="${x}" y1="${Y0 + H / 2 - 3}" x2="${x}" y2="${Y0 + H / 2 + 3}" stroke="#3a6a4e"/>`; }
    traces.forEach((t) => {
      const pts = t.pts.map(([xd, yd]) => `${(X0 + xd * dx).toFixed(1)},${(Y0 + H / 2 - yd * dy).toFixed(1)}`).join(" ");
      s += `<polyline points="${pts}" fill="none" stroke="${t.color || "#ffd60a"}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    s += T(X0 + 10, Y0 + 16, "SIGLENT", { a: "start", s: 11, f: "#6fae88", w: 700 }) + T(X0 + 10, Y0 + H + 24, tb, { a: "start", s: 13, w: 700 }) + T(X0 + W - 10, Y0 + H + 24, vb, { a: "end", s: 13, w: 700, f: AMB }) + T(X0 + W / 2, Y0 + H + 24, "1 division = 1 carreau", { s: 11, f: MUT });
    return fig(560, 394, s, label || "Oscillogramme", cap);
  };
  const sq = (levels, x0, step, hi, lo) => {
    // levels : tableau de 0/1, un par bit, à partir de x0 (en divisions), largeur step
    const pts = [];
    levels.forEach((b, i) => { const y = b ? hi : lo, xa = x0 + i * step; if (i === 0) pts.push([xa, y]); else pts.push([xa, levels[i - 1] ? hi : lo], [xa, y]); });
    pts.push([x0 + levels.length * step, levels[levels.length - 1] ? hi : lo]);
    return pts;
  };

  F.scopePeriod = (k, calUs) => {
    const pts = [];
    for (let x = 0; x <= 10.001; x += 0.05) pts.push([x, 2.6 * Math.cos((2 * Math.PI * (x - 0.7)) / k)]);
    return scope([{ pts }], calUs + " µs/div", "1 V/div", "Document 14.2 · Oscillogramme de la tension de la boucle", "Tension de la boucle");
  };
  F.scopeFrame = (n, durDiv, tbLabel, cap) => {
    const bits = [];
    const patt = [1, 0, 1, 1, 0, 0, 1, 0];
    for (let b = 0; b < n; b++) { bits.push(0); for (let i = 0; i < 8; i++) bits.push(patt[(i + b * 3) % 8]); bits.push(1); }
    const step = durDiv / bits.length, x0 = 1;
    const pts = [[0, 2], [x0, 2]].concat(sq(bits, x0, step, 2, -2));
    pts.push([10, 2]);
    return scope([{ pts }], tbLabel, "5 V/div", cap, "Trame RS485 relevée à l'oscilloscope");
  };
  F.scopeEcho = (dtDiv, sign, tbLabel) => {
    const e = 1.6 * sign, x1 = 1, x2 = 1 + dtDiv, w = 0.5;
    const pts = [[0, 0], [x1, 0], [x1, 3], [x1 + w, 3], [x1 + w, 0], [x2, 0], [x2, e], [x2 + w, e], [x2 + w, 0], [10, 0]];
    return scope([{ pts }], tbLabel, "500 mV/div", "Document 16.1 · Oscillogramme de ue(t) : impulsion émise puis écho", "Réflectométrie : impulsion émise puis écho");
  };
  F.scopePulses = (dtDiv, tbLabel) => {
    const pts = [[0, -2]];
    for (let x = 1; x <= 9.5; x += dtDiv) pts.push([x, -2], [x, 1.5], [x + 0.14, 1.5], [x + 0.14, -2]);
    pts.push([10, -2]);
    return scope([{ pts }], tbLabel, "0,5 V/div", "Document 18.2 · Tension de sortie du débitmètre (une impulsion = 2,5 cm³)", "Impulsions du débitmètre");
  };
  F.spectrum = () => {
    const pts = [];
    for (let x = 0; x <= 10.001; x += 0.05) { const base = -3.4 + 0.18 * Math.sin(x * 9) + 0.1 * Math.sin(x * 23); const pk = 6.4 * Math.exp(-Math.pow((x - 5.6) / 0.07, 2)); pts.push([x, base + pk]); }
    return scope([{ pts, color: "#7be0ff" }], "100 kHz/div", "centre = 13,5 MHz", "Document 20.2 · Spectre du signal (centre 13,5 MHz, 1 division = 100 kHz)", "Spectre du signal");
  };

  F.miller = (bits, cap) => {
    const cw = 60, x0 = 30, yH = 50, yL = 100;
    let path = `M${x0} ${yH}`, s = "", prev = 0;
    bits.forEach((b, i) => {
      const x = x0 + i * cw;
      const pause = b === 1 ? "mid" : prev === 1 ? "none" : "start";
      s += L(x, 30, x, 130, { stroke: "#c4cbd8", dash: "3 4", sw: 1 }) + T(x + cw / 2, 150, "b" + i, { s: 12, f: MUT, m: true });
      if (pause === "start") path += ` L${x} ${yL} L${x + 14} ${yL} L${x + 14} ${yH} L${x + cw} ${yH}`;
      else if (pause === "mid") path += ` L${x + cw / 2 - 7} ${yH} L${x + cw / 2 - 7} ${yL} L${x + cw / 2 + 7} ${yL} L${x + cw / 2 + 7} ${yH} L${x + cw} ${yH}`;
      else path += ` L${x + cw} ${yH}`;
      prev = b;
    });
    s += L(x0 + bits.length * cw, 30, x0 + bits.length * cw, 130, { stroke: "#c4cbd8", dash: "3 4", sw: 1 }) + `<path d="${path}" fill="none" stroke="${BLUE}" stroke-width="3"/>`;
    return fig(x0 + bits.length * cw + 30, 168, s, "Relevé d'une transmission NFC", cap || "Document 20.1 · Relevé d'une transmission vers un tag : chaque creux est une pause (b0 est transmis en premier).");
  };

  /* Registre : figure d'une question fixe (par identifiant) ; une question aléatoire porte sa figure dans q.fig. */
  E4.FIGMAP = {
    u1: () => F.useCase("include"), u2: () => F.useCase("extend"),
    u4: () => F.classIhm(), u5: () => F.classIhm(), u7: () => F.sequence(), u8: () => F.classIhm(),
    u9: () => F.deployment(false), u11: () => F.deployment(true), u12: () => F.ledPanel(),
    t5: () => F.frameBus(), t7: () => F.pixels(),
    w3: () => F.wsFrame(), w7: () => F.wsFrame(),
    c1: () => F.login(),
    a1: () => F.asa(false), a2: () => F.asaItems(), a3: () => F.plan(true), a5: () => F.trunk(), a7: () => F.plan(false),
    i3: () => F.subnetNet(),
    k2: () => F.cisco(), k3: () => F.cisco(), k4: () => F.cisco(), k5: () => F.cisco(), k6: () => F.cisco(), k10: () => F.cisco(),
    s1: () => F.dbFestival(), s2: () => F.dbFestival(), s3: () => F.dbFestival(), s7: () => F.dbFestival(),
    s5: () => F.dataAdresse(), s10: () => F.dataCatProd(), s11: () => F.dbEmploye(),
    s13: () => F.dbCatalogue(), s14: () => F.dbCatalogue(), s16: () => F.dbCatalogue(),
    j3: () => F.classDebit(), j4: () => F.classDebit(),
    l1: () => F.loop(6, 2.5), l2: () => F.loop(6, 2.5), l3: () => F.loop(6, 2.5),
    p4: () => F.scopeFrame(4, 8.4, "0,5 ms/div", "Document 15.1 · Trame de 4 octets (start + 8 bits + stop) relevée à l'oscilloscope"),
    q1: () => F.scopeEcho(4, 1, "100 ns/div"), q4: () => F.scopeEcho(5, 1, "100 ns/div"),
    d6: () => F.link({ Pe: 14, Ge: 3, Gr: 2, fsl: 91.2, d: "1 km · 868 MHz" }),
    d7: () => F.link({ Pe: 14, Ge: 3, Gr: 2, fsl: 91.2, sens: -137, marge: 10, d: "1 km · 868 MHz" }),
    e2: () => F.scopePulses(2, "10 ms/div"),
    f1: () => F.bridge({ E: 5, R0: 350, dR: 0.35 }),
    n8: () => F.miller([1, 0, 0, 1, 1, 0], "Relevé d'une transmission vers un tag (b0 en premier). Règle : « 1 » = pause au milieu du bit ; « 0 » = pause au début si le bit précédent était « 0 », aucune pause s'il était « 1 »."),
    n9: () => F.spectrum(),
  };
  /* Renvoie { svg, cap } ou null */
  E4.figFor = (q) => {
    if (q.fig && q.fig.svg) return q.fig;
    const mk = E4.FIGMAP[q.id];
    return mk ? mk() : null;
  };
})(typeof window !== "undefined" ? window : globalThis);
