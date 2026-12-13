/* Interface : accueil, parcours, sessions, mini-sujet, stats. */
(function () {
  const E4 = window.E4;
  let S = E4.load();
  let run = null;
  let timer = null;

  const app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pct = (x) => Math.round(x * 100);
  const save = () => E4.save(S);
  const vib = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };
  const fmtN = (v) => String(v).replace(".", ",");
  const minutes = (n) => Math.max(3, Math.round((n * 40) / 60));

  const TIPS = [
    "Essaie de répondre AVANT de regarder l'indice : c'est l'effort de rappel qui ancre la mémoire.",
    "Une erreur n'est pas une perte : la question reviendra demain, puis dans 2 jours, 4 jours…",
    "Cinq minutes tous les jours battent une heure le dimanche. La régularité, c'est tout.",
    "À l'épreuve, écris la formule avec les lettres avant le calcul : les points se gagnent à chaque étape.",
    "Un « oui/non » sans justification vaut 0. Ajoute toujours une phrase de conclusion.",
    "Pense en binaire pour le XOR : écris les deux octets l'un sous l'autre.",
    "Les unités sont le piège numéro 1. Convertis AVANT de calculer.",
    "Révise le soir juste avant de dormir : le sommeil consolide ce que tu viens de voir.",
  ];

  /* ───────── Routeur ───────── */
  function route() {
    stopTimer();
    document.body.classList.remove("in-run");
    run = null;
    const [r, arg] = location.hash.replace(/^#\/?/, "").split("/");
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.nav === (r || "home")));
    window.scrollTo(0, 0);
    if (r === "path") app.innerHTML = viewPath();
    else if (r === "topic" && E4.TOPIC[arg]) app.innerHTML = viewTopic(arg);
    else if (r === "exam") app.innerHTML = viewExamIntro();
    else if (r === "stats") app.innerHTML = viewStats();
    else if (r === "formulaire") app.innerHTML = viewFormulas();
    else app.innerHTML = viewHome();
  }
  window.addEventListener("hashchange", route);

  /* ───────── Accueil ───────── */
  function ring(frac, size = 104, stroke = 10, color = "var(--amber)") {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, f = Math.min(1, Math.max(0, frac));
    return `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--panel2)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}"/></svg>`;
  }
  function viewHome() {
    const today = E4.today(), d = S.days[today] || { n: 0, ok: 0 };
    const goal = S.settings.goal, due = E4.dueCount(S), ready = E4.readiness(S);
    const lv = E4.level(S.xp), [lo, hi] = E4.levelBounds(lv);
    const alive = E4.streakAlive(S) ? S.streak.count : 0;
    const done = d.n >= goal;
    const next = E4.TOPICS.find((t) => E4.topicStats(S, t.id).mastery < 0.8) || E4.TOPICS[0];
    const ns = E4.topicStats(S, next.id);
    let exam = "";
    if (S.settings.examDate) {
      const days = Math.ceil((new Date(S.settings.examDate + "T00:00:00") - new Date()) / 86400000);
      if (days >= 0) exam = `<span class="chip cyan">📅 J-${days}</span>`;
    }
    const first = S.stats.sessions === 0;
    return `
    <div class="top"><div class="logo">E4<b>·</b>CIEL</div><div class="row">${exam}<span class="chip amber">🔥 ${alive}</span><span class="chip">Niv. ${lv}</span></div></div>
    <div class="card glow">
      <div class="hero">
        <div class="ring">${ring(d.n / goal)}<div class="num"><div>${Math.min(d.n, goal)}/${goal}<small>aujourd'hui</small></div></div></div>
        <div class="grow">
          <h1>${done ? "Objectif atteint 🎉" : first ? "Prêt pour ta 1re session ?" : "Ta session du jour"}</h1>
          <p class="mut small">${done ? "Bonus : continue pour monter de niveau." : (due ? due + " carte" + (due > 1 ? "s" : "") + " à revoir + du neuf. " : "Du neuf au programme. ") + "≈ " + minutes(goal) + " min."}</p>
        </div>
      </div>
      <div class="btns two">
        <button class="btn" data-act="start" data-size="${goal}">▶ Session du jour</button>
        <button class="btn sec" data-act="start" data-size="6">⚡ Express</button>
      </div>
    </div>
    <div class="tiles">
      <div class="tile"><b>${due}</b><span>à réviser</span></div>
      <div class="tile"><b>${pct(ready)}%</b><span>préparation E4</span></div>
      <div class="tile"><b>${S.xp}</b><span>XP</span></div>
    </div>
    <div class="card"><div class="row between small"><span>${esc(E4.title(lv))}</span><span class="mut">niveau ${lv + 1} dans ${hi - S.xp} XP</span></div><div class="bar cy" style="margin-top:8px"><i style="width:${pct((S.xp - lo) / (hi - lo))}%"></i></div></div>
    <a class="card topic" href="#/topic/${next.id}">
      <div class="ico">${next.emoji}</div>
      <div class="grow"><div class="small mut">Prochaine mission</div><div class="t">${esc(next.mission)}</div><div class="small mut">${esc(next.nom)} · ${ns.seen}/${ns.total} cartes vues</div></div>
      <span class="mut">›</span>
    </a>
    <div class="card small mut">💡 ${esc(TIPS[(today + S.stats.sessions) % TIPS.length])}</div>`;
  }

  /* ───────── Parcours ───────── */
  function topicCard(t) {
    const s = E4.topicStats(S, t.id);
    return `<a class="card topic" href="#/topic/${t.id}"><div class="ico">${t.emoji}</div><div class="grow"><div class="t">${t.n}. ${esc(t.nom)}</div><div class="small mut">${esc(t.mission)}</div><div class="bar ok" style="margin-top:8px"><i style="width:${pct(s.mastery)}%"></i></div></div><div class="small mut" style="text-align:right">${pct(s.mastery)}%<br>${s.seen}/${s.total}</div></a>`;
  }
  function viewPath() {
    return `<h1>Parcours</h1><p class="mut">21 thèmes, tirés des sujets 2025 (Seven-Park) et 2026 (Cashless).</p>
    <a class="btn sec" href="#/formulaire" style="margin:10px 0">📒 Formulaire éclair (toutes les formules)</a>
    <div class="sec-title">Domaine professionnel · 4 h 30</div>${E4.TOPICS.filter((t) => t.dom === "pro").map(topicCard).join("")}
    <div class="sec-title">Domaine physique · 1 h 30</div>${E4.TOPICS.filter((t) => t.dom === "phys").map(topicCard).join("")}`;
  }
  function lessonHtml(t) {
    const L = t.lesson;
    return `<ul class="lesson">${L.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${L.formulas.map((f) => `<div class="formula"><small>${esc(f.n)}</small>${esc(f.f)}</div>`).join("")}
      ${L.traps.map((p) => `<div class="trap">⚠️ ${esc(p)}</div>`).join("")}`;
  }
  function viewTopic(id) {
    const t = E4.TOPIC[id], s = E4.topicStats(S, id);
    return `<a href="#/path" class="small">‹ Parcours</a>
    <div class="row" style="margin:10px 0"><div style="font-size:2.4rem">${t.emoji}</div><div><h1>${esc(t.nom)}</h1><div class="mut">${esc(t.mission)}</div></div></div>
    <div class="card"><div class="row between small"><span>Maîtrise</span><span>${pct(s.mastery)}% · ${s.seen}/${s.total} cartes vues</span></div><div class="bar ok" style="margin-top:8px"><i style="width:${pct(s.mastery)}%"></i></div></div>
    <div class="btns two"><button class="btn" data-act="start" data-size="6" data-topic="${id}">🎯 S'entraîner</button><button class="btn sec" data-act="start" data-size="12" data-topic="${id}">12 questions</button></div>
    <div class="card"><h2>La leçon en 1 minute</h2>${lessonHtml(t)}</div>`;
  }
  function viewFormulas() {
    return `<a href="#/path" class="small">‹ Parcours</a><h1 style="margin:8px 0">Formulaire éclair</h1><p class="mut">À relire la veille. Chaque formule : lettres, puis application numérique, puis unité.</p>
    ${E4.TOPICS.filter((t) => t.lesson.formulas.length || t.lesson.traps.length).map((t) => `<div class="card"><h3>${t.emoji} ${esc(t.nom)}</h3>${t.lesson.formulas.map((f) => `<div class="formula"><small>${esc(f.n)}</small>${esc(f.f)}</div>`).join("")}${t.lesson.traps.map((p) => `<div class="trap">⚠️ ${esc(p)}</div>`).join("")}</div>`).join("")}`;
  }

  /* ───────── Mini-sujet ───────── */
  function viewExamIntro() {
    const last = S.exams.slice(-3).reverse();
    return `<h1>Mini-sujet</h1><p class="mut">12 questions mêlant pro (3/4) et physique (1/4), 20 minutes, sans correction avant la fin. Comme à l'épreuve : tu gères ton temps.</p>
    <div class="card glow"><div class="btns"><button class="btn" data-act="exam">▶ Lancer le mini-sujet</button></div></div>
    ${last.length ? `<div class="card"><h3>Tes derniers essais</h3>${last.map((e) => `<div class="row between miss"><span class="mut">${E4.dateStr(e.d)}</span><b>${e.score.toFixed(1).replace(".", ",")} / 20</b></div>`).join("")}</div>` : ""}
    <div class="card small mut">Les bonnes et mauvaises réponses alimentent aussi ta répétition espacée.</div>`;
  }

  /* ───────── Stats ───────── */
  function viewStats() {
    const lv = E4.level(S.xp), st = S.stats, today = E4.today();
    const acc = st.answered ? pct(st.correct / st.answered) : 0;
    const dow = (new Date(today * 86400000).getUTCDay() + 6) % 7; // lundi = 0
    const startDay = today - dow - 7 * 9;
    let cells = "";
    for (let i = 0; i < 70; i++) {
      const di = startDay + i, n = (S.days[di] || {}).n || 0, g = S.settings.goal;
      const l = !n ? "" : n < g / 2 ? "l1" : n < g ? "l2" : n < g * 1.5 ? "l3" : "l4";
      cells += di > today ? `<i style="opacity:.15"></i>` : `<i class="${l} ${di === today ? "today" : ""}" title="${E4.dateStr(di)} : ${n}"></i>`;
    }
    const fails = S.fails.slice(-8).reverse().map((id) => {
      let q;
      try { q = E4.getQuestion(id); } catch (e) { return ""; }
      const t = E4.TOPIC[q.topic];
      return `<div class="miss small">${t.emoji} <b>${esc(t.nom)}</b><div class="mut">${q.gen ? "Exercice à valeurs aléatoires" : esc(q.q)}</div></div>`;
    }).join("");
    return `<h1>Stats</h1>
    <div class="tiles" style="margin-top:12px"><div class="tile"><b>${lv}</b><span>${esc(E4.title(lv))}</span></div><div class="tile"><b>${S.streak.best}</b><span>meilleure série</span></div><div class="tile"><b>${acc}%</b><span>réussite (${st.answered})</span></div></div>
    <div class="card"><h3>Régularité</h3><div class="heat" style="margin-top:10px">${cells}</div><p class="small mut">10 dernières semaines (colonne = semaine, 1re ligne = lundi).</p></div>
    <div class="card"><h3>Maîtrise par thème</h3>${E4.TOPICS.map((t) => { const s = E4.topicStats(S, t.id); return `<div class="row small" style="margin:8px 0"><span style="width:1.6rem">${t.emoji}</span><span class="grow" style="max-width:48%">${esc(t.nom)}</span><div class="bar ok grow"><i style="width:${pct(s.mastery)}%"></i></div><span class="mut" style="width:2.6rem;text-align:right">${pct(s.mastery)}%</span></div>`; }).join("")}</div>
    <div class="card"><h3>Mes pièges (dernières erreurs)</h3>${fails || '<p class="mut small">Aucune erreur en attente. Beau travail.</p>'}</div>
    <div class="card"><h3>Badges</h3><div class="badges" style="margin-top:10px">${E4.BADGES.map((b) => `<div class="bd ${S.badges[b.id] ? "" : "lock"}" title="${esc(b.desc)}"><span class="ico">${b.ico}</span>${esc(b.nom)}</div>`).join("")}</div></div>
    <div class="card"><h3>Réglages</h3>
      <div class="row between" style="margin:10px 0"><label for="goal">Questions par jour</label><select id="goal" data-set="goal">${[6, 10, 15].map((n) => `<option value="${n}" ${S.settings.goal === n ? "selected" : ""}>${n} (≈ ${minutes(n)} min)</option>`).join("")}</select></div>
      <div class="row between" style="margin:10px 0"><label for="exd">Date de l'E4</label><input id="exd" type="date" data-set="examDate" value="${esc(S.settings.examDate)}"></div>
      <div class="btns two"><button class="btn sec sm" data-act="export">⬇ Exporter</button><label class="btn sec sm" style="cursor:pointer">⬆ Importer<input type="file" accept="application/json" data-act="import" hidden></label></div>
      <div class="btns"><button class="btn ghost sm" data-act="reset">Tout réinitialiser</button></div>
    </div>`;
  }

  /* ───────── Session ───────── */
  function startRun(mode, size, topic) {
    const ids = mode === "exam" ? E4.buildExam(size) : E4.buildSession(S, size, topic);
    run = { mode, topic, queue: ids.map((id) => ({ id, retry: false })), total: ids.length, idx: 0, steps: ids.map(() => ""), combo: 0, bestCombo: 0, xp: 0, start: Date.now(), firstOk: 0, missed: [], answers: [], phase: "q", lv0: E4.level(S.xp), deadline: mode === "exam" ? Date.now() + 20 * 60000 : 0 };
    document.body.classList.add("in-run");
    if (mode === "exam") startTimer();
    step();
  }
  function startTimer() {
    stopTimer();
    timer = setInterval(() => {
      const el = document.getElementById("timer");
      const left = Math.max(0, Math.round((run.deadline - Date.now()) / 1000));
      if (el) el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (left <= 0) { stopTimer(); finish(); }
    }, 500);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function step() {
    if (run.idx >= run.queue.length) return finish();
    const item = run.queue[run.idx];
    const q = E4.getQuestion(item.id);
    run.q = q; run.item = item; run.helped = false; run.hint = false; run.sel = null; run.picked = [];
    if (q.type === "order") {
      let perm;
      do { perm = q.items.map((_, i) => i).sort(() => Math.random() - 0.5); } while (perm.every((v, i) => v === i));
      run.perm = perm;
    }
    if (q.type === "qcm") run.perm = q.choices.map((_, i) => i).sort(() => Math.random() - 0.5);
    if (run.mode !== "exam" && !S.intro[q.topic] && !item.retry) { run.phase = "intro"; return render(); }
    run.phase = "q";
    render();
  }

  function stepsBar() {
    return `<div class="steps">${run.steps.map((s, i) => `<i class="${s || (i === run.idx ? "cur" : "")}"></i>`).join("")}</div>`;
  }
  function runBar() {
    return `<div class="runbar"><button class="x" data-act="quit" aria-label="Quitter">✕</button>${stepsBar()}${run.mode === "exam" ? `<span class="combo" id="timer">20:00</span>` : `<span class="combo">${run.combo >= 2 ? "🔥×" + run.combo : ""}</span>`}</div>`;
  }

  function figHtml(q) {
    const f = E4.figFor(q);
    return f ? `<figure class="fig">${f.svg}${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ""}</figure>` : "";
  }

  function render() {
    const q = run.q, t = E4.TOPIC[q.topic];
    if (run.phase === "intro") {
      app.innerHTML = `${runBar()}<div class="qcard"><div class="qmeta"><span class="chip amber">Nouveau thème</span></div><h1>${t.emoji} ${esc(t.nom)}</h1><p class="mut">${esc(t.mission)}</p>${lessonHtml(t)}<div class="btns"><button class="btn" data-act="intro-ok">Compris, c'est parti →</button></div></div>`;
      return;
    }
    const src = q.src ? `<span class="chip cyan">${q.src === "drive" ? "cours" : "sujet " + esc(q.src)}</span>` : "";
    let body = "";
    if (q.type === "qcm") {
      body = `<div class="choices">${run.perm.map((orig, k) => `<button class="choice ${run.sel === orig ? "sel" : ""}" data-act="pick" data-i="${orig}"><kbd>${k + 1}</kbd><span>${esc(q.choices[orig])}</span></button>`).join("")}</div>`;
    } else if (q.type === "num") {
      body = `<div class="field"><input id="ans" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse"><span class="unit">${esc(q.unit || "")}</span></div>`;
    } else if (q.type === "txt") {
      body = `<div class="field"><input id="ans" class="mono" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Écris ta réponse"></div>`;
    } else {
      body = `<p class="small mut">Touche les éléments dans l'ordre.</p>
      <div class="placed">${run.picked.map((i, k) => `<span class="tok"><b>${k + 1}</b>${esc(q.items[i])}</span>`).join("") || '<span class="mut small">…</span>'}</div>
      <div class="pool">${run.perm.map((i) => `<button class="tok ${run.picked.includes(i) ? "used" : ""}" data-act="tok" data-i="${i}">${esc(q.items[i])}</button>`).join("")}</div>
      <div class="btns"><button class="btn ghost sm" data-act="clear">Effacer</button></div>`;
    }
    const hintTxt = q.hint || (t.lesson.formulas[0] ? t.lesson.formulas[0].f : t.lesson.points[0]);
    app.innerHTML = `${runBar()}<div class="qcard" id="qcard">
      <div class="qmeta"><span class="chip">${t.emoji} ${esc(t.nom)}</span>${src}${q.gen ? '<span class="chip">🎲 valeurs aléatoires</span>' : ""}</div>
      <div class="qtext">${esc(q.q)}</div>${figHtml(q)}${body}
      ${run.hint ? `<div class="hintbox">💡 ${esc(hintTxt)}</div>` : ""}
      <div class="btns two" style="margin-top:16px">${run.mode === "exam" ? '<span></span>' : `<button class="btn sec" data-act="hint" ${run.hint ? "disabled" : ""}>💡 Indice</button>`}<button class="btn" data-act="submit">Valider</button></div>
    </div>`;
    const inp = document.getElementById("ans");
    if (inp) inp.focus({ preventScroll: true });
  }

  function recordFirst(q, ok, helped) {
    E4.review(S, q.id, ok, helped);
    const d = E4.dayEntry(S, E4.today());
    d.n++; S.stats.answered++;
    if (ok) { d.ok++; S.stats.correct++; }
    const was = S.fails.indexOf(q.id);
    if (ok && was >= 0) { S.fails.splice(was, 1); S.stats.fixed++; }
    if (!ok && was < 0) { S.fails.push(q.id); if (S.fails.length > 40) S.fails.shift(); }
    if (d.n >= 5) E4.touchStreak(S);
  }
  function addXp(n) {
    S.xp += n; run.xp += n;
    E4.dayEntry(S, E4.today()).xp += n;
  }

  function submit() {
    const q = run.q;
    let input;
    if (q.type === "qcm") { if (run.sel == null) return; input = run.sel; }
    else if (q.type === "order") { if (run.picked.length !== q.items.length) return; input = run.picked.slice(); }
    else { const el = document.getElementById("ans"); input = el ? el.value : ""; if (!String(input).trim()) { el && el.focus(); return; } }
    // order : on compare l'ordre des index d'origine à 0..n-1
    const ok = E4.check(q, input);
    const retry = run.item.retry;

    if (run.mode === "exam") {
      recordFirst(q, ok, false);
      run.steps[run.idx] = ok ? "ok" : "ko";
      run.answers.push({ q, input, ok });
      if (ok) run.firstOk++;
      run.idx++;
      return step();
    }

    let gain = 0;
    if (ok) {
      gain = retry ? 3 : run.helped ? 5 : 10 + Math.min(run.combo, 5) * 2;
      if (!retry) { run.combo++; run.bestCombo = Math.max(run.bestCombo, run.combo); run.firstOk += run.helped ? 0 : 1; }
      vib(12);
    } else {
      if (!retry) run.combo = 0;
      vib([30, 40, 30]);
    }
    if (!retry) {
      recordFirst(q, ok, run.helped);
      run.steps[run.idx] = ok ? "ok" : "ko";
      if (!ok) { run.missed.push(q); run.queue.push({ id: q.id, retry: true }); run.steps.push(""); }
    } else if (ok) {
      /* la seconde chance ne modifie pas le planning */
    }
    addXp(gain);
    save();
    run.phase = "fb"; run.lastOk = ok; run.gain = gain; run.input = input;
    renderFeedback();
  }

  function renderFeedback() {
    const q = run.q, ok = run.lastOk;
    const card = document.getElementById("qcard");
    // fige les réponses
    if (q.type === "qcm") {
      card.querySelectorAll(".choice").forEach((b) => {
        const i = +b.dataset.i;
        b.disabled = true;
        if (i === q.answer) b.classList.add("good"); else if (i === run.input) b.classList.add("bad");
      });
    }
    const inp = document.getElementById("ans");
    if (inp) { inp.disabled = true; inp.classList.add(ok ? "good" : "bad"); }
    card.querySelectorAll('[data-act="submit"],[data-act="hint"],[data-act="clear"],[data-act="tok"]').forEach((b) => (b.disabled = true));
    const sub = card.querySelector('[data-act="submit"]');
    if (sub) sub.parentElement.remove();
    const last = run.idx >= run.queue.length - 1;
    const praise = ["Propre !", "Exact !", "Bien joué !", "Tu gères !", "Nickel !"][Math.floor(Math.random() * 5)];
    card.insertAdjacentHTML("beforeend", `<div class="fb ${ok ? "ok" : "ko"}">
      <h3>${ok ? "✅ " + praise : "❌ Pas tout à fait"} ${run.gain ? `<span class="xpfloat">+${run.gain} XP</span>` : ""}</h3>
      ${ok ? "" : `<div class="small mut">Bonne réponse :</div><span class="ans">${esc(E4.answerText(q))}</span>`}
      <div class="small">${esc(q.expl)}</div>
      ${!ok && q.type === "txt" ? '<div class="btns"><button class="btn ghost sm" data-act="override">Ma réponse était équivalente → compter juste</button></div>' : ""}
      ${!ok && !run.item.retry ? '<p class="small mut">Elle reviendra à la fin de la session, puis demain.</p>' : ""}
    </div><div class="btns"><button class="btn ${ok ? "" : "cy"}" data-act="next">${last ? "Terminer" : "Suivant"} →</button></div>`);
    card.classList.add(ok ? "pop" : "shake");
    const nx = card.querySelector('[data-act="next"]');
    if (nx) nx.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function override() {
    // formulation différente mais correcte : rétablit l'état (carte validée)
    const q = run.q;
    if (!run.item.retry) {
      const c = S.cards[q.id];
      if (c) { c.ko = Math.max(0, c.ko - 1); c.ok++; c.box = 1; c.due = E4.today() + 1; }
      S.stats.correct++;
      const d = E4.dayEntry(S, E4.today()); d.ok++;
      const f = S.fails.indexOf(q.id); if (f >= 0) S.fails.splice(f, 1);
      run.steps[run.idx] = "ok"; run.firstOk++;
      run.missed = run.missed.filter((m) => m.id !== q.id);
      // retire la seconde chance ajoutée
      const k = run.queue.findIndex((x, i) => i > run.idx && x.id === q.id && x.retry);
      if (k >= 0) { run.queue.splice(k, 1); run.steps.splice(k, 1); }
      run.combo++; run.bestCombo = Math.max(run.bestCombo, run.combo);
    }
    addXp(8); save();
    run.lastOk = true; run.gain = 8;
    run.idx++; step();
  }

  function next() { run.idx++; step(); }

  function finish() {
    stopTimer();
    document.body.classList.add("in-run");
    const exam = run.mode === "exam";
    const firstTotal = exam ? run.total : run.total;
    const answered = exam ? run.answers.length : run.steps.slice(0, run.total).filter(Boolean).length;
    let bonus = 0, score = null;
    if (exam) {
      score = (run.firstOk / run.total) * 20;
      S.stats.exams++; S.exams.push({ d: E4.today(), score, total: run.total });
      bonus = 30; addXp(bonus);
    } else if (answered >= Math.min(5, run.total)) {
      S.stats.sessions++;
      if (run.total >= 8 && run.missed.length === 0) S.stats.perfect++;
      bonus = 20; addXp(bonus);
    }
    const fresh = E4.checkBadges(S);
    save();
    const lv = E4.level(S.xp);
    const acc = run.total ? run.firstOk / run.total : 0;
    const sec = Math.round((Date.now() - run.start) / 1000);
    const tomorrow = Object.keys(S.cards).filter((id) => S.cards[id].due <= E4.today() + 1).length;
    const missed = exam ? run.answers.filter((a) => !a.ok).map((a) => a.q) : run.missed;
    app.innerHTML = `<div class="sumhead">
      <div style="font-size:3rem">${acc >= 0.9 ? "🏆" : acc >= 0.7 ? "🎉" : acc >= 0.5 ? "💪" : "🌱"}</div>
      ${exam ? `<div class="big">${score.toFixed(1).replace(".", ",")}<small style="font-size:1.2rem"> / 20</small></div><p class="mut">${run.firstOk} bonnes réponses sur ${run.total}</p>` : `<div class="big">${run.firstOk}/${run.total}</div><p class="mut">du premier coup · ${pct(acc)}%</p>`}
    </div>
    <div class="tiles"><div class="tile"><b>+${run.xp}</b><span>XP${bonus ? ` (dont ${bonus} de bonus)` : ""}</span></div><div class="tile"><b>${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}</b><span>durée</span></div><div class="tile"><b>${run.bestCombo}</b><span>meilleur combo</span></div></div>
    <div class="card"><div class="row between small"><span>${lv > run.lv0 ? "⬆️ Niveau " + lv + " atteint !" : "Niveau " + lv}</span><span class="mut">${esc(E4.title(lv))}</span></div><div class="bar cy" style="margin-top:8px"><i style="width:${pct((S.xp - E4.levelBounds(lv)[0]) / (E4.levelBounds(lv)[1] - E4.levelBounds(lv)[0]))}%"></i></div></div>
    <div class="card"><div class="row"><span style="font-size:1.8rem">🔥</span><div><b>${S.streak.count} jour${S.streak.count > 1 ? "s" : ""} d'affilée</b><div class="small mut">${tomorrow} carte${tomorrow > 1 ? "s" : ""} t'attendent demain.</div></div></div></div>
    ${fresh.map((b) => `<div class="badge"><span class="ico">${b.ico}</span><div><b>Badge : ${esc(b.nom)}</b><div class="small mut">${esc(b.desc)}</div></div></div>`).join("")}
    ${missed.length ? `<div class="card"><h3>À retenir</h3>${missed.map((q) => `<div class="miss small"><div class="mut">${esc(E4.TOPIC[q.topic].emoji + " " + (q.gen ? E4.TOPIC[q.topic].nom + " (exercice aléatoire)" : q.q))}</div><div><b>${esc(E4.answerText(q))}</b> — ${esc(q.expl)}</div></div>`).join("")}</div>` : '<div class="card">Sans faute. 🙌</div>'}
    <div class="btns"><button class="btn" data-act="home">Terminer</button>${exam ? "" : `<button class="btn sec" data-act="start" data-size="6" ${run.topic ? `data-topic="${run.topic}"` : ""}>Encore 6 questions</button>`}</div>`;
    if (acc >= 0.7) confetti();
    window.scrollTo(0, 0);
  }

  function confetti() {
    const box = document.getElementById("confetti");
    const cols = ["#ffb224", "#38d4ff", "#3ddc97", "#ff6b7a", "#e8eef6"];
    let h = "";
    for (let i = 0; i < 70; i++) {
      h += `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};--dx:${Math.round((Math.random() - 0.5) * 220)}px;--rot:${Math.round(Math.random() * 900)}deg;animation-duration:${(1.8 + Math.random() * 1.6).toFixed(2)}s;animation-delay:${(Math.random() * 0.4).toFixed(2)}s"></i>`;
    }
    box.innerHTML = h;
    setTimeout(() => (box.innerHTML = ""), 4200);
  }

  /* ───────── Événements ───────── */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b || b.tagName === "INPUT") return;
    const act = b.dataset.act;
    if (act === "start") startRun("daily", +b.dataset.size, b.dataset.topic || null);
    else if (act === "exam") startRun("exam", 12);
    else if (act === "home") { location.hash = "#/"; if (!location.hash || location.hash === "#/") route(); }
    else if (act === "quit") { if (confirm("Quitter la session ? Tes réponses déjà données sont sauvegardées.")) { location.hash = "#/"; route(); } }
    else if (!run) {
      if (act === "export") exportData();
      else if (act === "reset") { if (confirm("Effacer toute ta progression ?")) { E4.reset(); S = E4.load(); route(); } }
    } else if (act === "intro-ok") { S.intro[run.q.topic] = true; save(); run.phase = "q"; render(); }
    else if (act === "pick" && run.phase === "q") { run.sel = +b.dataset.i; render(); }
    else if (act === "tok" && run.phase === "q") { run.picked.push(+b.dataset.i); render(); }
    else if (act === "clear") { run.picked = []; render(); }
    else if (act === "hint") { run.hint = true; run.helped = true; const inp = document.getElementById("ans"), v = inp ? inp.value : ""; render(); const i2 = document.getElementById("ans"); if (i2) { i2.value = v; i2.focus(); } }
    else if (act === "submit") submit();
    else if (act === "next") next();
    else if (act === "override") override();
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.set) {
      S.settings[t.dataset.set] = t.dataset.set === "goal" ? +t.value : t.value;
      save();
    } else if (t.dataset && t.dataset.act === "import" && t.files[0]) {
      const rd = new FileReader();
      rd.onload = () => {
        try { const d = JSON.parse(rd.result); if (!d || d.v !== 1) throw 0; localStorage.setItem("e4ciel.v1", JSON.stringify(d)); S = E4.load(); route(); alert("Progression importée."); } catch (x) { alert("Fichier invalide."); }
      };
      rd.readAsText(t.files[0]);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!run) return;
    if (e.key === "Enter") {
      e.preventDefault();
      if (run.phase === "intro") { S.intro[run.q.topic] = true; save(); run.phase = "q"; render(); }
      else if (run.phase === "q") submit();
      else if (run.phase === "fb") next();
    } else if (run.phase === "q" && run.q.type === "qcm" && /^[1-9]$/.test(e.key) && document.activeElement.tagName !== "INPUT") {
      const orig = run.perm[+e.key - 1];
      if (orig != null) { run.sel = orig; render(); }
    }
  });

  function exportData() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
    a.download = "e4-ciel-progression-" + E4.dateStr(E4.today()) + ".json";
    a.click();
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__e4debug = { run: () => run, state: () => S };
  route();
})();
