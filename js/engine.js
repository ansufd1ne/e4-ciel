/* Moteur : stockage, correction, répétition espacée (Leitner), construction des sessions, XP, badges. */
(function (g) {
  const E4 = (g.E4 = g.E4 || {});
  const DAY = 86400000;

  /* ───── Dates ───── */
  E4.today = () => {
    const d = new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY);
  };
  E4.dateStr = (di) => new Date(di * DAY).toISOString().slice(0, 10);

  /* ───── Stockage ───── */
  const KEY = "e4ciel.v1";
  const defaults = () => ({
    v: 1, cards: {}, days: {}, xp: 0,
    streak: { count: 0, last: -1, best: 0 },
    settings: { goal: 10, examDate: "" },
    badges: {}, intro: {}, fails: [],
    stats: { answered: 0, correct: 0, sessions: 0, exams: 0, perfect: 0, fixed: 0 },
    exams: [],
  });
  E4.load = () => {
    try {
      const s = JSON.parse(g.localStorage.getItem(KEY));
      const d = defaults();
      return Object.assign(d, s || {}, { settings: Object.assign(d.settings, (s || {}).settings), stats: Object.assign(d.stats, (s || {}).stats) });
    } catch (e) {
      return defaults();
    }
  };
  E4.save = (st) => {
    try { g.localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* stockage plein ou bloqué */ }
  };
  E4.reset = () => { try { g.localStorage.removeItem(KEY); } catch (e) {} };

  /* ───── Correction ───── */
  E4.norm = (s) =>
    String(s).toLowerCase().replace(/[’‘´`]/g, "'").replace(/[“”«»]/g, '"').replace(/\s+/g, " ").replace(/\s*;\s*$/, "").trim();

  E4.parseNum = (s) => {
    let t = String(s).trim().replace(/\s+/g, "").replace("−", "-").replace(/[µμ]/g, "u").replace(",", ".");
    let m = t.match(/^([-+]?\d*\.?\d+)(?:[eE]|[x×*]10\^?)([-+]?\d+)/);
    if (m) return parseFloat(m[1]) * Math.pow(10, parseInt(m[2], 10));
    m = t.match(/^[-+]?\d*\.?\d+/);
    return m ? parseFloat(m[0]) : NaN;
  };

  E4.check = (q, input) => {
    if (q.type === "qcm") return input === q.answer;
    if (q.type === "order") return Array.isArray(input) && input.length === q.items.length && input.every((v, i) => v === i);
    if (q.type === "num") {
      const v = E4.parseNum(input);
      if (!isFinite(v)) return false;
      if (q.tolAbs != null) return Math.abs(v - q.answer) <= q.tolAbs + 1e-9;
      const rel = q.tol != null ? q.tol : Number.isInteger(q.answer) ? 0 : 0.01; // entiers : exact
      return Math.abs(v - q.answer) <= Math.abs(q.answer) * rel + 1e-12;
    }
    if (q.type === "txt") {
      const n = E4.norm(input);
      if (!n) return false;
      if (q.accept && q.accept.some((a) => E4.norm(a) === n)) return true;
      if (q.must && q.must.length) return q.must.every((r) => new RegExp(r, "i").test(n));
      return false;
    }
    return false;
  };

  /* Réponse affichable */
  E4.answerText = (q) => {
    if (q.type === "qcm") return q.choices[q.answer];
    if (q.type === "order") return q.items.join("  →  ");
    if (q.type === "num") return String(q.answer).replace(".", ",") + (q.unit ? " " + q.unit : "");
    return q.sample || (q.accept && q.accept[0]) || "";
  };

  /* ───── Cartes ───── */
  E4.cardIds = () => {
    const ids = E4.QUESTIONS.map((q) => q.id);
    E4.GENERATORS.forEach((gn) => ids.push("g:" + gn.id));
    return ids;
  };
  E4.getQuestion = (cid) => {
    if (cid.startsWith("g:")) {
      const gn = E4.GENERATORS.find((x) => "g:" + x.id === cid);
      const q = gn.make();
      q.id = cid; q.topic = gn.topic; q.gen = true;
      return q;
    }
    return E4.QUESTIONS.find((x) => x.id === cid);
  };
  E4.cardTopic = (cid) => {
    if (cid.startsWith("g:")) return E4.GENERATORS.find((x) => "g:" + x.id === cid).topic;
    return E4.QUESTIONS.find((x) => x.id === cid).topic;
  };

  const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  E4.review = (st, cid, ok, helped) => {
    const today = E4.today();
    const c = st.cards[cid] || (st.cards[cid] = { box: 0, due: today, seen: 0, ok: 0, ko: 0 });
    c.seen++;
    if (ok) {
      c.ok++;
      if (!helped) c.box = Math.min(c.box + 1, 6);
      c.due = today + Math.max(1, INTERVALS[c.box]);
    } else {
      c.ko++;
      c.box = 0;
      c.due = today + 1;
    }
    c.last = today;
    return c;
  };

  E4.topicStats = (st, tid) => {
    const ids = E4.cardIds().filter((id) => E4.cardTopic(id) === tid);
    let sum = 0, seen = 0;
    ids.forEach((id) => {
      const c = st.cards[id];
      if (c) { seen++; sum += Math.min(c.box, 4) / 4; }
    });
    return { total: ids.length, seen, mastery: ids.length ? sum / ids.length : 0 };
  };
  E4.readiness = (st) => {
    let sum = 0;
    E4.TOPICS.forEach((t) => (sum += E4.topicStats(st, t.id).mastery));
    return sum / E4.TOPICS.length;
  };
  E4.dueCount = (st) => {
    const today = E4.today();
    return Object.keys(st.cards).filter((id) => st.cards[id].due <= today).length;
  };

  /* ───── Construction d'une session ───── */
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const spread = (ids) => {
    // évite deux questions du même thème d'affilée quand c'est possible
    const out = [];
    const rest = ids.slice();
    while (rest.length) {
      const last = out.length ? E4.cardTopic(out[out.length - 1]) : null;
      let k = rest.findIndex((id) => E4.cardTopic(id) !== last);
      if (k < 0) k = 0;
      out.push(rest.splice(k, 1)[0]);
    }
    return out;
  };

  E4.buildSession = (st, size, topicId) => {
    const today = E4.today();
    const all = E4.cardIds().filter((id) => !topicId || E4.cardTopic(id) === topicId);
    const order = {};
    E4.TOPICS.forEach((t, i) => (order[t.id] = i));
    const chosen = [];
    const take = (id) => { if (!chosen.includes(id) && chosen.length < size) chosen.push(id); };

    const due = all.filter((id) => st.cards[id] && st.cards[id].due <= today)
      .sort((a, b) => st.cards[a].due - st.cards[b].due || st.cards[a].box - st.cards[b].box);
    due.slice(0, Math.ceil(size * 0.6)).forEach(take);

    const unseen = all.filter((id) => !st.cards[id]);
    // nouvelles cartes : les 2 premiers thèmes du parcours qui ont encore du neuf
    const topics = [...new Set(unseen.map(E4.cardTopic))].sort((a, b) => order[a] - order[b]).slice(0, topicId ? 1 : 2);
    const pool = shuffle(unseen.filter((id) => topics.includes(E4.cardTopic(id))));
    const newMax = topicId ? size : Math.max(2, Math.round(size * 0.4));
    pool.slice(0, newMax).forEach(take);

    // complète : cartes les plus fragiles, puis neuf
    const weak = all.filter((id) => st.cards[id] && !chosen.includes(id)).sort((a, b) => st.cards[a].box - st.cards[b].box || Math.random() - 0.5);
    weak.forEach(take);
    // sinon on avance dans le parcours, thème après thème
    shuffle(unseen).sort((a, b) => order[E4.cardTopic(a)] - order[E4.cardTopic(b)]).forEach(take);
    return spread(shuffle(chosen));
  };

  /* Mini-sujet : mélange pro / physique comme à l'épreuve (≈ 3 pro pour 1 physique) */
  E4.buildExam = (n) => {
    const ids = E4.cardIds();
    const phys = shuffle(ids.filter((id) => E4.TOPIC[E4.cardTopic(id)].dom === "phys"));
    const pro = shuffle(ids.filter((id) => E4.TOPIC[E4.cardTopic(id)].dom === "pro"));
    const nPhys = Math.round(n / 4);
    return spread(shuffle(pro.slice(0, n - nPhys).concat(phys.slice(0, nPhys))));
  };

  /* ───── XP, niveaux, série ───── */
  E4.level = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1;
  E4.levelBounds = (lv) => [Math.pow(lv - 1, 2) * 60, Math.pow(lv, 2) * 60];
  E4.TITLES = ["Stagiaire", "Apprenti réseau", "Technicien", "Admin sys", "Chasseur de bugs", "Architecte réseau", "Ingénieur", "Maître de l'E4", "Légende du BTS", "Dieu du paquet"];
  E4.title = (lv) => E4.TITLES[Math.min(lv - 1, E4.TITLES.length - 1)];

  E4.dayEntry = (st, di) => st.days[di] || (st.days[di] = { n: 0, ok: 0, xp: 0 });

  E4.touchStreak = (st) => {
    const t = E4.today();
    const s = st.streak;
    if (s.last === t) return;
    s.count = s.last === t - 1 ? s.count + 1 : 1;
    s.last = t;
    s.best = Math.max(s.best, s.count);
  };
  E4.streakAlive = (st) => st.streak.last >= E4.today() - 1;

  E4.BADGES = [
    { id: "first", ico: "🚀", nom: "Premier pas", desc: "Termine ta première session", test: (st) => st.stats.sessions >= 1 },
    { id: "s3", ico: "🔥", nom: "Série de 3", desc: "3 jours d'affilée", test: (st) => st.streak.best >= 3 },
    { id: "s7", ico: "🌋", nom: "Série de 7", desc: "Une semaine sans casser la chaîne", test: (st) => st.streak.best >= 7 },
    { id: "s30", ico: "☄️", nom: "Série de 30", desc: "Un mois complet", test: (st) => st.streak.best >= 30 },
    { id: "q100", ico: "💯", nom: "Centurion", desc: "100 bonnes réponses", test: (st) => st.stats.correct >= 100 },
    { id: "q500", ico: "🏛️", nom: "Légion", desc: "500 bonnes réponses", test: (st) => st.stats.correct >= 500 },
    { id: "perfect", ico: "🎯", nom: "Sans faute", desc: "Session de 8 questions ou plus parfaite", test: (st) => st.stats.perfect >= 1 },
    { id: "master", ico: "👑", nom: "Thème maîtrisé", desc: "Atteins 80 % de maîtrise sur un thème", test: (st) => E4.TOPICS.some((t) => E4.topicStats(st, t.id).mastery >= 0.8) },
    { id: "fixer", ico: "🔧", nom: "Chasseur de pièges", desc: "Corrige 10 questions ratées", test: (st) => st.stats.fixed >= 10 },
    { id: "exam", ico: "📝", nom: "Mini-sujet", desc: "Passe un mini-sujet chronométré", test: (st) => st.stats.exams >= 1 },
    { id: "half", ico: "📈", nom: "Mi-parcours", desc: "50 % de préparation globale", test: (st) => E4.readiness(st) >= 0.5 },
  ];
  E4.checkBadges = (st) => {
    const fresh = [];
    E4.BADGES.forEach((b) => {
      if (!st.badges[b.id] && b.test(st)) { st.badges[b.id] = E4.today(); fresh.push(b); }
    });
    return fresh;
  };
})(typeof window !== "undefined" ? window : globalThis);
