/* Christmas · Snow or sun? — end-of-year lesson, 5e and 4e, authentic sources.
   Step 1 the Trafalgar Square tree (Greater London Authority / Westminster), 2 the John Lewis 2026 advert,
   3 Christmas in Australia (SBS, adapted), 4 British traditions, 5 write a Christmas card.
   Version 5e or 4e from the class code (the teacher previews both); level ★ / ★★ / ★★★ as on the other pages.
   Progress is saved on the device (localStorage "xmas": res = items done, n / t = done / total for the current version). */
(function () {
  const KEY = "xmas";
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

  /* ---------- Step 1 · the Trafalgar Square tree ---------- */
  function treeSvg() {
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><rect x="52" y="124" width="16" height="20" rx="2" fill="#7a4a1d"/>
      <polygon points="60,10 20,60 40,60 12,100 36,100 6,128 114,128 84,100 108,100 80,60 100,60" fill="#16804a"/>
      ${[[60, 36], [44, 70], [76, 72], [32, 108], [60, 98], [88, 110], [50, 118], [72, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${i % 2 ? "#ffd23f" : "#fff6c9"}"/>`).join("")}
      <polygon points="${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; return (60 + 9 * Math.cos(a)).toFixed(1) + "," + (12 + 9 * Math.sin(a)).toFixed(1); }).join(" ")}" fill="#ffd23f"/></svg>`;
  }
  function renderTree() {
    const four = is4();
    const text = four
      ? `<p>Every year since 1947, the people of Norway <b>have given</b> the people of London a Christmas tree. This gift says thank you for Britain's help during the Second World War.</p>
         <p>The tree comes from the forests near Oslo. This year's tree is called “Jolly Cheery”: it is 21 metres tall and about 75 years old. The lights <b>were switched on</b> on 3 December, and the tree stays in Trafalgar Square until 5 January. Then it is recycled.</p>`
      : `<p>Every year since 1947, Norway gives London a Christmas tree. It says thank you for Britain's help during the Second World War.</p>
         <p>This year's tree is called “Jolly Cheery”. It is 21 metres tall and about 75 years old. It stays in Trafalgar Square, in London, until 5 January.</p>`;
    const qs = [
      choice("t1", {prompt: "Where is the tree?", opts: ["In Trafalgar Square, in London", "In a forest near Oslo"], trap: "In Paris", a: "In Trafalgar Square, in London"}),
      choice("t2", {prompt: "Which country gives the tree?", opts: ["Norway", "Britain"], trap: "Australia", a: "Norway", acc: ["Norway"], placeholder: "Write the country"}),
      choice("t3", {prompt: "Why?", opts: ["To say thank you for Britain's help during the Second World War", "Because there are no trees in London"], trap: "Because it's cold in Norway", a: "To say thank you for Britain's help during the Second World War"}),
      choice("t4", {prompt: "How tall is “Jolly Cheery”?", opts: ["21 metres", "75 metres"], trap: "12 metres", a: "21 metres", acc: ["21 metres", "21 meters", "21 m", "21"], placeholder: "… metres"})
    ];
    if (four) qs.push(choice("t5_4", {prompt: "“The people of Norway <b>have given</b> London a tree every year since 1947.” Why the present perfect?", opts: ["It started in the past and it's still true now", "It happened once, in 1947, and it's finished"], a: "It started in the past and it's still true now"}));
    $("#tree").innerHTML = `<div class="facts"><div class="tree">${treeSvg()}</div>
      <div class="article" lang="en">${text}</div></div>
      <p class="src">${T("Adapted from: <a href=\"https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/trafalgar-square/christmas\" target=\"_blank\" rel=\"noopener\">Christmas at Trafalgar Square</a> (Greater London Authority) and <a href=\"https://www.westminster.gov.uk/news/trafalgar-square-christmas-tree-embarks-its-journey-oslo-london\" target=\"_blank\" rel=\"noopener\">Westminster City Council</a>, 2026.", "Adapté de deux sites officiels de Londres.")}</p>
      ${qs.join("")}`;
  }

  /* ---------- Step 2 · the John Lewis advert ---------- */
  const SCENES = [
    {e: "🏠", t: "On Christmas Eve, Gloria's family arrives at her house."},
    {e: "😩", t: "The children are bored and they make a mess."},
    {e: "🐶", t: "Gloria finds her old toy dog, Pickles, in the attic."},
    {e: "🗣️", t: "Pickles comes to life: “You can do better than cash!”"},
    {e: "🛺", t: "Gloria and Pickles go to John Lewis by tuk-tuk."},
    {e: "🎁", t: "On Christmas morning, the children get a key to the “Gran Cave”."}
  ];
  let SORDER = null;
  // The advert, embedded (privacy-enhanced YouTube player); the link is a fallback if the player is blocked
  const VID = "En1dtpHBXqo";
  function renderVideo() {
    $("#video").innerHTML = `<div class="video"><div class="vt"><b>John Lewis · “Gloria and Pickles” (Christmas 2026)</b><small>${T("The 20th John Lewis Christmas advert · watch it twice: first without sound, then with sound", "La 20e pub de Noël John Lewis · à regarder deux fois : d'abord sans le son, puis avec")}</small></div>
      <div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${VID}?rel=0&modestbranding=1&playsinline=1" title="John Lewis Christmas advert 2026" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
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
  // tell the story: past simple (5e) + present perfect constat (4e)
  const TELL = [
    {id: "s1", p: "On Christmas Eve, Gloria's family ___ to her house.", v: "come", a: "came", o: ["comed", "come"], trap: "has come"},
    {id: "s2", p: "The children ___ bored, so they ___ a mess.", v: "be / make", a: "were … made", o: ["was … maked", "are … make"], trap: "were … maked"},
    {id: "s3", p: "Gloria ___ her old toy dog, Pickles, in the attic.", v: "find", a: "found", o: ["finded", "find"], trap: "founded"},
    {id: "s4", p: "Pickles ___: “You can do better than cash!”", v: "say", a: "said", o: ["sayed", "says"], trap: "sayd"},
    {id: "s5", p: "They ___ to John Lewis by tuk-tuk.", v: "go", a: "went", o: ["goed", "go"], trap: "wented"},
    {id: "s6", p: "On Christmas morning, Gloria ___ the children a key.", v: "give", a: "gave", o: ["gived", "give"], trap: "has gave"},
    {id: "s7_4", p: "Look! Gloria ___ a “Gran Cave” for the children!", v: "make", a: "has made", o: ["made", "has make"], trap: "have made"},
    {id: "s8_4", p: "Oh no! The children ___ a mess in Gloria's study!", v: "make", a: "have made", o: ["made", "has made"], trap: "have make"}
  ];
  function renderTell() {
    const four = is4(), list = TELL.filter(x => four || !x.id.endsWith("_4"));
    $("#tell").innerHTML = `<div class="card-h"><h3>${four ? T("Tell the story: past simple or present perfect?", "Raconte l'histoire : prétérit ou present perfect ?") : T("Tell the story in the past simple", "Raconte l'histoire au prétérit")}</h3></div>
      ${four ? `<p class="after">${T("Careful: the last two sentences are what you <i>see now</i>.", "Attention : les deux dernières phrases décrivent ce que l'on voit maintenant.")}</p>` : ""}
      ${list.map(x => choice(x.id, {prompt: esc(x.p).replace(/___/g, "______") + ` <i class="after">(${esc(x.v)})</i>`, opts: [x.a].concat(x.o.slice(0, 1)).concat(stars() >= 2 ? x.o.slice(1) : []), trap: x.trap, a: x.a, acc: [x.a, x.a.replace(" … ", " ")], placeholder: "Write the verb(s)", onOk: row => { const g = $(".gapq", row); let k = 0; const parts = x.a.split(" … "); g.innerHTML = esc(x.p).replace(/___/g, () => `<b class="${x.a.startsWith("ha") ? "pp" : "ps"}">${esc(parts[k++] || "")}</b>`); }})).join("")}`;
    list.forEach(x => { if (S.res[x.id]) { const row = $(`[data-ch="${x.id}"]`); CH[x.id].onOk(row); } });
  }
  function renderCash() {
    IDS.push("c1");
    const ok = !!S.res.c1, st = stars();
    $("#cash").innerHTML = `<div class="card-h"><h3>${T("And you? Cash or a present?", "Et toi ? De l'argent ou un cadeau ?")}</h3>${ok ? `<span class="done-tag">✓</span>` : ""}</div>
      <p class="after">${T("The message of the advert: “Don't give up on giving.” John Lewis asked grandparents: 52% give cash because they don't know what their grandchildren want.", "Le message de la pub : « N'abandonnez pas l'idée d'offrir. » D'après une étude de John Lewis, 52 % des grands-parents donnent de l'argent car ils ne savent pas quoi offrir.")}</p>
      ${st < 3 ? `<p class="hint-w" lang="en">I prefer cash / a present because… · I think… · It's more fun / more useful / more personal</p>` : ""}
      <input class="typed" id="cashtxt" lang="en" placeholder="I prefer… because…" autocomplete="off" spellcheck="false" value="${esc(S.txt.cash || "")}">
      <div class="actions"><button type="button" class="btn" data-cash>OK</button></div><p class="fb" id="cashfb"></p>`;
  }

  /* ---------- Step 3 · Christmas in Australia (SBS, adapted) ---------- */
  function renderRead() {
    const four = is4();
    const t5 = `<p>In Australia, Christmas is in <b>summer</b>! It's hot and it's the school holidays.</p>
      <p>On 25 December, families have Christmas lunch together. They eat ham, seafood and <b>pavlova</b>, a big cake with cream and fruit.</p>
      <p>In the afternoon, a lot of people go to the beach. They swim, play cricket on the sand or have a barbecue.</p>
      <p>Australians also decorate a Christmas tree and sing carols, like in Britain. The next day is <b>Boxing Day</b>: many people watch a big cricket match on TV.</p>`;
    const t4 = `<p>In Australia, Christmas isn't a winter holiday: it's in the middle of <b>summer</b>, during the school holidays, and it is often very hot.</p>
      <p>On 25 December, families usually get together around lunch. It's often a casual meal: ham, seafood, pudding and <b>pavlova</b>, a big cake with cream and fruit. Australia is a multicultural country, so many families bring their own dishes and traditions to the table.</p>
      <p>Because the weather is hot, people spend a lot of time outdoors: they go to the beach, have a barbecue in the garden or a picnic in the park.</p>
      <p>On <b>Boxing Day</b>, the day after Christmas, a lot of Australians have another barbecue and watch the Boxing Day Test, a famous cricket match.</p>`;
    $("#read").innerHTML = `<div class="card-h"><h3 lang="en">What's Christmas like in Australia?</h3><button type="button" class="listen" data-say="${esc((four ? t4 : t5).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())}">▶ Listen</button></div>
      <div class="article" lang="en">${four ? t4 : t5}</div>
      <p class="src">${T("Adapted from: Audrey Bourget, <a href=\"https://www.sbs.com.au/language/english/en/article/whats-christmas-like-in-australia/hsykfkfcu\" target=\"_blank\" rel=\"noopener\">“What's Christmas like in Australia?”</a>, SBS (Australian public television).", "Adapté d'un article de SBS, la télévision publique australienne.")}</p>`;
  }
  const TF = [
    {id: "f1", s: "In Australia, Christmas is in winter.", a: false},
    {id: "f2", s: "Families have Christmas lunch together.", a: true},
    {id: "f3", s: "Pavlova is a kind of fish.", a: false},
    {id: "f4", s: "A lot of people go to the beach.", a: true},
    {id: "f5", s: "Boxing Day is the day before Christmas.", a: false},
    {id: "f6_4", s: "All Australian families eat the same food at Christmas.", a: false},
    {id: "f7_4", s: "Many people watch a cricket match on Boxing Day.", a: true}
  ];
  function renderTF() {
    const list = TF.filter(x => is4() || !x.id.endsWith("_4"));
    $("#tf").innerHTML = `<div class="card-h"><h3>${T("True or false?", "Vrai ou faux ?")}</h3></div>
      ${list.map(x => choice(x.id, {prompt: esc(x.s), opts: ["True", "False"], fixed: true, a: x.a ? "True" : "False"})).join("")}`;
  }
  const CMP = [
    {id: "m1", s: "It's cold.", a: "London"},
    {id: "m2", s: "It's summer.", a: "Australia"},
    {id: "m3", s: "People go to the beach on Christmas Day.", a: "Australia"},
    {id: "m4", s: "There's a big tree from Norway.", a: "London"},
    {id: "m5", s: "Families give presents.", a: "Both"},
    {id: "m6", s: "People eat pavlova.", a: "Australia"},
    {id: "m7_4", s: "People sing carols around the tree.", a: "Both"}
  ];
  function renderCmp() {
    const list = CMP.filter(x => is4() || !x.id.endsWith("_4"));
    $("#cmp").innerHTML = `<div class="card-h"><h3>${T("London, Australia or both?", "Londres, l'Australie ou les deux ?")}</h3></div>
      ${list.map(x => choice(x.id, {prompt: esc(x.s), opts: ["London", "Australia", "Both"], fixed: true, a: x.a})).join("")}
      <div class="qrow"><p class="gapq">${T("And in French Guiana? Write two sentences.", "Et en Guyane ? Écris deux phrases.")}</p>
      ${stars() < 3 ? `<p class="hint-w" lang="en">In French Guiana, Christmas is… / It's hot, like in Australia, but… / We eat… / We go to…</p>` : ""}
      <input class="typed" id="gftxt" lang="en" placeholder="In French Guiana, …" autocomplete="off" spellcheck="false" value="${esc(S.txt.gf || "")}">
      <div class="actions"><button type="button" class="btn" data-gf>OK</button></div><p class="fb" id="gffb"></p></div>`;
    IDS.push("g1");
  }

  /* ---------- Step 4 · British traditions ---------- */
  const CARDS = [
    {e: "🎉", n: "Christmas crackers", b: "A paper tube with a little bang! Two people pull it. Inside, there is a paper hat, a joke and a small toy.", fr: "Une papillote qui fait « pan » quand on tire à deux."},
    {e: "🧶", n: "Christmas Jumper Day", b: "In December, pupils and adults wear a funny Christmas jumper and give money to the charity Save the Children. In 2026, it was on Thursday 10 December.", fr: "Le jour du pull de Noël, pour une association."},
    {e: "🥧", n: "Mince pies", b: "Small pies with dried fruit. Children leave one for Father Christmas on Christmas Eve, with a carrot for his reindeer.", fr: "Petites tartes aux fruits secs."},
    {e: "📺", n: "The King's Christmas message", b: "On 25 December at 3 pm, the King speaks to the country on TV and on the radio.", fr: "Le discours du roi à la télévision."},
    {e: "🛍️", n: "Boxing Day", b: "26 December is a holiday too. People see their family, watch football or go to the sales.", fr: "Le 26 décembre, un autre jour férié."},
    {e: "🎆", n: "Hogmanay", b: "New Year's Eve in Scotland: big street parties and fireworks. At midnight, people hold hands and sing “Auld Lang Syne”.", fr: "Le réveillon du Nouvel An en Écosse."}
  ];
  function renderFlip() {
    S.open = S.open || [];
    $("#flip").innerHTML = CARDS.map((c, i) => `<button type="button" class="fc${S.open.includes(i) ? " open" : ""}" data-fc="${i}"><span class="e" aria-hidden="true">${c.e}</span><b lang="en">${esc(c.n)}</b><span class="back" lang="en">${esc(c.b)}${stars() < 2 ? `<br><i class="after">🇫🇷 ${esc(c.fr)}</i>` : ""}</span><span class="tap">${T("Tap to turn over", "Touche pour retourner")}</span></button>`).join("");
  }
  const QUIZ = [
    {id: "q1", p: "On 26 December, it's…", a: "Boxing Day", o: ["Hogmanay"], trap: "Christmas Eve"},
    {id: "q2", p: "You pull it with a friend: bang! It's a…", a: "Christmas cracker", o: ["mince pie"], trap: "Christmas jumper"},
    {id: "q3", p: "Children leave it for Father Christmas: a…", a: "mince pie", o: ["cracker"], trap: "turkey"},
    {id: "q4", p: "In Scotland, New Year's Eve is called…", a: "Hogmanay", o: ["Boxing Day"], trap: "Halloween"},
    {id: "q5_4", p: "Who speaks on TV on Christmas Day at 3 pm?", a: "The King", o: ["The Prime Minister"], trap: "Father Christmas"}
  ];
  function renderQuiz() {
    const list = QUIZ.filter(x => is4() || !x.id.endsWith("_4"));
    $("#quiz").innerHTML = `<div class="card-h"><h3>Quiz</h3></div>${list.map(x => choice(x.id, {prompt: esc(x.p), opts: [x.a].concat(x.o), trap: x.trap, a: x.a})).join("")}`;
  }

  /* ---------- Step 5 · a Christmas card to a pen friend in London ---------- */
  const MODEL = {
    "5e": "Dear Tom,\nMerry Christmas from French Guiana! Here, Christmas is very hot, like in Australia. We don't have snow, but we have a big Christmas tree. On Christmas Eve, we eat with my family and we dance. Last Christmas, I got a new football and I played on the beach with my cousins.\nHappy New Year!\nLéa",
    "4e": "Dear Tom,\nMerry Christmas from French Guiana! Here, Christmas is in the rainy season and it's very hot, so we never wear Christmas jumpers! On Christmas Eve, we have a big dinner with my family and we dance until midnight. Last Christmas, I got a new phone and we went to the beach. I've never seen snow: is it cold in London?\nHappy New Year!\nLéa"
  };
  function analyse(t) {
    const x = " " + String(t || "").toLowerCase().replace(/[’‘`]/g, "'") + " ", four = is4();
    const n = (String(t || "").trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;
    const items = [
      {ok: /\bdear\b|\bhi\b|\bhello\b/.test(x), en: "Start with Dear… / Hi…", fr: "Commence par Dear… ou Hi…"},
      {ok: /merry christmas|happy christmas/.test(x), en: "Merry Christmas!", fr: "Souhaite un joyeux Noël."},
      {ok: /\bhot\b|\bsun\b|\bsunny\b|\brain\b|\bsnow\b|\bweather\b/.test(x), en: "The weather at Christmas in French Guiana", fr: "Le temps qu'il fait à Noël en Guyane."},
      {ok: /\b(we|i) (eat|have|go|sing|dance|play|decorate|visit|open|watch|celebrate|give|get|listen|wear)\b/.test(x), en: "A tradition: At Christmas, we… (present simple)", fr: "Une tradition au présent simple : At Christmas, we…"},
      {ok: /last (christmas|year|december)/.test(x) && /\b(went|got|had|ate|played|danced|visited|was|were|saw|made|gave|opened|watched|stayed|sang|did)\b/.test(x), en: "A memory: Last Christmas, I… (past simple)", fr: "Un souvenir au prétérit : Last Christmas, I…"},
      {ok: /happy new year/.test(x), en: "Happy New Year!", fr: "Souhaite une bonne année."}
    ];
    if (four) items.splice(5, 0, {ok: /\b(i|we|you|they)('ve| have| haven't| have not)\s+(never\s+|already\s+|just\s+)?(\w+ed|been|seen|had|got|made|done|eaten|gone|bought|written|given|found|lost|forgotten|met)\b|\b(he|she|it)('s| has| hasn't| has not)\s+(never\s+|already\s+|just\s+)?(\w+ed|been|seen|had|got|made|done|eaten|gone|bought|written|given|found)\b/.test(x), en: "The present perfect: I've never seen snow…", fr: "Un present perfect : I've never seen snow…"});
    return {n, items, all: items.every(i => i.ok)};
  }
  function renderWrite() {
    IDS.push("w1");
    const st = stars(), lv = L(), txt = S.txt["card" + lv] || "";
    const frame = `<div><b>${T("Card frame", "Trame de la carte")}</b><ul lang="en"><li>Dear …,</li><li>Merry Christmas from French Guiana!</li><li>Here, Christmas is… / It's…</li><li>At Christmas, we… / On Christmas Eve, we…</li><li>Last Christmas, I…</li>${is4() ? "<li>I've never… / We've just…</li>" : ""}<li>Happy New Year! + your name</li></ul></div>`;
    const bank = `<div><b>${T("Word bank", "Banque de mots")}</b><div class="bk" lang="en">${["hot", "sunny", "rainy", "the beach", "a big dinner", "my family", "my cousins", "dance", "presents", "fireworks", "midnight", "Christmas Eve", "a Christmas tree", "got", "went", "ate", "had", "played"].concat(is4() ? ["I've never seen", "I've just got", "like in Australia", "but", "so"] : []).map(w => `<span>${esc(w)}</span>`).join("")}</div></div>`;
    $("#write").innerHTML = `<div class="xcard"><h3>${T("Write a Christmas card to your pen friend in London", "Écris une carte de vœux à ton correspondant de Londres")}</h3>
      <p class="consigne" data-fr="Raconte comment on fête Noël chez toi, en Guyane : le temps, une tradition, un souvenir de l'an dernier. Termine par tes vœux pour la nouvelle année.">Tell your friend about Christmas at home, in French Guiana: the weather, a tradition, a memory of last Christmas. Finish with your wishes for the New Year.</p></div>
      ${st >= 3 ? "" : `<div class="help">${st < 2 ? frame : ""}${bank}</div>`}
      <label class="wc" id="wc"><span class="n" id="wn">0</span><span>${T("words (about 40)", "mots (environ 40)")}</span></label>
      <textarea class="wr" id="wtxt" lang="en" spellcheck="false" aria-label="My card" placeholder="Dear …,">${esc(txt)}</textarea>
      <ul class="checks" id="wchk"></ul>
      <div class="bravo" id="wbravo" hidden>${T("🎄 Well done! Your card has everything. Listen to it, then download it.", "Bravo ! Ta carte a tout ce qu'il faut. Écoute-la, puis télécharge-la.")}</div>
      <div class="actions" id="wact"><button type="button" class="listen" id="wsay">▶ Listen to my card</button></div>
      <details class="ex2"><summary>${T("See an example", "Voir un exemple")}</summary><p lang="en" style="white-space:pre-line">${esc(MODEL[lv])}</p><button type="button" class="listen" data-say="${esc(MODEL[lv].replace(/\n/g, " | "))}">▶ Listen</button></details>`;
    if (window.ExportPDF) $("#wact").appendChild(ExportPDF.button("📄 My card in PDF", () => ({
      title: "My Christmas card", file: "My-Christmas-card",
      intro: "Ta carte se télécharge en PDF, avec ta liste de vérification.",
      build(d) {
        const a = analyse($("#wtxt").value), tx = $("#wtxt").value.trim();
        d.h("My Christmas card · Snow or sun?", 17);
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
    const a = analyse(box.value);
    $("#wn").textContent = a.n;
    $("#wc").className = "wc" + (a.n >= 30 ? " good" : "");
    $("#wchk").innerHTML = a.items.map(i => `<li class="${i.ok ? "ok" : ""}"><span class="m" role="img" aria-label="${i.ok ? "done" : "to do"}">${i.ok ? "✓" : ""}</span><span>${T(esc(i.en), i.fr)}</span></li>`).join("");
    const good = a.all && a.n >= 30;
    $("#wbravo").hidden = !good;
    if (good && !S.res.w1) done("w1");
  }
  document.addEventListener("input", e => {
    if (e.target.id === "wtxt") { S.txt["card" + L()] = e.target.value; clearTimeout(tmo); tmo = setTimeout(save, 300); check(); }
  });

  /* ---------- clicks ---------- */
  document.addEventListener("click", e => {
    const sp = e.target.closest("[data-say]"); if (sp) { say(sp.dataset.say.split(" | ")); return; }
    if (e.target.closest("#wsay")) { const v = $("#wtxt").value.trim(); if (v) say(v.split(/(?<=[.!?])\s+|\n+/)); return; }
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
      return;
    }
    // Step 2: order the scenes
    const sc = e.target.closest("[data-sc]");
    if (sc && !S.res.o1) { const i = +sc.dataset.sc, k = S.ord.indexOf(i); if (k >= 0) S.ord.splice(k, 1); else S.ord.push(i); save(); renderOrder(); return; }
    if (e.target.closest("[data-oclr]")) { S.ord = []; save(); renderOrder(); return; }
    if (e.target.closest("[data-ochk]")) {
      const f = $("#ofb");
      if (S.ord.length < SCENES.length) { f.className = "fb bad"; f.innerHTML = T("Number all the scenes first.", "Numérote d'abord toutes les scènes."); return; }
      const good = S.ord.every((v, k) => v === k);
      if (good) { done("o1"); renderOrder(); $("#ofb").className = "fb good"; $("#ofb").textContent = "✓ Well done!"; say(SCENES.map(s => s.t)); }
      else { $$(".scn2").forEach(el => { const i = +el.dataset.sc; el.classList.toggle("wrong", S.ord.indexOf(i) !== i); }); f.className = "fb bad"; f.innerHTML = T("Some scenes are not in the right place (in red). Watch the advert again!", "Certaines scènes ne sont pas à la bonne place (en rouge). Regarde la pub encore une fois !"); }
      return;
    }
    if (e.target.closest("[data-cash]")) {
      const v = $("#cashtxt").value.trim(), f = $("#cashfb"); S.txt.cash = v; save();
      if (v.split(/\s+/).length < 4 || !/\bbecause\b/i.test(v)) { f.className = "fb bad"; f.innerHTML = T("Write a full sentence with <i>because</i>.", "Écris une phrase complète avec because."); return; }
      done("c1"); f.className = "fb good"; f.textContent = "✓"; return;
    }
    if (e.target.closest("[data-gf]")) {
      const v = $("#gftxt").value.trim(), f = $("#gffb"); S.txt.gf = v; save();
      if ((v.match(/[.!?]/g) || []).length < 2 && v.split(/\s+/).length < 10) { f.className = "fb bad"; f.innerHTML = T("Write two sentences.", "Écris deux phrases."); return; }
      done("g1"); f.className = "fb good"; f.textContent = "✓"; return;
    }
    // Step 4: flip cards
    const fc = e.target.closest("[data-fc]");
    if (fc) { const i = +fc.dataset.fc; fc.classList.toggle("open"); S.open = S.open || []; if (!S.open.includes(i)) S.open.push(i); save(); if (fc.classList.contains("open")) say(CARDS[i].n + ". " + CARDS[i].b); return; }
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
    renderTree(); renderVideo(); renderOrder(); renderTell(); renderCash(); renderRead(); renderTF(); renderCmp(); renderFlip(); renderQuiz(); renderWrite();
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
