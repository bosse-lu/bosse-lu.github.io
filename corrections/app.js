/* Corrections des contrôles · Late and absent, 5e and 4e.
   1. Speaking test · Last Saturday: the text with the sound of each -ed, the negatives and the intonation arrows, the grid /10.
   2. DÒKÒ · Recreate the situation: the 15 situations of the pool (each learner drew 10), right sentence + explanation.
   3. Reading homework: The Lion and the Mouse (5e) / The Boy Who Cried Wolf (4e): answers, quotes, true/false, order, mark scheme.
   The version follows the class code (5e or 4e); the teacher chooses it. No learner's name or mark on this page. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  let S = {}; try { S = JSON.parse(localStorage.getItem("corr") || "{}") || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem("corr", JSON.stringify(S)); } catch (e) {} };
  const C = () => window.Classes, K = () => (C() && C().klass ? C().klass() : null);
  const admin = () => { const k = K(); return !!(k && k.admin); };
  const L = () => { const v = C() && C().level ? C().level() : null; return v === "4e" || v === "5e" ? v : admin() ? (S.ver || "5e") : (S.ver || "5e"); };

  function say(lines, rate) {
    try {
      speechSynthesis.cancel();
      const vs = speechSynthesis.getVoices(), v = vs.find(x => x.lang.replace("_", "-") === "en-GB") || vs.find(x => x.lang.startsWith("en"));
      [].concat(lines).forEach(t => { const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = rate || .85; if (v) u.voice = v; speechSynthesis.speak(u); });
    } catch (e) {}
  }

  /* ---------- 1 · Speaking test ---------- */
  // [text, sound] for an -ed verb; ["didn't …", "neg"]; arrows at the end of the questions
  const ED = {played: ["d", "/pleɪd/", 1], walked: ["t", "/wɔːkt/", 1], watched: ["t", "/wɒtʃt/", 1], started: ["id", "/ˈstɑːtɪd/", 2], wanted: ["id", "/ˈwɒntɪd/", 2],
    called: ["d", "/kɔːld/", 1], invited: ["id", "/ɪnˈvaɪtɪd/", 3], stayed: ["d", "/steɪd/", 1], laughed: ["t", "/lɑːft/", 1]};
  const SENT = [
    {t: "Last Saturday, I played basketball with my friends."},
    {t: "After the match, we walked to the park and watched a film on my phone."},
    {t: "Then it started to rain!"},
    {t: "We wanted pizza, so I called my grandmother."},
    {t: "She invited us, we stayed late and we laughed a lot."},
    {t: "We didn't watch TV and we didn't go home early."},
    {t: "And you?", ar: "up"},
    {t: "Did you play basketball last weekend?", ar: "up"},
    {t: "What did you do?", ar: "down"}
  ];
  const SND = {t: "/t/", d: "/d/", id: "/ɪd/"};
  function markSentence(s) {
    let h = esc(s.t);
    h = h.replace(/\b(played|walked|watched|started|wanted|called|invited|stayed|laughed)\b/g, w => `<span class="ed ${ED[w][0]}"><small>${SND[ED[w][0]]}</small>${w}</span>`);
    h = h.replace(/\b(didn't (?:watch|go))\b/g, `<span class="neg">$1</span>`);
    h = h.replace(/\b(Did you play)\b/, `<span class="neg">$1</span>`).replace(/\b(did you do)\b/, `<span class="neg">$1</span>`);
    if (s.ar) h += `<span class="arrow ${s.ar}" aria-label="${s.ar === "up" ? "la voix monte" : "la voix descend"}">${s.ar === "up" ? "↗\uFE0E" : "↘\uFE0E"}</span>`;
    return h;
  }
  function renderOral() {
    const rows = Object.entries(ED);
    $("#p-oral").innerHTML = `<div class="step-h"><span class="step-k">Évaluation 1</span><h2 id="h1s"><em>Speaking test</em> · Last Saturday</h2></div>
      <div class="card">
        <div class="card-h"><h3>Le texte corrigé</h3><button type="button" class="listen" data-sayall>▶ Écouter tout le texte</button></div>
        <div class="legend"><span class="k"><span class="sw t"></span><b>/t/</b> walked</span><span class="k"><span class="sw d"></span><b>/d/</b> played</span><span class="k"><span class="sw id"></span><b>/ɪd/</b> wanted (une syllabe en plus)</span><span class="k"><span class="neg">didn't watch</span> pas de -ed après <i>did</i> / <i>didn't</i></span><span class="k"><span class="arrow up">↗&#xFE0E;</span> la voix monte</span><span class="k"><span class="arrow down">↘&#xFE0E;</span> la voix descend</span></div>
        <p class="reading" lang="en">${SENT.map((s, i) => `<span class="sent" data-s="${i}" title="Touche pour écouter">${markSentence(s)}</span>`).join(" ")}</p>
        <p class="tip">Touche une phrase pour l'écouter seule.</p>
      </div>
      <div class="card">
        <div class="card-h"><h3>Les 9 verbes en -ed</h3></div>
        <table class="tbl"><tr><th>Verbe</th><th>Son de -ed</th><th>Phonétique</th><th>Syllabes</th><th></th></tr>
        ${rows.map(([w, [s, ipa, n]]) => `<tr><td><span class="ed ${s}">${w}</span></td><td class="c"><b>${SND[s]}</b></td><td class="ipa">${ipa}</td><td class="c">${n}</td><td class="c"><button type="button" class="listen" data-w="${w}">▶</button></td></tr>`).join("")}</table>
        <div class="rule" style="margin-top:10px">
          <p><b>/ɪd/</b> seulement après les sons <b>/t/</b> et <b>/d/</b> : start → start<b>ed</b>, want → want<b>ed</b>, invite → invit<b>ed</b>. On entend une syllabe en plus.</p>
          <p><b>/t/</b> après un son « sourd » (/k/, /p/, /s/, /ʃ/, /tʃ/, /f/) : walk<b>ed</b>, watch<b>ed</b>, laugh<b>ed</b> (le <i>gh</i> se dit /f/).</p>
          <p><b>/d/</b> après un son « sonore » ou une voyelle : play<b>ed</b>, call<b>ed</b>, stay<b>ed</b>.</p>
          <p>⚠️ Pour /t/ et /d/, pas de syllabe en plus : <i>played</i> = une seule syllabe, jamais « play-ède ».</p>
        </div>
      </div>
      <div class="card">
        <div class="card-h"><h3>Négations et questions</h3></div>
        <p>Après <b>didn't</b> et <b>did</b>, le verbe reste à la base verbale, sans -ed : <span class="neg">didn't watch</span>, <span class="neg">didn't go</span>, <span class="neg">Did you play</span>…?, What <span class="neg">did you do</span>?</p>
        <p><b>Intonation :</b> une question fermée (on répond <i>yes</i> ou <i>no</i>) monte <span class="arrow up">↗&#xFE0E;</span> : <i>And you?</i> <i>Did you play basketball last weekend?</i> Une question avec un mot interrogatif (<i>What, Where, Why…</i>) descend <span class="arrow down">↘&#xFE0E;</span> : <i>What did you do?</i></p>
      </div>
      <div class="card">
        <div class="card-h"><h3>Grille d'évaluation (sur 10)</h3></div>
        <table class="tbl"><tr><th>Critères</th><th>Points</th></tr>
          <tr><td>Les terminaisons -ed sont justes : /t/, /d/ ou /ɪd/ (9 verbes)</td><td class="c">3</td></tr>
          <tr><td>Pas de syllabe en plus après /t/ et /d/ (<i>played</i>, et non « play-ède »)</td><td class="c">2</td></tr>
          <tr><td>Négations et questions : <i>didn't watch</i>, <i>did you play</i>, pas de -ed après <i>did</i></td><td class="c">2</td></tr>
          <tr><td>Intonation des questions : ↗&#xFE0E; pour <i>Did you…?</i>, ↘&#xFE0E; pour <i>What…?</i></td><td class="c">1</td></tr>
          <tr><td>Lecture fluide, claire et compréhensible</td><td class="c">2</td></tr>
          <tr><td><b>Total</b></td><td class="c"><b>10</b></td></tr></table>
        <p class="tip">Pour t'entraîner encore : la page <a href="../ed-sounds/">The sounds of -ed</a>.</p>
      </div>`;
  }

  /* ---------- 2 · DÒKÒ · Recreate the situation ---------- */
  const PIC = "../assets/doko/pics/";
  const noteHTML = (type, f) => {
    const rows = type === "late" ? ["Name", "Late", "Reason", "Signed"] : ["Name", "Date", "Reason", "Signed"]; f = f || {};
    return `<div class="note" lang="en"><b>${type === "late" ? "LATE SLIP" : "ABSENCE NOTE"}</b>${rows.map(r => `<div class="r"><span>${r} :</span>${f[r] ? `<em>${esc(f[r])}</em>` : ""}</div>`).join("")}</div>`;
  };
  function sceneHTML(parts) {
    return parts.map((p, i) => {
      let h;
      if (p.q) h = `<span class="qm" aria-label="question">?</span>`;
      else if (p.box) h = `<span class="box" aria-label="mystery box">❓</span>`;
      else if (p.note) h = `<div class="pic">${noteHTML(p.note, p.f)}${p.cap ? `<span class="cap">${esc(p.cap)}</span>` : ""}</div>`;
      else h = `<div class="pic">${p.lab ? `<span class="lab">${esc(p.lab)}</span>` : ""}${p.no ? `<span class="over no">${esc(p.no)}</span>` : p.verb ? `<span class="over">${esc(p.verb)}</span>` : ""}<span class="frame${p.wide ? " wide" : ""}"><img src="${PIC}${p.img}.png" alt=""></span>${p.cap ? `<span class="cap">${esc(p.cap)}</span>` : ""}</div>`;
      const plus = i && !p.q && !p.box && !parts[i - 1].box ? '<span class="plus" aria-hidden="true">+</span>' : "";
      return plus + h;
    }).join("");
  }
  function renderDoko() {
    const R = L() === "4e" ? window.DOKO_RECREATE_4 : window.DOKO_RECREATE;
    const band = {1: "🟢 Easy", 2: "🟡 Medium", 3: "🔴 Difficult"};
    let n = 0;
    $("#p-doko").innerHTML = `<div class="step-h"><span class="step-k">Évaluation 2</span><h2 id="h2s"><em>DÒKÒ</em> · Recreate the situation</h2></div>
      <div class="card"><p>Pendant l'évaluation, tu as eu <b>10 situations</b> tirées au sort parmi ces <b>15</b> (3 faciles, 4 moyennes, 3 difficiles). Retrouve les tiennes et relis l'explication.</p>
      <p class="tip">Barème : une seule lettre, la bonne = 2 points · deux lettres dont la bonne = 1 point · sinon 0. Total sur 20.</p>
      <div class="rule"><p><b>La méthode :</b> regarde l'ordre des images. Si la 2e image donne la <b>cause</b> → <b>because</b>${L() === "4e" ? " (ou <b>because of</b> devant un nom)" : ""}. Si la 2e image donne la <b>conséquence</b> → <b>so</b>${L() === "4e" ? " ou <b>That's why</b>" : ""}. Puis vérifie le verbe : prétérit pour le passé (<i>overslept, broke, had</i>)${L() === "4e" ? ", <i>didn't</i> + base verbale à la négation" : ""}.</p></div></div>
      ${(R ? [1, 2, 3] : []).map(lv => `<p class="lvlband">${band[lv]}</p>${R.q.filter(q => q.lv === lv).map(q => `<div class="sit"><b>${++n}.</b>${q.q ? `<p class="q" lang="en">${esc(q.q)}</p>` : ""}<div class="scene">${sceneHTML(q.scene)}</div>
        <p class="ans" lang="en">✓ <b>${esc(q.o[q.a])}</b>${q.say ? ` → <i>${esc(q.say)}</i>` : ""} <button type="button" class="listen" data-say="${esc(q.say || q.o[q.a])}">▶</button></p>
        <p class="tip">${esc(q.why)}</p></div>`).join("")}`).join("")}`;
  }

  /* ---------- 3 · Reading homework ---------- */
  const READ = {
    "5e": {title: "The Lion and the Mouse", href: "../my-short-stories/5e/",
      A: [
        ["Où le Lion dormait-il au début de l'histoire ?", "Sous un arbre, dans la forêt.", "a big Lion was sleeping under a tree in the forest"],
        ["Qu'a fait la Souris qui a réveillé le Lion ?", "Elle a couru sur son nez et l'a réveillé.", "a little Mouse ran across his nose and woke him up"],
        ["Pourquoi le Lion décide-t-il finalement de ne pas manger la Souris ?", "Parce qu'il la trouve drôle. Attention : il ne croit pas à sa promesse, il s'en moque (« You? Help me? »).", "But you are funny, so I will let you go"],
        ["Qu'est-ce que les chasseurs ont installé entre les arbres, et pour quelle raison ?", "Un grand filet, pour attraper les animaux.", "They put a big net between the trees to catch animals"],
        ["Comment la Souris s'y prend-elle exactement pour libérer le Lion ?", "Elle ronge les cordes du filet avec ses dents pointues, jusqu'à ce que le filet casse.", "The little Mouse began to bite the ropes of the net with his sharp teeth"],
        ["Quelle phrase montre que le Lion a changé d'avis sur la Souris ? Cite-la et explique-la.", "Au début, le Lion trouvait la Souris trop petite et trop faible pour l'aider (« You are so small and weak! »). À la fin, il reconnaît qu'il avait tort : même un petit ami peut être un grand ami. Il faut expliquer, pas seulement traduire.", "I was wrong — even a small friend can be a great friend"]],
      B: [["The Lion was sleeping in a cave.", false, "The Lion was sleeping <b>under a tree</b> in the forest."], ["The Mouse promised to help the Lion one day.", true, ""],
        ["The Lion easily escaped from the net alone.", false, "« He <b>could not escape</b>. » The Mouse freed him."], ["The Mouse bit the ropes of the net.", true, ""],
        ["At the end, the Lion and the Mouse became enemies.", false, "They were <b>best friends forever</b>."]],
      C: [["A Mouse ran across the sleeping Lion's nose.", 1], ["The Lion let the Mouse go.", 2], ["The hunters put a net in the forest.", 3], ["The Lion became trapped in the net.", 4], ["The Mouse bit through the ropes and freed the Lion.", 5], ["The Lion and the Mouse became best friends.", 6]],
      bareme: ["A. Compréhension : 6 questions × 2 points (1 point la réponse en français + 1 point la citation) = 12", "B. True or False : phrase vraie = 1 point · phrase fausse = 0,5 point la case + 0,5 point la correction = 5", "C. Ordre des événements : 0,5 point par événement bien placé = 3"],
      faults: ["Question 3 : le Lion ne laisse pas partir la Souris à cause de sa promesse. Il s'en moque ; il la trouve drôle.", "Question 6 : expliquer ce que le Lion pensait avant et après, pas seulement traduire la phrase.", "Partie B : il faut corriger chaque phrase fausse, avec les mots du texte.", "Bien lire qui parle (le Lion ou la Souris) avant de choisir sa citation.", "Pas besoin d'écrire « parce que c'est écrit dans le texte » : la citation entre guillemets suffit."]},
    "4e": {title: "The Boy Who Cried Wolf", href: "../my-short-stories/4e/",
      A: [
        ["Quel était le travail du jeune berger, et comment se sentait-il en général ?", "Il emmenait les moutons sur la colline et les surveillait pendant qu'ils mangeaient. Il s'ennuyait : c'est le travail qui est calme, pas le garçon. <i>shepherd</i> = berger.", "his job was to take the sheep up the hill and watch them » · « the boy often felt bored"],
        ["Que fait le garçon la première fois pour s'amuser ? Cite la phrase exacte qu'il crie.", "Il descend la colline en courant et fait croire qu'un loup attaque les moutons.", "Wolf! Wolf! A wolf is attacking the sheep!"],
        ["Comment réagissent les villageois la première fois, et que découvrent-ils en arrivant ?", "Ils arrêtent tout, prennent des bâtons et montent en courant pour l'aider. Ils ne trouvent rien : pas de loup, les moutons mangent tranquillement.", "they rushed up the hill to help him » · « they found nothing at all"],
        ["Quel avertissement le vieux fermier donne-t-il au garçon après la deuxième fausse alerte ?", "Un jour, il aura vraiment besoin d'aide, et personne ne le croira.", "One day you may need our help for real, and nobody will believe you."],
        ["Que se passe-t-il quand un vrai loup apparaît ? Pourquoi les villageois ne viennent-ils pas l'aider ?", "Le loup attaque le troupeau. Personne ne bouge : les villageois pensent qu'il ment encore.", "nobody moved » · « He is trying to trick us again"],
        ["Quelle est la morale ? Explique-la avec tes mots, puis relie-la à un exemple de la vie réelle.", "Si on ment trop souvent, les autres ne nous croient plus, même quand on dit la vérité. Exemple : un élève qui dit souvent qu'il est malade pour éviter un contrôle ; le jour où c'est vrai, personne ne le croit. L'exemple personnel est obligatoire.", "Nobody believes a liar, even when they are telling the truth."]],
      B: [["The shepherd boy enjoyed his job very much and was never bored.", false, "« the boy often <b>felt bored</b> »"], ["The villagers believed the boy the first time he shouted \"Wolf!\"", true, ""],
        ["The old farmer warned the boy about lying too much.", true, ""], ["The second time, the villagers ran up the hill again, laughing happily.", false, "« the villagers <b>were furious</b> »"],
        ["When the real wolf came, the villagers rushed to help the boy.", false, "« <b>nobody moved</b> » · « He is trying to trick us again »"], ["The boy learned that lying has consequences.", true, ""]],
      C: [["The boy takes the sheep up the hill and feels bored.", 1], ["The boy shouts \"Wolf!\" for the first time as a joke.", 2], ["The villagers rush up the hill but find no wolf at all.", 3], ["The boy shouts \"Wolf!\" for the second time, and the villagers are furious.", 4], ["The old farmer warns the boy not to lie again.", 5], ["A real wolf attacks the flock, but nobody comes to help.", 6]],
      bareme: ["A. Compréhension : 6 questions × 2 points (1 point la réponse en français + 1 point la citation) = 12", "B. Vrai ou Faux : case juste = 0,5 point × 6 + correction citée des 3 phrases fausses = 2 points = 5", "C. Ordre des événements : 0,5 point par événement bien placé = 3"],
      faults: ["Question 1 : le garçon ne se sent pas « calme » : c'est son travail qui est calme (« a quiet, peaceful job »). Lui, il s'ennuie (« felt bored »).", "Question 1 : <i>shepherd</i> = berger, pas fermier ; il emmène les moutons sur la colline (pas dans un enclos).", "Question 6 : il faut la morale avec tes mots ET un exemple de la vie réelle.", "Partie B : chaque correction doit citer le texte entre guillemets, et la citation doit prouver ta réponse.", "Partie C : le vrai loup arrive tout à la fin, après l'avertissement du fermier."]}
  };
  function renderLect() {
    const R = READ[L()];
    $("#p-lect").innerHTML = `<div class="step-h"><span class="step-k">Devoir de lecture</span><h2 id="h3s"><em>${esc(R.title)}</em> · correction</h2></div>
      <div class="card"><p>Relis l'histoire sur la page <a href="${R.href}">${esc(R.title)}</a>, puis compare avec ta copie.</p>
      <div class="rule"><p><b>Barème sur 20</b></p>${R.bareme.map(b => `<p>${b}</p>`).join("")}</div></div>
      <div class="card"><div class="card-h"><h3>A. Questions de compréhension</h3></div>
        <table class="tbl"><tr><th>Question</th><th>Réponse attendue</th><th>Citation du texte</th></tr>
        ${R.A.map((a, i) => `<tr><td><b>${i + 1}.</b> ${esc(a[0])}</td><td>${a[1]}</td><td lang="en"><span class="cite">« ${esc(a[2])} »</span></td></tr>`).join("")}</table></div>
      <div class="card"><div class="card-h"><h3>B. ${L() === "4e" ? "Vrai ou Faux" : "True or False"}</h3></div>
        <table class="tbl"><tr><th>Phrase</th><th>Réponse</th><th>Correction</th></tr>
        ${R.B.map((b, i) => `<tr><td lang="en">${i + 1}. ${esc(b[0])}</td><td class="c">${b[1] ? `<span class="ok">${L() === "4e" ? "Vrai" : "True"}</span>` : `<span class="ko">${L() === "4e" ? "Faux" : "False"}</span>`}</td><td lang="en">${b[2] || "—"}</td></tr>`).join("")}</table></div>
      <div class="card"><div class="card-h"><h3>C. L'ordre des événements</h3></div>
        <table class="tbl">${R.C.map(c => `<tr><td class="c"><b>${c[1]}</b></td><td lang="en">${esc(c[0])}</td></tr>`).join("")}</table></div>
      <div class="card"><div class="card-h"><h3>⚠️ Les erreurs les plus fréquentes</h3></div>
        <ul>${R.faults.map(f => `<li>${f}</li>`).join("")}</ul></div>`;
  }

  /* ---------- 4 · Written test (5e): past simple + the sounds of -ed ---------- */
  const PAST = [
    ["Yesterday, I (miss) ___ the bus.", [["missed", "régulier : miss + ed"]]],
    ["I (wait) ___ for 20 minutes, so I (be) ___ late.", [["waited", "régulier : wait + ed"], ["was", "irrégulier : be → was (I, he, she, it) / were (you, we, they)"]]],
    ["Last week, Helen (have) ___ the flu, so she (stay) ___ at home.", [["had", "irrégulier : have → had"], ["stayed", "régulier : stay + ed (voyelle + y : on garde le y)"]]],
    ["Francis (oversleep) ___ and he (forget) ___ his late slip.", [["overslept", "irrégulier : oversleep → overslept (comme sleep → slept)"], ["forgot", "irrégulier : forget → forgot"]]],
    ["The students (arrive) ___ late, so they (get) ___ a detention.", [["arrived", "régulier : arrive + d (le verbe finit déjà par e)"], ["got", "irrégulier : get → got"]]]
  ];
  const SOUNDS = {t: ["asked", "missed", "stopped", "walked"], d: ["changed", "arrived", "stayed", "phoned"], id: ["waited", "decided", "needed", "twisted"]};
  const SYL = [["waited", 2], ["asked", 1], ["decided", 3], ["arrived", 2], ["changed", 1], ["needed", 2]];
  // 4e written test = the homework sheet "the past simple and the present perfect"
  const STORY4 = [
    ["Last Monday, Sam ___ up late because he ___ his alarm clock.", [["woke", "wake → woke (irrégulier)"], ["didn't hear", "négatif : didn't + base verbale (hear)"]]],
    ["He ___ to the bus stop, but he ___ the bus!", [["ran", "run → ran (irrégulier)"], ["missed", "miss + ed"]]],
    ["He ___ for twenty minutes in the rain.", [["waited", "wait + ed"]]],
    ["When he ___ at school, the teacher ___ him a detention because he ___ a late slip.", [["arrived", "arrive + d"], ["gave", "give → gave (irrégulier)"], ["didn't have", "négatif : didn't + base verbale (have)"]]],
    ["And that's not all: he ___ his sports bag at home, so he ___ angry all day!", [["forgot", "forget → forgot (irrégulier)"], ["was", "be → was"]]]
  ];
  const IV4 = [
    ["Journalist", "Mr Clifton, how many students (arrive) ___ late since September?", ["have arrived"], "since September"],
    ["Mr Clifton", "More than 200! And last Tuesday, 50 students (miss) ___ the first lesson.", ["missed"], "last Tuesday"],
    ["Journalist", "___ you (talk) ___ to TfL about it yet?", ["Have", "talked"], "yet"],
    ["Mr Clifton", "Yes, I (write) ___ them a letter in March, but they (not answer) ___ yet.", ["wrote", "haven't answered"], "in March · yet"],
    ["Journalist", "When ___ you (stop) ___ the detentions?", ["did", "stop"], "When…?"],
    ["Mr Clifton", "We (stop) ___ them two weeks ago.", ["stopped"], "two weeks ago"],
    ["Journalist", "___ the situation (change) ___ since then?", ["Has", "changed"], "since then"],
    ["Mr Clifton", "No, it (not change) ___: this morning, the W14 (be) ___ full again.", ["hasn't changed", "was"], "since then · this morning"],
    ["", "Look! Ten students ___ just (arrive) ___, and the lesson (start) ___ at eight!", ["have", "arrived", "started"], "just · at eight"],
    ["Journalist", "___ you ever (be) ___ late because of a bus, Mr Clifton?", ["Have", "been"], "ever"],
    ["Mr Clifton", "Yes, once! In 1995, I (miss) ___ the bus and I (walk) ___ to school.", ["missed", "walked"], "in 1995"]
  ];
  function renderEcrit4() {
    const fillQ = (t, a) => { let k = 0; return esc(t).replace(/ \([^)]+\)/g, "").replace(/___/g, () => `<b class="ok">${esc(a[k++] || "")}</b>`); };
    $("#p-ecrit").innerHTML = `<div class="step-h"><span class="step-k">Contrôle écrit · 4e</span><h2 id="h4s"><em>Past simple</em> and present perfect</h2></div>
      <div class="card"><div class="rule"><p><b>Barème sur 20 :</b> 1. Past simple = 5 · 2. Sounds of -ed = 3 · 3. Interview = 12</p></div></div>
      <div class="card"><div class="card-h"><h3>1. Complete with the past simple</h3></div>
        <p class="tip">Les verbes : run · forget · not have · wake · wait · be · miss · give · not hear · arrive</p>
        <table class="tbl"><tr><th>Phrase corrigée</th><th>Pourquoi</th></tr>
        ${STORY4.map(([t, a], i) => { let k = 0; const line = esc(t).replace(/___/g, () => `<b class="ok">${esc(a[k++][0])}</b>`); return `<tr><td lang="en"><b>${i + 1}.</b> ${line}</td><td>${a.map(x => `<b>${esc(x[0])}</b> : ${esc(x[1])}`).join("<br>")}</td></tr>`; }).join("")}</table>
        <div class="rule" style="margin-top:10px"><p><b>Méthode :</b> lis toute la phrase avant de choisir le verbe. On ne <i>arrive</i> pas son réveil : on ne l'<i>entend</i> pas (didn't hear). On <i>arrive</i> à l'école (arrived at school). On <i>oublie</i> son sac (forgot).</p>
        <p><b>Négatif au prétérit :</b> <b>didn't</b> + base verbale : didn't hear, didn't have (jamais « didn't heard », « didn't had »).</p></div></div>
      <div class="card"><div class="card-h"><h3>2. The sounds of -ed</h3></div>
        <table class="tbl"><tr><th><span class="ed t">/t/</span></th><th><span class="ed d">/d/</span></th><th><span class="ed id">/ɪd/</span></th></tr>
        ${[0, 1, 2, 3].map(r => `<tr>${["t", "d", "id"].map(k => `<td><button type="button" class="listen" data-w="${SOUNDS[k][r]}">▶</button> <span class="ed ${k}">${SOUNDS[k][r]}</span></td>`).join("")}</tr>`).join("")}</table>
        <p class="tip">Erreurs fréquentes : <i>waited</i> en /t/ (il finit par le son /t/ → /ɪd/, une syllabe en plus) ; <i>phoned</i> en /ɪd/ (n → son sonore → /d/) ; <i>missed</i> en /d/ (s → /t/).</p></div>
      <div class="card"><div class="card-h"><h3>3. Interview · past simple or present perfect?</h3></div>
        <table class="tbl"><tr><th></th><th>Réponse corrigée</th><th>L'indice</th></tr>
        ${IV4.map(([w, t, a, c]) => `<tr><td><b>${esc(w)}</b></td><td lang="en">${fillQ(t, a)}</td><td><span class="cite">${esc(c)}</span></td></tr>`).join("")}</table>
        <div class="rule" style="margin-top:10px"><p><b>Prétérit</b> avec un moment passé précis : <i>last Tuesday, in March, two weeks ago, this morning, at eight, in 1995</i>, et les questions avec <b>When…?</b> → <i>When did you stop…?</i> (jamais « When have you stopped »).</p>
        <p><b>Present perfect</b> (have / has + participe passé) avec <i>since September, since then, yet, just, ever</i> : <i>have arrived, haven't answered, Has the situation changed?, have just arrived, Have you ever been…?</i></p>
        <p><b>Attention :</b> <i>the students</i> → <b>have</b> (pluriel) ; <i>the situation, it</i> → <b>has</b>. Participe passé : write → written, be → been, answer → answered.</p></div>
        <p style="margin-top:8px"><b>★★★ Exemples de questions :</b> <i>When did you write to TfL?</i> · <i>Have you ever taken the W14?</i></p></div>`;
  }
  function renderEcrit() {
    if (L() === "4e") { renderEcrit4(); return; }
    $("#p-ecrit").innerHTML = `<div class="step-h"><span class="step-k">Contrôle écrit · 5e</span><h2 id="h4s"><em>Past simple</em> · the sounds of -ed</h2></div>
      <div class="card"><div class="card-h"><h3>6. Complete with the past simple</h3></div>
        <table class="tbl"><tr><th>Phrase corrigée</th><th>Pourquoi</th></tr>
        ${PAST.map(([t, a], i) => { let k = 0; const line = esc(t).replace(/\(([^)]+)\) ___/g, () => `<b class="ok">${esc(a[k++][0])}</b>`); return `<tr><td lang="en"><b>${i + 1}.</b> ${line}</td><td>${a.map(x => `<b>${esc(x[0])}</b> : ${esc(x[1])}`).join("<br>")}</td></tr>`; }).join("")}</table>
        <div class="rule" style="margin-top:10px"><p><b>Verbes réguliers :</b> base verbale + <b>-ed</b> (miss → missed). Si le verbe finit par <b>e</b> → + <b>d</b> (arrive → arrived). Après voyelle + <b>y</b>, on garde le y (stay → stayed).</p>
        <p><b>Verbes irréguliers :</b> à apprendre par cœur : be → <b>was / were</b> · have → <b>had</b> · oversleep → <b>overslept</b> · forget → <b>forgot</b> · get → <b>got</b>.</p></div>
        <p class="tip">Erreur fréquente : « oversleeped » ou « oversleept ». <i>oversleep</i> est irrégulier, comme <i>sleep</i> → <i>slept</i> : <b>overslept</b>.</p></div>
      <div class="card"><div class="card-h"><h3>7. The sounds of -ed · Listen and classify</h3></div>
        <table class="tbl"><tr><th><span class="ed t">/t/</span></th><th><span class="ed d">/d/</span></th><th><span class="ed id">/ɪd/</span></th></tr>
        ${[0, 1, 2, 3].map(r => `<tr>${["t", "d", "id"].map(k => `<td><button type="button" class="listen" data-w="${SOUNDS[k][r]}">▶</button> <span class="ed ${k}">${SOUNDS[k][r]}</span></td>`).join("")}</tr>`).join("")}</table>
        <p style="margin-top:12px"><b>Count the syllables</b></p>
        <table class="tbl"><tr><th>Verb</th>${SYL.map(([w]) => `<th lang="en">${w}</th>`).join("")}</tr><tr><td><b>Syllables</b></td>${SYL.map(([w, n]) => `<td class="c"><b>${n}</b></td>`).join("")}</tr></table>
        <div class="rule" style="margin-top:10px"><p><b>/ɪd/</b> seulement après les sons /t/ et /d/ : wai<b>t</b>ed, deci<b>d</b>ed, nee<b>d</b>ed, twis<b>t</b>ed → une syllabe en plus (wait-ed = 2, de-ci-ded = 3).</p>
        <p><b>/t/</b> après /k/, /p/, /s/ : as<b>k</b>ed, mi<b>ss</b>ed, sto<b>pp</b>ed, wal<b>k</b>ed. <b>/d/</b> après un son sonore ou une voyelle : chan<b>g</b>ed, arri<b>v</b>ed, sta<b>y</b>ed, pho<b>n</b>ed.</p>
        <p>Avec /t/ et /d/, <b>pas de syllabe en plus</b> : changed = 1 syllabe, arrived = 2 (ar-rived), comme arrive.</p></div>
        <p class="tip">Erreurs fréquentes : mettre <i>waited</i> ou <i>decided</i> dans /t/ ou /d/ (ils sont en /ɪd/ : on entend une syllabe en plus) ; mettre <i>changed</i> dans /t/ (le son /dʒ/ est sonore → /d/) ; mettre <i>asked</i> ou <i>phoned</i> dans /ɪd/ (pas de /t/ ni de /d/ avant -ed).</p></div>`;
  }

  /* ---------- 5 · Final task · Act out the scene (groups 1 and 2: a model correction; group 3: the cards only) ---------- */
  const UP = '<span class="arrow up">↗&#xFE0E;</span>', DN = '<span class="arrow down">↘&#xFE0E;</span>';
  const ACT = {
    "5e": {
      g1: [
        ["Scene 1 · Late", [["Teacher", `Good morning, Tom. You're late! What's your <b>excuse</b> today? ${DN}`], ["Tom", "Sorry, I'm late. I <b>missed</b> the bus because I <b>overslept</b>."], ["Teacher", `Again? Where's your <b>late slip</b>? ${DN}`], ["Tom", `Here it is. Can I sit down, please? ${UP}`], ["Teacher", "OK. Sit down, please."]]],
        ["Scene 2 · Absent", [["Teacher", `Good to see you back, Lisa. Where <b>were</b> you yesterday? ${DN}`], ["Lisa", "I was ill. I <b>had</b> the flu, so I <b>stayed</b> at home."], ["Teacher", `Are you feeling better now? ${UP}`], ["Lisa", "Yes, thank you."], ["Teacher", `Have you got your <b>absence note</b>? ${UP}`], ["Lisa", "Here it is."]]],
        ["Scene 3 · Permission", [["Teacher", `What's wrong, Sam? ${DN}`], ["Sam", `I feel <b>sick</b>. I <b>had</b> a very big breakfast this morning. Can I go to the <b>nurse</b>, please? ${UP}`], ["Teacher", "OK, off you go."], ["Sam", "Thanks, miss."]]]],
      g2: [
        ["Situation A · Retard", "la cause et la conséquence", [["Teacher", `Good morning, Ethan. You're late! Why are you late? ${DN}`], ["Ethan", "I'm sorry. My alarm clock <b>didn't ring</b>, <b>so</b> I <b>missed</b> the bus."], ["Teacher", `Have you got a <b>late slip</b>? ${UP}`], ["Ethan", "Yes, here it is."], ["Teacher", "OK. Sit down, please."]]],
        ["Situation B · Absence", "la cause", [["Teacher", `Hello, Inès. Where <b>were</b> you yesterday? ${DN}`], ["Inès", "I was absent <b>because</b> I <b>had</b> a toothache. I <b>went</b> to the dentist."], ["Teacher", `Are you feeling better now? ${UP}`], ["Inès", "Yes, thank you."], ["Teacher", `Have you got your <b>absence note</b>? ${UP}`], ["Inès", "Yes, here it is."]]],
        ["Situation C · Retard", "la conséquence", [["Teacher", `You're late again! It's the second time this week! Why are you late? ${DN}`], ["Noah", "I'm sorry. I <b>had</b> a headache, <b>so</b> I <b>went</b> to the nurse."], ["Teacher", `Where's your <b>late slip</b>? ${DN}`], ["Noah", "Sorry, I <b>forgot</b> it."], ["Teacher", "Next time, don't forget it! Sit down, please."]]],
        ["Situation D · Permission", "la cause", [["Teacher", `What's wrong, Lucie? ${DN}`], ["Lucie", `I feel sick <b>because</b> I <b>ate</b> too much at lunch. Can I go to the <b>nurse</b>, please? ${UP}`], ["Teacher", "OK, off you go. Here's a <b>permission note</b>."], ["Lucie", "Thank you, sir."]]]],
      grid: [["Contenu : l'excuse, le bon billet, <i>because</i> ou <i>so</i>", 3], ["Le prétérit : les bons verbes (<i>I missed, I had, I went</i>)", 2], ["Prononciation : terminaisons -ed, accent des mots, intonation des questions", 2], ["Aisance : je ne lis pas, je joue la scène, je regarde mon partenaire", 2], ["Interaction : le professeur pose des questions, l'élève répond", 1]]
    },
    "4e": {
      g1: [
        ["Scene 1 · Late", [["Teacher", `Where <b>were</b> you, Martin? ${DN}`], ["Martin", "Sorry I'm late. I <b>was</b> with the <b>head teacher</b>. Here's my <b>late slip</b>."], ["Teacher", `Oh, are you in <b>trouble</b>? ${UP}`], ["Martin", "Not really. But I've <b>forgotten</b> my exercise book…"], ["Teacher", "Again? You can share with Paul."]]],
        ["Scene 2 · Absent", [["Teacher", `Oh, Lisa, you're back. You were away yesterday, <b>weren't</b> you? ${DN}`], ["Lisa", "Yes, miss. I had a sore throat, so I <b>didn't come</b> to school. Here's my <b>absence note</b>."], ["Teacher", `Thank you. Are you feeling better now? ${UP}`], ["Lisa", "Yes, thanks. But I haven't <b>finished</b> my homework."], ["Teacher", "Never mind. Give it to me tomorrow."]]],
        ["Scene 3 · Permission", [["Teacher", `Mary, what's the <b>matter</b>? ${DN}`], ["Mary", `I don't feel well. I've <b>got</b> a headache. Can I go to the <b>nurse</b>, please? ${UP}`], ["Teacher", `Did you have breakfast this morning? ${UP}`], ["Mary", "No, I didn't. <b>That's why</b> I feel sick!"], ["Teacher", "All right. Off you go."]]]],
      g2: [
        ["Situation A · Retard", "la cause et la conséquence", [["Teacher", `You're late, <b>aren't you</b>? ${DN} What happened?`], ["Jules", "I'm sorry. There was a <b>traffic jam</b> and my dad's car <b>broke down</b>. <b>That's why</b> I'm late."], ["Teacher", `You haven't got a late slip, <b>have you</b>? ${UP}`], ["Jules", "No. Sorry, I've <b>forgotten</b> it. I <b>didn't have</b> time to go to the office."], ["Teacher", "OK, but go and get one after the lesson."]]],
        ["Situation B · Absence", "la cause", [["Teacher", `You were away last Thursday afternoon, <b>weren't you</b>? ${DN} Where were you?`], ["Maëlys", "I <b>went</b> to the hospital <b>because</b> I <b>hurt</b> my knee. Here's my <b>absence note</b>."], ["Teacher", `Thank you. Is your knee better now? ${UP}`], ["Maëlys", "Yes, thanks. But I <b>haven't finished</b> my homework."], ["Teacher", "Never mind. Give it to me on Monday."]]],
        ["Situation C · Retard", "la conséquence", [["Teacher", `You're late, Adam. Where were you? ${DN}`], ["Adam", "I was with the <b>head teacher</b> at the class reps' meeting. <b>That's why</b> I'm late. Here's my <b>late slip</b>."], ["Teacher", `Oh! You're not in trouble, <b>are you</b>? ${UP}`], ["Adam", "No, I'm not! I <b>didn't do</b> anything wrong. We've <b>talked</b> about the school trip."], ["Teacher", "Great! Sit down, please."]]],
        ["Situation D · Permission", "la cause et la conséquence", [["Teacher", `What's the <b>matter</b>, Chloé? ${DN}`], ["Chloé", `I feel sick. I <b>didn't have</b> breakfast this morning. <b>That's why</b> I don't feel well. Can I go to the <b>nurse</b>, please? ${UP}`], ["Teacher", `You <b>haven't eaten</b> anything since last night, <b>have you</b>? ${UP}`], ["Chloé", "No, I haven't."], ["Teacher", "All right. Off you go, and have something to eat!"]]]],
      grid: [["Contenu : l'excuse, le bon billet, <i>because</i> ou <i>so</i>, <i>because of</i> ou <i>That's why</i>", 3], ["Le prétérit : les bons verbes (<i>I missed, I had, I went</i>), la négation (<i>I didn't…</i>)", 2], ["Un constat avec <i>have</i> + participe passé : <i>I've forgotten my…</i>", 1], ["Prononciation : terminaisons -ed, accent des mots, intonation des questions", 2], ["Aisance : je ne lis pas, je joue la scène", 1], ["Interaction : le professeur pose des questions, l'élève répond", 1]]
    }
  };
  const dlg = lines => `<div class="reading" style="line-height:1.9;font-size:1.08rem" lang="en">${lines.map(([w, t]) => `<b>${esc(w)}:</b> ${t}`).join("<br>")}</div>
    <button type="button" class="listen" data-say="${esc(lines.map(([, t]) => t.replace(/<[^>]+>/g, "").replace(/&#x?[0-9a-f]+;/gi, "").replace(/[↗↘]/g, "").trim()).join(" "))}">▶ Écouter</button>`;
  function renderAct() {
    const A = ACT[L()];
    const cards = (window.EVAL_DATA && EVAL_DATA[L()] && EVAL_DATA[L()].final) ? EVAL_DATA[L()].final.groups[2].acts.filter(a => a.card) : [];
    $("#p-act").innerHTML = `<div class="step-h"><span class="step-k">Tâche finale</span><h2 id="h5s"><em>Act out the scene</em> · correction</h2></div>
      <div class="card"><p>Voici des modèles de scènes pour les <b>groupes 1 et 2</b>. Ce ne sont pas les seules bonnes réponses : compare avec ce que tu as dit. Les flèches montrent l'intonation : ${UP} la voix monte, ${DN} la voix descend.</p>
      <div class="rule"><p><b>Grille d'évaluation (sur 10)</b></p>${A.grid.map(([c, n]) => `<p>${c} : <b>${n}</b></p>`).join("")}</div></div>
      <p class="lvlband">★ Groupe 1 · Scène à trous</p>
      ${A.g1.map(([t, lines]) => `<div class="card"><div class="card-h"><h3>${esc(t)}</h3></div>${dlg(lines)}</div>`).join("")}
      <p class="lvlband">★★ Groupe 2 · Situation à préparer</p>
      ${A.g2.map(([t, what, lines]) => `<div class="card"><div class="card-h"><h3>${esc(t)}</h3></div><p class="tip">À exprimer : ${esc(what)}</p>${dlg(lines)}</div>`).join("")}
      <p class="lvlband">★★★ Groupe 3 · Cartes du jour</p>
      <div class="card"><p class="tip">Les cartes tirées au sort. Pas de modèle : c'était à toi d'inventer ta scène.</p>
      ${cards.map(c => `<div class="sit"><b>${esc(c.t)}</b><div lang="en">${c.html}</div></div>`).join("")}</div>`;
  }

  /* ---------- tabs, version, events ---------- */
  function setTab(t) {
    S.tab = t; S.seen = S.seen || {}; S.seen[t] = 1; save();
    $$("[data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === t));
    ["oral", "doko", "lect", "ecrit", "act"].forEach(x => { $("#p-" + x).hidden = x !== t; });
  }
  document.addEventListener("click", e => {
    const tb = e.target.closest("[data-tab]"); if (tb) { setTab(tb.dataset.tab); return; }
    const v = e.target.closest("[data-ver]"); if (v) { S.ver = v.dataset.ver; save(); renderAll(); return; }
    if (e.target.closest("[data-sayall]")) { say(SENT.map(s => s.t), .8); return; }
    const sn = e.target.closest("[data-s]"); if (sn) { say(SENT[+sn.dataset.s].t, .8); return; }
    const w = e.target.closest("[data-w]"); if (w) { say(w.dataset.w, .75); return; }
    const sy = e.target.closest("[data-say]"); if (sy) { say(sy.dataset.say); return; }
  });
  function renderAll() {
    $("#ver-box").hidden = !admin();
    $$("[data-ver]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ver === L()));
    $("#lvname").textContent = L();
    renderOral(); renderDoko(); renderLect(); renderEcrit(); renderAct();
    $('[data-tab="ecrit"]').hidden = false;
    setTab(S.tab || "ecrit");
    if (window.Consigne && Consigne.refresh) Consigne.refresh();
    if (window.SiteArt) $$("[data-art]").forEach(SiteArt.draw);
  }
  if (C()) C().mountPicker($("#class-box"));
  renderAll();
  document.addEventListener("classes:ready", renderAll);
  document.addEventListener("classes:change", renderAll);
  try { speechSynthesis.getVoices(); } catch (e) {}
})();
