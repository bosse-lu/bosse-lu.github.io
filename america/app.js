/* Celebrations in America — a short extra lesson, 5e and 4e, authentic sources.
   Step 1 the Rockefeller Center Christmas tree (rockefellercenter.com), 2 Hanukkah, Christmas, Kwanzaa,
   3 New Year's Eve in Times Square (timessquarenyc.org), 4 a wish for the Times Square confetti.
   Version 5e or 4e from the class code (the teacher previews both); level ★ / ★★ / ★★★ as on the other pages.
   Progress is saved on the device (localStorage "usa": res = items done, n / t = done / total). */
(function () {
  const KEY = "usa";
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


  /* ---------- Step 1 · the Rockefeller Center tree ---------- */
  function treeSvg() {
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><rect x="52" y="124" width="16" height="20" rx="2" fill="#7a4a1d"/>
      <polygon points="60,14 22,62 40,62 14,100 36,100 8,128 112,128 84,100 106,100 80,62 98,62" fill="#16804a"/>
      ${[[60, 40], [44, 72], [76, 74], [32, 108], [60, 100], [88, 112], [50, 118], [72, 56]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${["#e63946", "#ffd23f", "#4cc9f0", "#f72585"][i % 4]}"/>`).join("")}
      <polygon points="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 5 : 12; return (60 + r * Math.cos(a)).toFixed(1) + "," + (13 + r * Math.sin(a)).toFixed(1); }).join(" ")}" fill="#ffd23f" stroke="#c99700"/></svg>`;
  }
  function renderTree() {
    const four = is4();
    const text = four
      ? `<p>Every year, a huge Christmas tree <b>arrives</b> at Rockefeller Center, in the heart of New York City. This year's tree is a Norway spruce from West Edmeston, a small town in the state of New York. It is 76 feet (23 metres) tall and about 75 years old.</p>
         <p>The tree <b>has</b> 50,000 coloured lights and a star with 3 million crystals on top. The lights <b>were switched on</b> on 2 December, and the tree stays there until mid-January. The tradition started in 1931, when the workers who were building Rockefeller Center decorated a small tree.</p>`
      : `<p>Every year, there is a big Christmas tree at Rockefeller Center, in New York City. This year, the tree comes from a small town in the state of New York. It is 23 metres tall and about 75 years old.</p>
         <p>It has 50,000 lights and a big star on top. The lights were switched on on 2 December. The tradition started in 1931!</p>`;
    const qs = [
      choice("t1", {prompt: "Where is the tree?", opts: ["In New York City", "In London"], trap: "In Washington", a: "In New York City"}),
      choice("t2", {prompt: "How tall is it?", opts: ["23 metres", "75 metres"], trap: "21 metres", a: "23 metres", acc: ["23 metres", "23 meters", "23 m", "23", "76 feet"], placeholder: "… metres"}),
      choice("t3", {prompt: "How many lights are there?", opts: ["50,000", "3 million"], trap: "5,000", a: "50,000", acc: ["50,000", "50000", "50 000", "fifty thousand"], placeholder: "Write the number"}),
      choice("t4", {prompt: "When did the tradition start?", opts: ["In 1931", "In 2026"], trap: "In 1947", a: "In 1931", acc: ["1931", "in 1931"], placeholder: "Write the year"})
    ];
    if (four) qs.push(choice("t5_4", {prompt: "London's tree comes from Norway. And New York's tree?", opts: ["It's a Norway spruce, but it comes from the state of New York", "It comes from Norway, like London's tree"], a: "It's a Norway spruce, but it comes from the state of New York"}));
    $("#tree").innerHTML = `<div class="facts"><div class="tree">${treeSvg()}</div>
      <div class="article" lang="en">${text}</div></div>
      <p class="src">${T("Adapted from: <a href=\"https://www.rockefellercenter.com/magazine/arts-culture/rockefeller-center-christmas-tree/\" target=\"_blank\" rel=\"noopener\">The Rockefeller Center Christmas Tree</a> (Rockefeller Center, New York), 2026.", "Adapté du site officiel du Rockefeller Center, à New York.")}</p>
      ${qs.join("")}`;
  }

  /* ---------- Step 2 · three celebrations in December ---------- */
  const FEST = [
    {k: "Hanukkah", e: "🕎", c: "#1d4ed8", t5: "Hanukkah is the Jewish Festival of Lights. It lasts 8 nights. Every night, families light one more candle on a menorah. They eat latkes (potato pancakes) and play with a dreidel, a spinning top. In 2026, it was from 4 to 12 December.",
      t4: "Hanukkah, the Jewish Festival of Lights, lasts eight nights. Each evening, families light one more candle on a menorah, so on the last night all the candles are lit. People often eat latkes, fried potato pancakes, and children play with a dreidel, a spinning top. In 2026, Hanukkah started on 4 December and finished on 12 December.",
      src: ["My Jewish Learning", "https://www.myjewishlearning.com/article/hanukkah/"]},
    {k: "Christmas", e: "🎄", c: "#16804a", t5: "On 24 December, children hang a stocking for Santa Claus. On 25 December, families open presents and have a big dinner, often with turkey or ham. Many houses have lights outside.",
      t4: "On Christmas Eve, American children hang a stocking by the fireplace and leave cookies and milk for Santa Claus. On Christmas Day, families open their presents and share a big dinner, often with turkey or ham. In many neighbourhoods, people decorate their houses with thousands of lights.",
      src: null},
    {k: "Kwanzaa", e: "🕯️", c: "#c0392b", t5: "Kwanzaa celebrates African American culture and family. It lasts 7 days, from 26 December to 1 January. Every day, families light a candle on a kinara and think about an important value, like unity. It started in 1966.",
      t4: "Kwanzaa is a celebration of African American culture, family and community. It was created in 1966 and it lasts seven days, from 26 December to 1 January. Each day, families light one of the seven candles on a kinara and talk about one principle, like unity or creativity. On 31 December, there is a big feast called the karamu.",
      src: ["The Old Farmer's Almanac", "https://www.almanac.com/content/when-is-kwanzaa"]}
  ];
  function renderFest() {
    const four = is4();
    $("#fest").innerHTML = `<div class="flip">${FEST.map(f => `<div class="fc open" style="cursor:default;border-color:${f.c}"><span class="e" aria-hidden="true">${f.e}</span><b lang="en">${f.k}</b><span class="back" lang="en">${esc(four ? f.t4 : f.t5)}</span>
      <button type="button" class="listen" data-say="${esc(four ? f.t4 : f.t5)}">▶ Listen</button></div>`).join("")}</div>
      <p class="src">${T("Sources: <a href=\"https://www.myjewishlearning.com/article/hanukkah/\" target=\"_blank\" rel=\"noopener\">My Jewish Learning</a> (Hanukkah 2026) · <a href=\"https://www.almanac.com/content/when-is-kwanzaa\" target=\"_blank\" rel=\"noopener\">The Old Farmer's Almanac</a> (Kwanzaa).", "Sources : deux sites américains, My Jewish Learning (Hanukkah) et The Old Farmer's Almanac (Kwanzaa).")}</p>`;
  }
  const WHICH = [
    {id: "w1", s: "It lasts 8 nights.", a: "Hanukkah"},
    {id: "w2", s: "It lasts 7 days.", a: "Kwanzaa"},
    {id: "w3", s: "Children hang a stocking for Santa Claus.", a: "Christmas"},
    {id: "w4", s: "People eat latkes.", a: "Hanukkah"},
    {id: "w5", s: "It starts on 26 December.", a: "Kwanzaa"},
    {id: "w6", s: "Families light candles every evening.", a: "Hanukkah and Kwanzaa"},
    {id: "w7_4", s: "It was created in 1966.", a: "Kwanzaa"},
    {id: "w8_4", s: "There is a big feast called the karamu.", a: "Kwanzaa"}
  ];
  function renderWhich() {
    const list = WHICH.filter(x => is4() || !x.id.endsWith("_4"));
    $("#which").innerHTML = `<div class="card-h"><h3>${T("Which celebration?", "Quelle fête ?")}</h3></div>
      ${list.map(x => choice(x.id, {prompt: esc(x.s), opts: x.a === "Hanukkah and Kwanzaa" ? ["Hanukkah and Kwanzaa", "Christmas", "Only Kwanzaa"] : ["Hanukkah", "Christmas", "Kwanzaa"], fixed: true, a: x.a})).join("")}`;
  }

  /* ---------- Step 3 · New Year's Eve in Times Square ---------- */
  function renderNye() {
    const four = is4();
    const t5 = `<p>On 31 December, about one million people go to Times Square, in New York City. At 11:59 pm, a big crystal ball comes down from the top of a building. Everybody counts down: “Ten, nine, eight… one… Happy New Year!”</p>
      <p>At midnight, there are fireworks, and more than a ton of confetti falls on the people. On the confetti, there are wishes for the new year! The first ball drop was in 1907.</p>`;
    const t4 = `<p>Every 31 December, around one million people crowd into Times Square, in New York City, and millions more watch on TV. At 11:59 pm, a giant crystal ball starts to come down from the roof of One Times Square, and everybody counts down the last ten seconds of the year.</p>
      <p>The ball, called the Constellation Ball, is the biggest one ever: it weighs 12,350 pounds (about 5.6 tonnes) and it has 5,280 crystals. At midnight, more than a ton of confetti falls on the crowd. Before the party, people <b>have written</b> their wishes for the new year on a Wishing Wall, and their wishes become part of the confetti! The tradition started in 1907.</p>`;
    $("#nye").innerHTML = `<div class="card-h"><h3 lang="en">New Year's Eve in Times Square</h3><button type="button" class="listen" data-say="${esc((four ? t4 : t5).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())}">▶ Listen</button></div>
      <div class="article" lang="en">${four ? t4 : t5}</div>
      <p class="src">${T("Adapted from: <a href=\"https://www.timessquarenyc.org/nye/nye-history-times-square-ball\" target=\"_blank\" rel=\"noopener\">History of New Year's Eve & the Times Square Ball</a> (Times Square Alliance) and <a href=\"https://nyctourism.com/articles/new-years-eve-in-times-square-dont-drop-the-ball\" target=\"_blank\" rel=\"noopener\">NYC Tourism</a>.", "Adapté du site officiel de Times Square et de l'office du tourisme de New York.")}</p>
      <div class="countdown"><button type="button" class="btn" data-count>🎉 ${T("Count down with Times Square!", "Fais le compte à rebours avec Times Square !")}</button><span id="cd" aria-live="polite"></span></div>`;
  }
  const NTF = [
    {id: "n1", s: "The party is in Times Square, in New York City.", a: true},
    {id: "n2", s: "The ball comes down at 8 pm.", a: false},
    {id: "n3", s: "People count down the last ten seconds.", a: true},
    {id: "n4", s: "There is confetti with wishes on it.", a: true},
    {id: "n5", s: "The first ball drop was in 2007.", a: false},
    {id: "n6_4", s: "The Constellation Ball is the smallest ball ever.", a: false},
    {id: "n7_4", s: "People write their wishes on a Wishing Wall before the party.", a: true}
  ];
  function renderNtf() {
    const list = NTF.filter(x => is4() || !x.id.endsWith("_4"));
    $("#ntf").innerHTML = `<div class="card-h"><h3>${T("True or false?", "Vrai ou faux ?")}</h3></div>
      ${list.map(x => choice(x.id, {prompt: esc(x.s), opts: ["True", "False"], fixed: true, a: x.a ? "True" : "False"})).join("")}`;
  }

  /* ---------- Step 4 · a wish for the Times Square confetti ---------- */
  const MODEL = {
    "5e": "My wish for 2027: I want to visit New York and see the big tree! I hope my family is happy and healthy. This year, I learned to swim and I visited my cousins in Martinique.",
    "4e": "My wish for 2027: I hope my family is happy and healthy, and I want to visit New York one day. This year, I've learned a lot of English and I've made new friends. Last summer, I went to Brazil with my parents."
  };
  function analyse(t) {
    const x = " " + String(t || "").toLowerCase().replace(/[’‘`]/g, "'") + " ", four = is4();
    const n = (String(t || "").trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;
    const items = [
      {ok: /\b(i hope|i want|i'd like|i would like|i wish)\b/.test(x), en: "A wish: I hope… / I want… / I'd like…", fr: "Un vœu : I hope… / I want… / I'd like…"},
      {ok: /\b(2027|new year|next year)\b/.test(x), en: "The new year: in 2027 / next year", fr: "La nouvelle année : in 2027, next year"},
      {ok: /\b(went|got|had|visited|played|learned|learnt|was|were|saw|made|met|won|started|stayed|danced|watched)\b/.test(x) && /\b(this year|last|in 2026|in (january|february|march|april|may|june|july|august|september|october|november|december))\b/.test(x), en: "A memory of 2026 in the past simple: Last summer, I…", fr: "Un souvenir de 2026 au prétérit : Last summer, I…"}
    ];
    if (four) items.push({ok: /\b(i|we)('ve| have)\s+(never\s+|already\s+|just\s+)?(\w+ed|been|seen|had|got|made|done|eaten|gone|bought|written|found|met|learnt|won|read|grown)\b/.test(x), en: "The present perfect: This year, I've learned…", fr: "Un present perfect : This year, I've learned…"});
    return {n, items, all: items.every(i => i.ok)};
  }
  function renderWrite() {
    IDS.push("wish");
    const st = stars(), lv = L(), txt = S.txt["wish" + lv] || "";
    const bank = `<div><b>${T("Word bank", "Banque de mots")}</b><div class="bk" lang="en">${["I hope", "I want to", "I'd like to", "my family", "happy", "healthy", "visit", "learn", "travel", "good marks", "new friends", "Last summer, I…", "This year, I…", "went", "visited", "learned", "got"].concat(is4() ? ["I've learned", "I've made", "I've never been to", "I've just"] : []).map(w => `<span>${esc(w)}</span>`).join("")}</div></div>`;
    $("#write").innerHTML = `<div class="xcard" style="border-color:#1d4ed8"><h3>${T("Write your wish for the Times Square confetti", "Écris ton vœu pour les confettis de Times Square")}</h3>
      <p class="consigne" data-fr="Comme les visiteurs de Times Square, écris ton vœu pour 2027, puis raconte un bon souvenir de 2026.">Like the visitors of Times Square, write your wish for 2027, then tell a good memory of 2026.</p></div>
      ${st >= 3 ? "" : `<div class="help">${bank}</div>`}
      <label class="wc" id="wc"><span class="n" id="wn">0</span><span>${T("words (about 30)", "mots (environ 30)")}</span></label>
      <textarea class="wr" id="wtxt" lang="en" spellcheck="false" aria-label="My wish" placeholder="My wish for 2027: …">${esc(txt)}</textarea>
      <ul class="checks" id="wchk"></ul>
      <div class="bravo" id="wbravo" hidden>${T("🎉 Happy New Year! Your wish has everything. Listen to it, then download it.", "Bonne année ! Ton vœu a tout ce qu'il faut. Écoute-le, puis télécharge-le.")}</div>
      <div class="actions" id="wact"><button type="button" class="listen" id="wsay">▶ Listen to my wish</button></div>
      <details class="ex2"><summary>${T("See an example", "Voir un exemple")}</summary><p lang="en">${esc(MODEL[lv])}</p><button type="button" class="listen" data-say="${esc(MODEL[lv])}">▶ Listen</button></details>`;
    if (window.ExportPDF) $("#wact").appendChild(ExportPDF.button("📄 My wish in PDF", () => ({
      title: "My wish for 2027", file: "My-wish-2027",
      intro: "Ton vœu se télécharge en PDF, avec ta liste de vérification.",
      build(d) {
        const a = analyse($("#wtxt").value), tx = $("#wtxt").value.trim();
        d.h("My wish for 2027 · Celebrations in America", 17);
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
    $("#wc").className = "wc" + (a.n >= 25 ? " good" : "");
    $("#wchk").innerHTML = a.items.map(i => `<li class="${i.ok ? "ok" : ""}"><span class="m" role="img" aria-label="${i.ok ? "done" : "to do"}">${i.ok ? "✓" : ""}</span><span>${T(esc(i.en), i.fr)}</span></li>`).join("");
    const good = a.all && a.n >= 25;
    $("#wbravo").hidden = !good;
    if (good && !S.res.wish) done("wish");
  }
  document.addEventListener("input", e => {
    if (e.target.id === "wtxt") { S.txt["wish" + L()] = e.target.value; clearTimeout(tmo); tmo = setTimeout(save, 300); check(); }
  });

  /* ---------- clicks ---------- */
  let cdT = null;
  document.addEventListener("click", e => {
    const sp = e.target.closest("[data-say]"); if (sp) { say(sp.dataset.say); return; }
    if (e.target.closest("#wsay")) { const v = $("#wtxt").value.trim(); if (v) say(v.split(/(?<=[.!?])\s+|\n+/)); return; }
    if (e.target.closest("[data-count]")) {
      clearInterval(cdT); let n = 10; const el = $("#cd"); el.textContent = n; say(String(n));
      cdT = setInterval(() => { n--; if (n > 0) { el.textContent = n; say(String(n)); } else { clearInterval(cdT); el.textContent = "🎆 Happy New Year! 🎆"; say("Happy New Year!"); } }, 1000);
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
    renderTree(); renderFest(); renderWhich(); renderNye(); renderNtf(); renderWrite();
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
