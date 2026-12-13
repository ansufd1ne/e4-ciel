/* Exercices à valeurs aléatoires : impossibles à apprendre par cœur, il faut refaire le calcul. */
(function (g) {
  const E4 = (g.E4 = g.E4 || {});

  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const hx = (n, w = 2) => n.toString(16).toUpperCase().padStart(w, "0");
  const bin8 = (n) => n.toString(2).padStart(8, "0").replace(/(\d{4})(\d{4})/, "$1 $2");
  const r2 = (x) => Math.round(x * 100) / 100;
  const fr = (x) => String(x).replace(".", ",");

  const GENS = (E4.GENERATORS = []);
  const gen = (id, topic, make) => GENS.push({ id, topic, make });

  /* ── Conversions et trames ── */
  gen("hex2dec", "trames", () => {
    const h = ri(1, 15), l = ri(0, 15), v = 16 * h + l;
    return { type: "num", q: `📟 Un afficheur reçoit l'octet 0x${hx(v)}. Convertis-le en décimal.`, answer: v, expl: `16 × ${h} + ${l} = ${v}  (${"0123456789ABCDEF"[h]} = ${h}).`, hint: "valeur = 16 × h + l (A=10 … F=15)" };
  });
  gen("dec2hex", "trames", () => {
    const v = ri(20, 250);
    return { type: "txt", q: `Convertis ${v} en hexadécimal (2 chiffres).`, sample: hx(v), accept: [hx(v), "0x" + hx(v)], expl: `${v} = 16 × ${Math.floor(v / 16)} + ${v % 16} → ${hx(v)}.`, hint: "Divise par 16 : le quotient et le reste sont les deux chiffres." };
  });
  gen("ascii", "trames", () => {
    const up = Math.random() < 0.6;
    const c = String.fromCharCode((up ? 65 : 97) + ri(0, 25));
    const code = c.charCodeAt(0);
    return { type: "txt", q: `Table ASCII : « A » = 0x41 et « a » = 0x61. Quel est le code hexa de « ${c} » ?`, sample: hx(code), accept: [hx(code), "0x" + hx(code)], expl: `« ${c} » = ${hx(code)} (${up ? "0x41" : "0x61"} + ${code - (up ? 65 : 97)}).`, hint: "Compte à partir de A (ou a) dans l'alphabet." };
  });
  gen("bin2hex", "trames", () => {
    const v = ri(16, 255);
    return { type: "txt", q: `L'octet reçu est ${bin8(v)}. Écris-le en hexadécimal (2 chiffres).`, sample: hx(v), accept: [hx(v), "0x" + hx(v)], expl: `${bin8(v).split(" ")[0]} = ${hx(v)[0]} et ${bin8(v).split(" ")[1]} = ${hx(v)[1]} → 0x${hx(v)}.`, hint: "Découpe en deux groupes de 4 bits." };
  });

  /* ── WebSocket ── */
  gen("xor", "websocket", () => {
    const raw = ri(0x30, 0x7a), key = ri(0x10, 0xef), masked = raw ^ key;
    return { type: "txt", q: `🔌 Trame WebSocket : octet masqué 0x${hx(masked)}, octet de clé 0x${hx(key)}. Quel est l'octet brut (hexa, 2 chiffres) ?`, sample: hx(raw), accept: [hx(raw), "0x" + hx(raw)], expl: `${bin8(masked)} ⊕ ${bin8(key)} = ${bin8(raw)} = 0x${hx(raw)}${raw >= 0x20 && raw < 0x7f ? " = « " + String.fromCharCode(raw) + " »" : ""}.`, hint: "XOR bit à bit : 1 si les deux bits sont différents." };
  });
  gen("wslen", "websocket", () => {
    const n = ri(2, 120), b = 0x80 | n;
    return { type: "num", q: `Dans une trame cliente, l'octet 2 vaut 0x${hx(b)}. Quelle est la longueur du payload (en octets) ?`, answer: n, unit: "octets", expl: `0x${hx(b)} = ${bin8(b)} : le bit 7 = 1 (masquage), les 7 autres bits = ${n}.`, hint: "Retire le bit 7 (soustrais 128)." };
  });

  /* ── IPv4 ── */
  gen("iphosts", "ipv4", () => {
    const n = ri(23, 30);
    return { type: "num", q: `Combien d'hôtes utilisables dans un réseau /${n} ?`, answer: Math.pow(2, 32 - n) - 2, unit: "hôtes", expl: `h = 32 − ${n} = ${32 - n} → 2^${32 - n} − 2 = ${Math.pow(2, 32 - n) - 2}.`, hint: "hôtes = 2^h − 2" };
  });
  gen("ipnet", "ipv4", () => {
    const n = pick([25, 26, 27, 28]), step = 256 >> (n - 24), d = ri(1, 254), net = Math.floor(d / step) * step, bc = net + step - 1;
    const mask = 256 - step, host = `192.168.${ri(1, 99)}.${d}`;
    const base = host.split(".").slice(0, 3).join(".");
    const kind = pick(["réseau", "broadcast", "première adresse utilisable"]);
    const ans = kind === "réseau" ? net : kind === "broadcast" ? bc : net + 1;
    return { type: "txt", q: `Hôte ${host}/${n} (masque 255.255.255.${mask}). Quelle est l'adresse ${kind} ?`, sample: `${base}.${ans}`, accept: [`${base}.${ans}`], expl: `Pas = 256 − ${mask} = ${step}. ${d} est dans le bloc ${net}–${bc}. Réseau ${base}.${net}, broadcast ${base}.${bc}.`, hint: "pas = 256 − dernier octet du masque" };
  });
  gen("ipmask", "ipv4", () => {
    const N = pick([10, 20, 25, 40, 50, 100, 120]);
    let h = 1;
    while (Math.pow(2, h) - 2 < N) h++;
    return { type: "num", q: `🧮 Il faut connecter ${N} machines dans un même réseau. Quel préfixe /n minimal ? (donne n)`, answer: 32 - h, expl: `2^h − 2 ≥ ${N} → h = ${h} (${Math.pow(2, h) - 2} hôtes) → n = 32 − ${h} = ${32 - h}.`, hint: "Cherche le plus petit h avec 2^h − 2 ≥ N." };
  });
  gen("ipsub", "ipv4", () => {
    const N = pick([2, 4, 8, 16]), s = Math.log2(N);
    return { type: "num", q: `Découper 192.168.20.0/24 en ${N} sous-réseaux égaux : quel nouveau préfixe /n ? (donne n)`, answer: 24 + s, expl: `${N} = 2^${s} → ${s} bits empruntés → /${24 + s}.`, hint: "2^s ≥ N, nouveau masque = n + s" };
  });

  /* ── Cisco ── */
  gen("vlan", "cisco", () => {
    const id = pick([10, 20, 30, 40, 50, 60, 99]), name = pick(["Stands", "Technique", "Invites", "Camera", "Caisses"]), port = ri(1, 24);
    const v = ri(0, 2), fig = E4.F.cisco({ vlan: id, name, port });
    if (v === 0) return { fig, type: "txt", q: `🖧 Mode configuration globale : crée le VLAN ${id}.`, sample: `vlan ${id}`, accept: [`vlan ${id}`], expl: `vlan ${id} (puis name ${name} si besoin).` };
    if (v === 1) return { fig, type: "txt", q: `Sur l'interface fa0/${port} déjà en mode access, affecte-la au VLAN ${id}.`, sample: `switchport access vlan ${id}`, accept: [`switchport access vlan ${id}`], expl: `switchport access vlan ${id}.` };
    return { fig, type: "txt", q: `Dans la configuration du VLAN ${id}, donne-lui le nom « ${name} ».`, sample: `name ${name}`, accept: [`name ${name.toLowerCase()}`], expl: `name ${name}.` };
  });

  /* ── Cron ── */
  gen("cron", "sauvegarde", () => {
    const h = ri(0, 23), m = pick([0, 5, 10, 15, 20, 30, 45]);
    const w = pick([["tous les jours", "*"], ["du lundi au vendredi", "1-5"], ["le dimanche", "(0|7)"], ["le lundi", "1"]]);
    const spec = w[1] === "(0|7)" ? "0" : w[1];
    return { type: "txt", q: `💾 Écris la ligne cron qui lance /opt/save.sh ${w[0]} à ${h} h ${String(m).padStart(2, "0")}.`, sample: `${m} ${h} * * ${spec} /opt/save.sh`, must: [`^${m} ${h} \\* \\* ${w[1] === "*" ? "\\*" : w[1].replace("-", "\\-").replace("(", "(").replace(")", ")")} /opt/save\\.sh$`], expl: `minute heure jour-du-mois mois jour-de-semaine → ${m} ${h} * * ${spec}.`, hint: "La minute vient avant l'heure." };
  });

  /* ── Boucle ── */
  gen("loop", "boucle", () => {
    for (;;) {
      const L = pick([4, 5, 6, 7, 8, 9]), l = pick([1.5, 2, 2.5, 3]), U = 2 * (L + l);
      if ([6, 10, 20].includes(U)) continue;
      const N = U < 6 ? 5 : U < 10 ? 4 : U < 20 ? 3 : 2, ind = U * (N * N + N);
      return { fig: E4.F.loop(L, l), type: "num", q: `🌀 Boucle au sol (voir le schéma). Nombre de spires : 3–6 m → 5 · 6–10 m → 4 · 10–20 m → 3 · 20–25 m → 2. Calcule l'inductance L = U(N² + N) en µH.`, answer: ind, unit: "µH", expl: `U = 2 × (${fr(L)} + ${fr(l)}) = ${fr(U)} m → N = ${N} ; L = ${fr(U)} × (${N * N} + ${N}) = ${fr(ind)} µH ${ind >= 80 && ind <= 300 ? "∈ [80 ; 300] ✔" : "hors plage 80–300 µH"}.`, hint: "Calcule d'abord le périmètre U, puis lis N dans le tableau.", tol: 0.01 };
    }
  });
  gen("lcfreq", "boucle", () => {
    const L = pick([100, 204, 250, 330]), C = pick([10, 47, 100]), f = 1 / (2 * Math.PI * Math.sqrt(L * 1e-6 * C * 1e-6));
    return { type: "num", q: `L = ${L} µH et C = ${C} µF. Calcule f = 1 / (2π√(LC)) en Hz.`, answer: Math.round(f), unit: "Hz", tol: 0.02, expl: `LC = ${L}·10⁻⁶ × ${C}·10⁻⁶ = ${(L * C * 1e-12).toExponential(2)} ; f ≈ ${Math.round(f)} Hz.`, hint: "Convertis µH et µF en H et F." };
  });
  gen("period", "boucle", () => {
    const k = pick([2, 4, 5, 8]), cal = pick([100, 200, 500]), T = k * cal;
    return { fig: E4.F.scopePeriod(k, cal), type: "num", q: `Sur l'oscillogramme, mesure la période (entre deux sommets consécutifs) puis calcule la fréquence du signal. (en Hz)`, answer: Math.round(1e6 / T), unit: "Hz", tol: 0.01, expl: `T = ${k} × ${cal} µs = ${T} µs ; f = 1 / T = ${Math.round(1e6 / T)} Hz.`, hint: "f = 1 / T avec T en secondes." };
  });

  /* ── RS485 ── */
  gen("serial", "rs485", () => {
    const n = ri(3, 8), baud = pick([4800, 9600, 19200]), dur = (n * 10) / baud;
    return { type: "num", q: `📈 Une trame de ${n} octets (8 bits + start + stop) dure ${fr(r2(dur * 1000))} ms à l'oscilloscope. Calcule le débit D en bit/s.`, answer: baud, unit: "bit/s", tol: 0.02, expl: `Nt = ${n} × 10 = ${n * 10} bits ; D = ${n * 10} / ${fr(dur)} s ≈ ${baud} bit/s.`, hint: "Un octet = 10 bits." };
  });
  gen("tbit", "rs485", () => {
    const b = pick([4800, 9600, 19200, 115200]);
    return { type: "num", q: `Durée d'un bit à ${b} bauds, en µs ?`, answer: r2(1e6 / b), unit: "µs", tol: 0.02, expl: `Tbit = 1 / ${b} ≈ ${r2(1e6 / b)} µs.` };
  });

  /* ── Réflectométrie ── */
  gen("refl", "reflecto", () => {
    const tb = pick([50, 100, 200]), div = ri(2, 6), dt = tb * div, d = (2e8 * dt * 1e-9) / 2, sign = Math.random() < 0.5 ? 1 : -1;
    return { fig: E4.F.scopeEcho(div, sign, tb + " ns/div"), type: "num", q: `📡 Câble testé par réflectométrie, v = 2·10⁸ m/s. Lis sur l'oscillogramme le délai entre l'impulsion et l'écho, puis calcule la distance au défaut.`, answer: d, unit: "m", tol: 0.01, expl: `Δt = ${div} div × ${tb} ns = ${dt} ns ; d = v × Δt / 2 = 2·10⁸ × ${dt}·10⁻⁹ / 2 = ${d} m. (Écho de ${sign > 0 ? "même signe : circuit ouvert" : "signe opposé : court-circuit"}.)`, hint: "N'oublie pas le ÷ 2 (aller-retour)." };
  });

  /* ── Décibels ── */
  gen("fsl", "decibels", () => {
    const f = pick([433, 868, 915, 2400, 5000]), d = pick([0.5, 1, 2, 5, 10]), v = 32.45 + 20 * Math.log10(f) + 20 * Math.log10(d);
    return { type: "num", q: `📶 Atténuation en espace libre à ${f} MHz sur ${fr(d)} km ? (FSL = 32,45 + 20·log f + 20·log d, en dB)`, answer: r2(v), unit: "dB", tolAbs: 0.3, expl: `FSL = 32,45 + 20·log(${f}) + 20·log(${fr(d)}) = 32,45 + ${r2(20 * Math.log10(f))} + ${r2(20 * Math.log10(d))} ≈ ${r2(v)} dB.`, hint: "f en MHz, d en km." };
  });
  gen("dbm", "decibels", () => {
    const mw = pick([0.1, 1, 2, 10, 20, 50, 100, 200]), v = 10 * Math.log10(mw);
    return { type: "num", q: `Convertis ${fr(mw)} mW en dBm.`, answer: r2(v), unit: "dBm", tolAbs: 0.2, expl: `10·log(${fr(mw)}) ≈ ${r2(v)} dBm.`, hint: "P(dBm) = 10·log(P en mW)" };
  });
  gen("dbmrev", "decibels", () => {
    const x = pick([-20, -10, 0, 10, 20, 30]), mw = Math.pow(10, x / 10);
    return { type: "num", q: `Convertis ${x} dBm en mW.`, answer: mw, unit: "mW", tol: 0.02, expl: `P = 10^(${x}/10) = ${fr(mw)} mW.`, hint: "P(mW) = 10^(dBm / 10)" };
  });
  gen("linkbudget", "decibels", () => {
    const Pe = ri(10, 20), Ge = ri(0, 5), Gr = ri(0, 5), fsl = r2(ri(900, 1200) / 10), pr = r2(Pe + Ge + Gr - fsl);
    return { fig: E4.F.link({ Pe, Ge, Gr, fsl, d: "liaison radio" }), type: "num", q: `Liaison radio (voir le schéma) : calcule la puissance reçue Pr.`, answer: pr, unit: "dBm", tolAbs: 0.3, expl: `Pr = ${Pe} + ${Ge} + ${Gr} − ${fr(fsl)} = ${fr(pr)} dBm.`, hint: "Pr = Pe + Ge + Gr − FSL" };
  });
  gen("pire", "decibels", () => {
    const P = ri(12, 26);
    return { type: "num", q: `Un point d'accès émet ${P} dBm. PIRE maximale autorisée : 30 dBm. Quel gain d'antenne maximal ?`, answer: 30 - P, unit: "dBi", tolAbs: 0.1, expl: `${P} + G ≤ 30 → G ≤ ${30 - P} dBi.` };
  });

  /* ── Débitmètre ── */
  gen("pulses", "debitmetre", () => {
    const V = pick([10, 20, 25, 30, 33, 40, 50]);
    return { type: "num", q: `🍺 Débitmètre : 1 impulsion = 2,5 cm³. Combien d'impulsions pour un verre de ${V} cL ?`, answer: V * 4, unit: "impulsions", expl: `${V} cL = ${V * 10} cm³ ; ${V * 10} ÷ 2,5 = ${V * 4}.`, hint: "1 cL = 10 cm³" };
  });
  gen("flow", "debitmetre", () => {
    const dT = pick([10, 20, 25, 40, 50]), f = 1000 / dT;
    return { fig: E4.F.scopePulses(dT / 10, "10 ms/div"), type: "num", q: `Débitmètre (2,5 cm³ par impulsion) : lis l'intervalle entre deux impulsions sur l'oscillogramme. Quel est le débit en cm³/s ?`, answer: f * 2.5, unit: "cm³/s", tol: 0.01, expl: `ΔT = ${dT / 10} div × 10 ms = ${dT} ms ; f = 1 / ${dT / 1000} = ${f} Hz ; Q = ${f} × 2,5 = ${f * 2.5} cm³/s.`, hint: "f = 1 / ΔT puis Q = f × 2,5" };
  });
  gen("lph", "debitmetre", () => {
    const q = pick([50, 100, 125, 200, 250]);
    return { type: "num", q: `Convertis un débit de ${q} cm³/s en L/h.`, answer: q * 3.6, unit: "L/h", tol: 0.01, expl: `${q} × 3600 / 1000 = ${q * 3.6} L/h.`, hint: "× 3600 (s→h) puis ÷ 1000 (cm³→L)" };
  });

  /* ── Mesure ── */
  gen("bridge", "mesure", () => {
    const E = pick([3.3, 5, 10]), k = ri(1, 4), R0 = pick([120, 350]), dR = (R0 * 0.001 * k), dU = E * dR / R0 * 1000;
    return { fig: E4.F.bridge({ E: fr(E), R0, dR: r2(dR) }), type: "num", q: `⚖️ Pont de jauges (voir le schéma) : calcule ΔU = E·ΔR/R0 en mV.`, answer: r2(dU), unit: "mV", tol: 0.01, expl: `ΔU = ${fr(E)} × ${fr(r2(dR))} / ${R0} = ${fr(r2(dU))} mV.` };
  });
  gen("quantum", "mesure", () => {
    const n = pick([8, 10, 12, 16]), U = pick([3.3, 5]), q = (U / Math.pow(2, n)) * 1000;
    return { type: "num", q: `CAN ${n} bits, pleine échelle ${fr(U)} V. Quel est le quantum q en mV ?`, answer: Number(q.toPrecision(4)), unit: "mV", tol: 0.02, expl: `q = ${fr(U)} / 2^${n} = ${fr(U)} / ${Math.pow(2, n)} ≈ ${fr(Number(q.toPrecision(3)))} mV.`, hint: "q = U_PE / 2ⁿ" };
  });
  gen("canvalue", "mesure", () => {
    const k = pick([1, 2, 3]), U = r2(0.825 * k);
    return { type: "num", q: `CAN 12 bits, pleine échelle 3,3 V. Quelle valeur numérique N pour une tension de ${fr(U)} V ?`, answer: 1024 * k, expl: `q = 3,3 / 4096 ; N = ${fr(U)} / q = ${1024 * k}.`, hint: "N = U / q, avec q = U_PE / 2ⁿ" };
  });

  /* ── NFC ── */
  gen("millerread", "nfc", () => {
    const bits = [1]; for (let i = 0; i < 5; i++) bits.push(ri(0, 1));
    const ans = bits.join("");
    let prev = 1; const why = bits.map((b, i) => { const r = b === 1 ? "pause au milieu" : prev === 1 ? "aucune pause (0 après 1)" : "pause au début (0 après 0)"; prev = b; return `b${i} = ${b} : ${r}`; }).join(" · ");
    return { fig: E4.F.miller(bits, "Relevé d'une transmission vers un tag (b0 en premier). « 1 » = pause au milieu du bit ; « 0 » = pause au début si le bit précédent était « 0 », aucune pause s'il était « 1 »."), type: "txt", q: `📲 Lis le relevé (codage Miller) : quelle suite de 6 bits est transmise ? (b0 → b5, sans espaces)`, sample: ans, accept: [ans, bits.join(" ")], expl: why + ".", hint: "Un creux = une pause. Pause au milieu = 1." };
  });
  gen("nfcrate", "nfc", () => {
    const tb = pick([9.4, 10, 8, 12.5]);
    return { type: "num", q: `📲 Un bit NFC dure TB = ${fr(tb)} µs. Quel est le débit en kbit/s ?`, answer: r2(1000 / tb), unit: "kbit/s", tol: 0.02, expl: `D = 1 / TB = 1 / ${fr(tb)} µs ≈ ${fr(r2(1000 / tb))} kbit/s.`, hint: "D = 1 / TB" };
  });

  /* ── Unités ── */
  gen("units", "pieges", () => {
    const k = ri(0, 5);
    if (k === 0) { const v = pick([25, 33, 40, 50]); return { type: "num", q: `⚠️ ${v} cL = ? cm³`, answer: v * 10, unit: "cm³", expl: "× 10." }; }
    if (k === 1) { const v = pick([2.5, 7.5, 12, 20]); return { type: "num", q: `${fr(v)} ms = ? s`, answer: v / 1000, unit: "s", tol: 0.01, expl: "× 10⁻³." }; }
    if (k === 2) { const v = pick([104, 310, 640, 500]); return { type: "num", q: `${v} µs = ? ms`, answer: v / 1000, unit: "ms", tol: 0.01, expl: "÷ 1000." }; }
    if (k === 3) { const v = pick([100, 200, 310, 500]); return { type: "num", q: `${v} ns = ? µs`, answer: v / 1000, unit: "µs", tol: 0.01, expl: "÷ 1000." }; }
    if (k === 4) { const v = pick([433, 868, 915, 2400]); return { type: "num", q: `${v} MHz = ? GHz`, answer: v / 1000, unit: "GHz", tol: 0.01, expl: "÷ 1000." }; }
    const v = pick([1.5, 6.8, 13.56]); return { type: "num", q: `${fr(v)} MHz = ? kHz`, answer: v * 1000, unit: "kHz", tol: 0.01, expl: "× 1000." };
  });
  gen("timeq", "methode", () => {
    const n = pick([36, 40, 45, 50]), relec = pick([0, 20, 30]);
    return { type: "num", q: `🧭 Domaine pro : 4 h 30 pour ${n} questions${relec ? `, en gardant ${relec} min de relecture` : ""}. Combien de minutes par question ?`, answer: r2((270 - relec) / n), unit: "min", tol: 0.03, expl: `(270${relec ? " − " + relec : ""}) ÷ ${n} ≈ ${fr(r2((270 - relec) / n))} min.`, hint: "4 h 30 = 270 min" };
  });
})(typeof window !== "undefined" ? window : globalThis);
