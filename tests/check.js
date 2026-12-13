/* Vérifie la banque de questions : node tests/check.js */
global.window = global;
const path = require("path");
["data-topics", "figures", "data-questions", "generators", "engine"].forEach((f) => require(path.join("..", "js", f + ".js")));
const E4 = global.E4;

let errors = 0;
const bad = (m) => { errors++; console.log("✗", m); };

const seen = new Set();
const checkFig = (f, label) => {
  if (!f || !f.svg) return bad(`${label}: figure vide`);
  if (!/^<svg [^>]*viewBox="0 0 [\d.]+ [\d.]+"/.test(f.svg) || !f.svg.endsWith("</svg>")) bad(`${label}: svg mal formé`);
  if (/undefined|NaN|Infinity|\[object/.test(f.svg)) bad(`${label}: valeur invalide dans la figure`);
  const open = (f.svg.match(/<(rect|text|line|circle|polyline|polygon|path|ellipse|g|defs|marker)\b/g) || []).length;
  if (open < 3) bad(`${label}: figure quasi vide`);
};
const validate = (q, label) => {
  const f = E4.figFor(q);
  if (f) checkFig(f, label + " (figure)");
  if (!E4.TOPIC[q.topic]) bad(`${label}: thème inconnu ${q.topic}`);
  if (!["qcm", "num", "txt", "order"].includes(q.type)) bad(`${label}: type ${q.type}`);
  if (!q.q || !q.expl) bad(`${label}: énoncé ou explication manquant`);
  if (q.type === "qcm") {
    if (!Array.isArray(q.choices) || q.choices.length < 2) bad(`${label}: choix`);
    else {
      if (new Set(q.choices).size !== q.choices.length) bad(`${label}: choix en double`);
      if (!(q.answer >= 0 && q.answer < q.choices.length)) bad(`${label}: index réponse`);
    }
  }
  if (q.type === "num") {
    if (!isFinite(q.answer)) bad(`${label}: réponse non numérique`);
    const shown = String(q.answer).replace(".", ",");
    if (!E4.check(q, shown)) bad(`${label}: la réponse affichée « ${shown} » n'est pas acceptée`);
    if (!E4.check(q, String(q.answer))) bad(`${label}: « ${q.answer} » refusé`);
  }
  if (q.type === "txt") {
    if (!q.sample) bad(`${label}: pas de sample`);
    else if (!E4.check(q, q.sample)) bad(`${label}: le sample « ${q.sample} » est refusé`);
    if (!q.accept && !q.must) bad(`${label}: ni accept ni must`);
  }
  if (q.type === "order") {
    if (!q.items || q.items.length < 3) bad(`${label}: items`);
    if (!E4.check(q, q.items.map((_, i) => i))) bad(`${label}: ordre`);
  }
};

E4.QUESTIONS.forEach((q) => {
  if (seen.has(q.id)) bad(`id en double ${q.id}`);
  seen.add(q.id);
  validate(q, q.id);
});
E4.GENERATORS.forEach((gn) => {
  if (!E4.TOPIC[gn.topic]) bad(`gen ${gn.id}: thème`);
  for (let i = 0; i < 400; i++) {
    const q = E4.getQuestion("g:" + gn.id);
    validate(q, `g:${gn.id}#${i}`);
    if (errors > 40) { console.log("trop d'erreurs"); process.exit(1); }
  }
});

// réponses fausses refusées (garde-fou)
const q0 = E4.QUESTIONS.find((q) => q.id === "t3");
if (E4.check(q0, "181")) bad("t3: 181 accepté à tort");
if (!E4.check({ type: "num", answer: 3.1e-7, tol: 0.01 }, "3,1e-7")) bad("parse 3,1e-7");
if (!E4.check({ type: "num", answer: 3.1e-7, tol: 0.01 }, "3,1×10^-7")) bad("parse 3,1×10^-7");
if (!E4.check({ type: "num", answer: -10, tolAbs: 0.2 }, "−10 dBm")) bad("parse −10 dBm");

// couverture
const per = {};
E4.QUESTIONS.forEach((q) => (per[q.topic] = (per[q.topic] || 0) + 1));
E4.GENERATORS.forEach((gn) => (per[gn.topic] = (per[gn.topic] || 0) + 1));
console.log("cartes par thème :", E4.TOPICS.map((t) => `${t.id}:${per[t.id] || 0}`).join("  "));
E4.TOPICS.forEach((t) => { if ((per[t.id] || 0) < 4) bad(`thème ${t.id}: moins de 4 cartes`); });
Object.keys(E4.FIGMAP).forEach((id) => { if (!E4.QUESTIONS.some((q) => q.id === id)) bad(`FIGMAP : question ${id} inconnue`); });
let nfig = E4.QUESTIONS.filter((q) => E4.FIGMAP[q.id]).length;
console.log(`${nfig} questions fixes avec figure`);
console.log(`${E4.QUESTIONS.length} questions fixes · ${E4.GENERATORS.length} générateurs · ${E4.cardIds().length} cartes`);

// session simulée
const st = E4.load();
const s = E4.buildSession(st, 10);
if (s.length !== 10) bad(`session de ${s.length} cartes au lieu de 10`);
const ex = E4.buildExam(12);
if (ex.length !== 12) bad(`examen de ${ex.length}`);

console.log(errors ? `\n${errors} erreur(s)` : "\nTout est OK ✔");
process.exit(errors ? 1 : 0);
