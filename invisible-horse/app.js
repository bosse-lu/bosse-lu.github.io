/* Christmas short film: "A Disney Holiday Short: The Invisible Horse" (Disney, 2026, 3 min 22, YouTube 9TJXo63g6JA).
   The film has almost no dialogue (music, a song and a few words): English subtitles are switched on in the player.
   Step 1 before watching (title, Disney's own description, words), 2 watch and order the scenes, 3 true or false,
   4 tell the story (5e past simple, 4e past simple + present perfect), 5 write (5e Jack's diary, 4e Jack's message to his friend).
   Version 5e or 4e from the class code; level ★ / ★★ / ★★★. Progress in localStorage "film". */
(function () {
  const KEY = "film";
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const T = (en, fr) => window.Consigne ? Consigne.t(en, fr) : en;
  let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  S.res = S.res || {}; S.txt = S.txt || {}; S.ord = S.ord || [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ---------- class, version, level ---------- */
  const C = () => window.Classes;
  const K = () => (C() && C().klass ? C().klass() : null);
  const admin = () => { const k = K(); return !!(k && k.admin); };
  const L = () => { const v = C() && C().level ? C().level() : null; return v === "4e" || v === "5e" ? v : admin() ? (S.ver || "5e") : "5e"; };
  const is4 = () => L() === "4e";
  const stars = () => { const v = C() && C().stars ? C().stars() : 1; if (v === null) return S.pv || 1; const k = K(); return (k && v > 1) ? v : (S.free || 1); };
  const imposed = () => { const k = K(); return !!(k && !k.admin && C().stars() > 1); };
  window.pageStars = stars;

  /* ---------- voice ---------- */
  function say(lines) {
    try {
      speechSynthesis.cancel();
      const vs = speechSynthesis.getVoices(), v = vs.find(x => x.lang.replace("_", "-") === "en-GB") || vs.find(x => x.lang.startsWith("en"));
      [].concat(lines).forEach(t => { const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = .9; if (v) u.voice = v; speechSynthesis.speak(u); });
    } catch (e) {}
  }

  /* ---------- matching ---------- */
  const CONTR = [[/\bdidn't\b/g, "did not"], [/\bwasn't\b/g, "was not"], [/\bweren't\b/g, "were not"], [/\bdon't\b/g, "do not"], [/\bhasn't\b/g, "has not"], [/\bhaven't\b/g, "have not"], [/\bi've\b/g, "i have"], [/\bshe's\b/g, "she has"], [/\bthey've\b/g, "they have"], [/\bit's\b/g, "it is"]];
  function norm(t) {
    t = String(t || "").toLowerCase().replace(/[’‘`]/g, "'");
    CONTR.forEach(([r, v]) => { t = t.replace(r, v); });
    return t.replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim();
  }

  /* ---------- progress ---------- */
  let IDS = [];
  function progress() {
    IDS = [...new Set(IDS)];
    const n = IDS.filter(i => S.res[i]).length;
    S.n = n; S.t = IDS.length; S.lvl = L(); save();
    $("#pc").textContent = `${n} / ${IDS.length}`; $("#pcbar").style.width = (IDS.length ? 100 * n / IDS.length : 0) + "%";
  }
  const done = id => { if (!S.res[id]) S.res[id] = 1; progress(); };
  const fbk = (row, m) => { const f = $(".fb", row); if (!f) return; m = m || ["Try again.", "Essaie encore."]; f.className = "fb bad"; f.innerHTML = T(m[0], m[1]); };

  /* ---------- a question with options (★ two or three choices, ★★ + a trap, ★★★ typed when "typed" is allowed) ---------- */
  const CH = {};
  function choice(id, o) {
    IDS.push(id); CH[id] = o; const ok = !!S.res[id], st = stars(), typed = o.acc && st >= 3;
    const opts = o.opts.concat(st >= 2 && o.trap ? [o.trap] : []);
    const body = typed
      ? `<div class="tyrow"><input class="typed${ok ? " right" : ""}"${ok ? ` value="${esc(o.a)}" disabled` : ""} placeholder="${esc(o.placeholder || "Write here")}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"><button type="button" class="btn" data-chk${ok ? " disabled" : ""}>Check</button></div>`
      : `<div class="opts">${(o.fixed ? opts : shuffle(opts)).map(x => `<button type="button" class="opt${ok && x === o.a ? " right" : ""}"${ok ? " disabled" : ""} data-o="${esc(x)}">${esc(x)}</button>`).join("")}</div>`;
    return `<div class="qrow${ok ? " ok" : ""}" data-ch="${id}">${o.prompt ? `<p class="gapq">${o.prompt}</p>` : ""}${body}<p class="fb"></p>${o.after ? `<div class="after"${ok ? "" : " hidden"}>${o.after}</div>` : ""}</div>`;
  }
  function solve(row, id) {
    const o = CH[id]; row.classList.add("ok");
    $$(".opt", row).forEach(b => { b.disabled = true; b.classList.remove("wrong"); if (b.dataset.o === o.a) b.classList.add("right"); });
    const inp = $("input", row); if (inp) { inp.className = "typed right"; inp.disabled = true; const c = $("[data-chk]", row); if (c) c.disabled = true; }
    const af = $(".after", row); if (af) af.hidden = false;
    const f = $(".fb", row); if (f) { f.className = "fb good"; f.textContent = o.ok || "✓"; }
    done(id); if (o.onOk) o.onOk(row);
  }



  /* ---------- Step 1 · before watching ---------- */
  const WORDS = [
    {id: "v1", w: "invisible", a: "you can't see it", o: ["it's very big", "it's very fast"]},
    {id: "v2", w: "hoofprints", a: "marks of a horse's feet in the snow", o: ["a horse's hat", "a horse's food"]},
    {id: "v3", w: "to ride a horse", a: "to sit on a horse and travel", o: ["to draw a horse", "to buy a horse"]},
    {id: "v4", w: "a field", a: "a big area of grass on a farm", o: ["a room in a house", "a road in a town"]},
    {id: "v5_4", w: "to outgrow something", a: "to become too old or too big for it", o: ["to grow vegetables", "to forget something"]}
  ];
  function renderBefore() {
    const four = is4(), list = WORDS.filter(x => four || !x.id.endsWith("_4"));
    $("#before").innerHTML = `<div class="card-h"><h3 lang="en">A Disney Holiday Short: The Invisible Horse</h3></div>
      <p class="consigne" data-fr="Voici la présentation du film par Disney. Lis-la, puis trouve le sens des mots.">Here is Disney's description of the film. Read it, then find the meaning of the words.</p>
      <blockquote class="quote" lang="en">“Just when Jack begins to think he's too old for Christmas, he befriends an invisible creature that reminds him of what makes Christmas so magical.”<small>Disney, YouTube, 9 November 2026</small></blockquote>
      ${list.map(x => choice(x.id, {prompt: `<b lang="en">${esc(x.w)}</b> = …`, opts: [x.a, x.o[0]], trap: x.o[1], a: x.a})).join("")}
      ${choice("p1", {prompt: T("Predict: how does Jack feel about Christmas at the start?", "Imagine : que pense Jack de Noël au début ?"), opts: ["He thinks he's too old for it.", "He loves it."], trap: "He has never heard of it.", a: "He thinks he's too old for it."})}`;
  }

  /* ---------- Step 2 · watch the film and order the scenes ---------- */
  const VID = "9TJXo63g6JA";
  const SCENES = [
    {e: "📱", t: "Jack is on his phone. He isn't interested in Christmas."},
    {e: "🐾", t: "He sees hoofprints in the snow, but there is no horse!"},
    {e: "💬", t: "At school, he tells a friend about the invisible horse."},
    {e: "🤠", t: "He rides the invisible horse across the fields."},
    {e: "❄️", t: "The snow falls on the horse: now you can see it!"},
    {e: "✨", t: "At night, Jack and his little sister look up at the sky."}
  ];
  let SORDER = null;
  function renderVideo() {
    $("#video").innerHTML = `<div class="video"><div class="vt"><b>A Disney Holiday Short: The Invisible Horse</b><small>${T("Disney, 2026 · director: Dougal Wilson · 3 minutes", "Disney, 2026 · réalisateur : Dougal Wilson · 3 minutes")}</small></div>
      <div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${VID}?rel=0&modestbranding=1&playsinline=1&cc_load_policy=1&cc_lang_pref=en&hl=en" title="A Disney Holiday Short: The Invisible Horse" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <p class="after">${T("English subtitles are on. There are very few words in the film: watch carefully! If you can't see the subtitles, click CC.", "Les sous-titres anglais sont activés. Il y a très peu de paroles dans le film : observe bien ! Si tu ne vois pas les sous-titres, clique sur CC.")}</p>
      <a class="vlink" href="https://www.youtube.com/watch?v=${VID}" target="_blank" rel="noopener">${T("The video doesn't play? Open it on YouTube", "La vidéo ne se lance pas ? Ouvre-la sur YouTube")}</a></div>`;
  }
  function renderOrder() {
    IDS.push("o1");
    const ok = !!S.res.o1;
    if (!SORDER) SORDER = shuffle(SCENES.map((_, i) => i));
    const shown = ok ? SCENES.map((_, i) => i) : SORDER;
    $("#order").innerHTML = `<div class="card-h"><h3>${T("Put the scenes in order: tap them from 1 to 6", "Remets les scènes dans l'ordre : touche-les de 1 à 6")}</h3>${ok ? `<span class="done-tag">✓</span>` : ""}</div>
      <div class="scenes">${shown.map(i => { const n = ok ? i + 1 : S.ord.indexOf(i) + 1; return `<button type="button" class="scn2${ok ? " right" : n ? " on" : ""}" data-sc="${i}"${ok ? " disabled" : ""}>${n ? `<span class="n">${n}</span>` : ""}<span class="e" aria-hidden="true">${SCENES[i].e}</span><span lang="en">${esc(SCENES[i].t)}</span></button>`; }).join("")}</div>
      ${ok ? "" : `<div class="actions"><button type="button" class="btn" data-ochk>Check</button><button type="button" class="btn lite" data-oclr>Start again</button></div>`}<p class="fb" id="ofb"></p>`;
  }

  /* ---------- Step 3 · true or false ---------- */
  const TF = [
    {id: "f1", s: "The story takes place in a big city.", a: false},
    {id: "f2", s: "There is snow on the ground.", a: true},
    {id: "f3", s: "Jack often wears a cowboy hat.", a: true},
    {id: "f4", s: "Jack's friend at school believes him.", a: false},
    {id: "f5", s: "Jack has a little sister.", a: true},
    {id: "f6", s: "At the end, Jack is wearing a Santa hat.", a: true},
    {id: "f7_4", s: "Jack never sees the horse's shape.", a: false},
    {id: "f8_4", s: "At the end, Jack still thinks he's too old for Christmas.", a: false}
  ];
  function renderTF() {
    const list = TF.filter(x => is4() || !x.id.endsWith("_4"));
    $("#tf").innerHTML = `<div class="card-h"><h3>${T("True or false?", "Vrai ou faux ?")}</h3></div>
      ${list.map(x => choice(x.id, {prompt: `<span lang="en">${esc(x.s)}</span>`, opts: ["True", "False"], fixed: true, a: x.a ? "True" : "False"})).join("")}
      <p class="after">${T("At school, Jack says: “It was an invisible horse.” His friend answers: “That's ridiculous.”", "À l'école, Jack dit : « It was an invisible horse. » Son ami répond : « That's ridiculous. »")}</p>`;
  }

  /* ---------- Step 4 · tell the story ---------- */
  const TELL = [
    {id: "s1", p: "At the start, Jack ___ bored with Christmas.", v: "be", a: "was", o: ["were", "is"], trap: "has been"},
    {id: "s2", p: "One morning, he ___ hoofprints in the snow.", v: "see", a: "saw", o: ["seed", "see"], trap: "has seen"},
    {id: "s3", p: "At school, his friend ___ at his story.", v: "laugh", a: "laughed", o: ["laught", "laughs"], trap: "has laughed"},
    {id: "s4", p: "Then Jack ___ the invisible horse across the fields.", v: "ride", a: "rode", o: ["rided", "ride"], trap: "has ridden"},
    {id: "s5", p: "The snow ___ on the horse, and his sister saw it too.", v: "fall", a: "fell", o: ["falled", "fall"], trap: "has fallen"},
    {id: "s6_4", p: "Now Jack is happy: he ___ the magic of Christmas.", v: "find", a: "has found", o: ["found", "has find"], trap: "have found"},
    {id: "s7_4", p: "“I ___ never ___ an invisible horse before!” he says.", v: "see", a: "have … seen", o: ["have … saw", "did … see"], trap: "has … seen"}
  ];
  function renderTell() {
    const four = is4(), list = TELL.filter(x => four || !x.id.endsWith("_4"));
    $("#tell").innerHTML = `<div class="card-h"><h3>${four ? T("Tell the story: past simple or present perfect?", "Raconte l'histoire : prétérit ou present perfect ?") : T("Tell the story in the past simple", "Raconte l'histoire au prétérit")}</h3></div>
      ${four ? `<p class="after">${T("Careful: the last two sentences are about <i>now</i>.", "Attention : les deux dernières phrases parlent de maintenant.")}</p>` : ""}
      ${list.map(x => choice(x.id, {prompt: esc(x.p).replace(/___/g, "______") + ` <i class="after">(${esc(x.v)})</i>`, opts: [x.a].concat(x.o.slice(0, 1)).concat(stars() >= 2 ? x.o.slice(1) : []), trap: x.trap, a: x.a, acc: [x.a, x.a.replace(" … ", " ")], placeholder: "Write the verb(s)", onOk: row => { const g = $(".gapq", row); let k = 0; const parts = x.a.split(" … "); g.innerHTML = esc(x.p).replace(/___/g, () => `<b class="${x.a.startsWith("ha") ? "pp" : "ps"}">${esc(parts[k++] || "")}</b>`); }})).join("")}`;
    list.forEach(x => { if (S.res[x.id]) { const row = $(`[data-ch="${x.id}"]`); CH[x.id].onOk(row); } });
  }

  /* ---------- Step 5 · write ---------- */
  const MODEL = {
    "5e": "Dear diary, today was a magic day! This morning, I saw hoofprints in the snow, but there was no horse. Then I rode an invisible horse across the fields. My sister saw it too. I was so happy!",
    "4e": "Hi Sam! You said it was ridiculous, but listen: I've seen the invisible horse again! Yesterday I rode it across the fields, and then the snow fell on it, so my sister saw it too. I've never been so happy at Christmas!"
  };
  function analyse(t) {
    const x = " " + String(t || "").toLowerCase().replace(/[’‘`]/g, "'") + " ", four = is4();
    const n = (String(t || "").trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;
    const items = four ? [
      {ok: /\b(hi|hello|dear)\b/.test(x), en: "Start your message: Hi… / Dear…", fr: "Commence ton message : Hi… / Dear…"},
      {ok: /\b(ridiculous|believe|true|real)\b/.test(x), en: "Answer your friend: You said it was ridiculous, but…", fr: "Réponds à ton ami : You said it was ridiculous, but…"},
      {ok: /\b(i|we|she|he)('ve|'s| have| has)\s+(never\s+|just\s+|already\s+)?(\w+ed|seen|been|ridden|found|had|made|done|got|met|become)\b/.test(x), en: "The present perfect: I've seen… / I've never been…", fr: "Un present perfect : I've seen… / I've never been…"},
      {ok: /\b(yesterday|last|this morning|then)\b/.test(x) && /\b(saw|rode|fell|was|were|went|found|felt|laughed|followed|jumped|played)\b/.test(x), en: "The past simple with a time word: Yesterday, I rode…", fr: "Un prétérit avec un repère de temps : Yesterday, I rode…"}
    ] : [
      {ok: /\bdear diary\b/.test(x), en: "Start your diary: Dear diary,", fr: "Commence ton journal : Dear diary,"},
      {ok: /\b(today|this morning|yesterday|then|at the end)\b/.test(x), en: "Time words: this morning, then, at the end…", fr: "Des mots de temps : this morning, then, at the end…"},
      {ok: (x.match(/\b(saw|rode|fell|was|were|went|found|felt|laughed|followed|jumped|played|had|looked)\b/g) || []).length >= 3, en: "At least three verbs in the past simple: saw, rode, was…", fr: "Au moins trois verbes au prétérit : saw, rode, was…"},
      {ok: /\b(happy|surprised|excited|scared|amazed|sad|great|magic)\b/.test(x), en: "A feeling: I was so happy / surprised…", fr: "Un sentiment : I was so happy / surprised…"}
    ];
    return {n, items, all: items.every(i => i.ok)};
  }
  function renderWrite() {
    IDS.push("w1");
    const st = stars(), lv = L(), four = is4(), txt = S.txt["w" + lv] || "";
    const bank = ["hoofprints", "snow", "a field", "a cowboy hat", "my little sister", "invisible", "magic", "this morning", "then", "at the end", "saw", "rode", "fell", "was", "laughed"].concat(four ? ["I've seen", "I've never been", "You said…, but…", "Yesterday,"] : ["Dear diary,"]);
    $("#write").innerHTML = `<div class="xcard"><h3>${four ? T("Jack's message to his friend", "Le message de Jack à son ami") : T("Jack's diary", "Le journal de Jack")}</h3>
      ${four ? `<p class="consigne" data-fr="Tu es Jack. Ton ami a dit « That's ridiculous ». Écris-lui un message (environ 35 mots) : raconte ce qui s'est passé et ce que tu as vécu.">You are Jack. Your friend said “That's ridiculous”. Write him a message (about 35 words): tell him what happened and what you have experienced.</p>`
              : `<p class="consigne" data-fr="Tu es Jack. Le soir, tu écris dans ton journal (environ 30 mots) : raconte ta journée magique au prétérit.">You are Jack. In the evening, you write in your diary (about 30 words): tell your magic day in the past simple.</p>`}</div>
      ${st >= 3 ? "" : `<div class="help"><div><b>${T("Word bank", "Banque de mots")}</b><div class="bk" lang="en">${bank.map(w => `<span>${esc(w)}</span>`).join("")}</div></div></div>`}
      <label class="wc" id="wc"><span class="n" id="wn">0</span><span>${four ? T("words (about 35)", "mots (environ 35)") : T("words (about 30)", "mots (environ 30)")}</span></label>
      <textarea class="wr" id="wtxt" lang="en" spellcheck="false" aria-label="My text" placeholder="${four ? "Hi…" : "Dear diary, …"}">${esc(txt)}</textarea>
      <ul class="checks" id="wchk"></ul>
      <div class="bravo" id="wbravo" hidden>${T("🎉 Well done! Your text has everything. Listen to it, then download it.", "Bravo ! Ton texte a tout ce qu'il faut. Écoute-le, puis télécharge-le.")}</div>
      <div class="actions" id="wact"><button type="button" class="listen" id="wsay">▶ Listen to my text</button></div>
      <details class="ex2"><summary>${T("See an example", "Voir un exemple")}</summary><p lang="en">${esc(MODEL[lv])}</p><button type="button" class="listen" data-say="${esc(MODEL[lv])}">▶ Listen</button></details>`;
    if (window.ExportPDF) $("#wact").appendChild(ExportPDF.button("📄 My text in PDF", () => ({
      title: "The Invisible Horse", file: "The-Invisible-Horse",
      intro: "Ton texte se télécharge en PDF, avec ta liste de vérification.",
      build(d) {
        const a = analyse($("#wtxt").value), tx = $("#wtxt").value.trim();
        d.h(is4() ? "The Invisible Horse · Jack's message" : "The Invisible Horse · Jack's diary", 17);
        d.p(tx || "(no text)", {size: 13, lead: 1.9, gap: 6});
        d.p([[`${a.n} words`, "B"]], {size: 10.5, gap: 12});
        d.h("My checklist", 12.5);
        a.items.forEach(i => d.p([[i.ok ? "[x]  " : "[  ]  ", "B"], [i.en, "R"]], {size: 10.5, gap: 1}));
      }
    })));
    check();
  }
  let tmo = null;
  function check() {
    const box = $("#wtxt"); if (!box) return;
    const a = analyse(box.value), min = is4() ? 30 : 25;
    $("#wn").textContent = a.n;
    $("#wc").className = "wc" + (a.n >= min ? " good" : "");
    $("#wchk").innerHTML = a.items.map(i => `<li class="${i.ok ? "ok" : ""}"><span class="m" role="img" aria-label="${i.ok ? "done" : "to do"}">${i.ok ? "✓" : ""}</span><span>${T(esc(i.en), i.fr)}</span></li>`).join("");
    const good = a.all && a.n >= min;
    $("#wbravo").hidden = !good;
    if (good && !S.res.w1) done("w1");
  }
  document.addEventListener("input", e => {
    if (e.target.id === "wtxt") { S.txt["w" + L()] = e.target.value; clearTimeout(tmo); tmo = setTimeout(save, 300); check(); }
  });

  /* ---------- clicks ---------- */
  document.addEventListener("click", e => {
    const sp = e.target.closest("[data-say]"); if (sp) { say(sp.dataset.say); return; }
    if (e.target.closest("#wsay")) { const v = $("#wtxt").value.trim(); if (v) say(v.split(/(?<=[.!?])\s+|\n+/)); return; }
    const sc = e.target.closest("[data-sc]");
    if (sc && !S.res.o1) { const i = +sc.dataset.sc, k = S.ord.indexOf(i); if (k >= 0) S.ord.splice(k, 1); else S.ord.push(i); save(); renderOrder(); return; }
    if (e.target.closest("[data-oclr]")) { S.ord = []; save(); renderOrder(); return; }
    if (e.target.closest("[data-ochk]")) {
      const f = $("#ofb");
      if (S.ord.length < SCENES.length) { f.className = "fb bad"; f.innerHTML = T("Number all the scenes first.", "Numérote d'abord toutes les scènes."); return; }
      if (S.ord.every((v, k) => v === k)) { done("o1"); renderOrder(); $("#ofb").className = "fb good"; $("#ofb").textContent = "✓ Well done!"; say(SCENES.map(s => s.t)); }
      else { $$(".scn2").forEach(el => { const i = +el.dataset.sc; el.classList.toggle("wrong", S.ord.indexOf(i) !== i); }); f.className = "fb bad"; f.innerHTML = T("Some scenes are not in the right place (in red). Watch the film again!", "Certaines scènes ne sont pas à la bonne place (en rouge). Regarde le film encore une fois !"); }
      return;
    }
    const b = e.target.closest("[data-ch] .opt");
    if (b && !b.disabled) {
      const row = b.closest("[data-ch]"), id = row.dataset.ch, o = CH[id];
      if (b.dataset.o === o.a) solve(row, id); else { b.classList.add("wrong"); fbk(row); }
      return;
    }
    const c = e.target.closest("[data-ch] [data-chk]");
    if (c) {
      const row = c.closest("[data-ch]"), id = row.dataset.ch, o = CH[id], inp = $("input", row), got = norm(inp.value);
      if (!got) return;
      if ((o.acc || [o.a]).some(w => norm(w) === got)) solve(row, id); else { inp.className = "typed wrong"; fbk(row); }
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches("[data-ch] input")) { e.preventDefault(); const c = $("[data-chk]", e.target.closest("[data-ch]")); if (c) c.click(); }
  });

  /* ---------- level and version boxes ---------- */
  function renderLevel() {
    const k = K(), st = stars(), imp = imposed();
    $$("[data-st]").forEach(b => { b.setAttribute("aria-pressed", +b.dataset.st === st); b.disabled = imp; });
    $("#lvl-msg").innerHTML = k && k.admin ? "Mode professeur : choisissez le niveau et la version à prévisualiser."
      : imp ? T(`Your level, chosen by your teacher: ${"★".repeat(st)}.`, `Ton niveau, choisi par ton professeur : ${"★".repeat(st)}.`)
      : T("Free level: choose your challenge. ★ choices · ★★ choices + traps · ★★★ you write.", "Niveau libre : choisis ton défi. ★ choix · ★★ choix et pièges · ★★★ tu écris toi-même.");
    $("#ver-box").hidden = !admin();
    $$("[data-ver]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ver === L()));
  }
  $("#lvl-box").addEventListener("click", e => {
    const b = e.target.closest("[data-st]"), v = e.target.closest("[data-ver]");
    if (v && admin()) { S.ver = v.dataset.ver; save(); renderAll(true); return; }
    if (!b || b.disabled) return;
    if (admin()) S.pv = +b.dataset.st; else S.free = +b.dataset.st;
    save(); renderAll(true); document.dispatchEvent(new CustomEvent("level:change"));
  });
  let lastSig = null;
  function renderAll(force) {
    renderLevel();
    const sig = stars() + L(); if (!force && sig === lastSig) return; lastSig = sig;
    IDS = [];
    renderBefore(); renderVideo(); renderOrder(); renderTF(); renderTell(); renderWrite();
    progress();
    if (window.Consigne && Consigne.refresh) Consigne.refresh();
    if (window.SiteArt) $$("[data-art]").forEach(SiteArt.draw);
  }
  if (C()) C().mountPicker($("#class-box"));
  renderAll(true);
  document.addEventListener("classes:ready", () => renderAll());
  document.addEventListener("classes:change", () => renderAll());
  try { speechSynthesis.getVoices(); } catch (e) {}
})();
