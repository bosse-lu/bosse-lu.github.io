/* Cartoon of a short story: embeds the YouTube video with English subtitles switched on
   (cc_load_policy=1, cc_lang_pref=en), and an optional comprehension activity.
   Data in <script type="application/json" id="video-data">:
   {id, title, channel, key, activity: {order: [...], who: {names: [a, b], items: [[q, answer]]}, moral: {opts, a}, diff: true}}
   Progress is saved on the device (localStorage[key]). */
(function () {
  const el = document.getElementById("video-data"); if (!el) return;
  const V = JSON.parse(el.textContent), A = V.activity || null;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const T = (en, fr) => window.Consigne ? Consigne.t(en, fr) : en;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KEY = V.key || "vid-" + V.id;
  let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.res = S.res || {}; S.ord = S.ord || [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const css = document.createElement("style");
  css.textContent = `
.vid{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:12px}
.vid h2{font-family:var(--display);font-size:1.35rem;margin:0}
.vid .note{margin:0;color:var(--muted);font-size:14px}
.vframe{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}
.vframe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vlink{font-size:14px;color:var(--accent);font-weight:700}
.vq{border-top:1px dashed var(--line);padding-top:12px;display:flex;flex-direction:column;gap:8px}
.vq h3{font-family:var(--display);font-size:1.1rem;margin:0}
.vq .k{display:inline-block;background:var(--accent);color:#fff;border-radius:8px;padding:1px 8px;margin-right:6px;font-size:.85rem}
.vq p.c{margin:0;font-size:15px}
.opts{display:flex;flex-wrap:wrap;gap:8px}
.opt{font:inherit;font-size:15px;border:2px solid var(--line);background:var(--paper);color:var(--ink);border-radius:10px;padding:7px 12px;cursor:pointer;text-align:left}
.opt:hover:not(:disabled){border-color:var(--accent)}
.opt.right{border-color:#2e8b57;background:#dff3e6;color:#123}
.opt.wrong{border-color:#c0392b;animation:shk .3s}
.opt:disabled{cursor:default}
@keyframes shk{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
.row .q{flex:1 1 220px}
.row.ok .q::before{content:"✓ ";color:#2e8b57;font-weight:800}
.ord{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}
.ord li{display:flex;gap:10px;align-items:center;background:var(--accent-soft);border-radius:10px;padding:8px 12px}
.ord li b{font-family:var(--display);min-width:1.4em}
.fb{margin:0;font-weight:700;min-height:1.2em}
.fb.good{color:#2e8b57}.fb.bad{color:#c0392b}
.vq textarea{font:inherit;font-size:16px;border:2px solid var(--line);border-radius:10px;padding:10px;min-height:80px;background:var(--paper);color:var(--ink);width:100%}
.done{background:var(--mark);color:var(--onmark);border-radius:12px;padding:10px 14px;font-weight:700}`;
  document.head.appendChild(css);

  const ID_OK = /^[A-Za-z0-9_-]{11}$/.test(V.id);
  const src = `https://www.youtube-nocookie.com/embed/${V.id}?rel=0&modestbranding=1&playsinline=1&cc_load_policy=1&cc_lang_pref=en&hl=en`;
  const box = document.createElement("section");
  box.className = "vid"; box.setAttribute("aria-labelledby", "vid-h");
  box.innerHTML = `<h2 id="vid-h">${T("Watch the cartoon", "Regarde le dessin animé")}</h2>
    <p class="note">${T("English subtitles are on. If you can't see them, click CC on the video.", "Les sous-titres anglais sont activés. Si tu ne les vois pas, clique sur CC dans la vidéo.")}</p>
    ${ID_OK ? `<div class="vframe"><iframe src="${src}" title="${esc(V.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
    <a class="vlink" href="https://www.youtube.com/watch?v=${V.id}" target="_blank" rel="noopener">${T("The video doesn't play? Open it on YouTube", "La vidéo ne se lance pas ? Ouvre-la sur YouTube")}</a>` : ""}
    ${V.channel ? `<p class="note" lang="en">Video: ${esc(V.channel)}</p>` : ""}
    <div id="vact"></div>`;
  const soon = $(".soon");
  (soon || $(".wrap").lastElementChild).insertAdjacentElement(soon ? "beforebegin" : "afterend", box);
  if (!A) return;

  const IDS = [];
  const fb = (r, ok, m) => { const f = $(".fb", r); if (f) { f.className = "fb " + (ok ? "good" : "bad"); f.textContent = m || (ok ? "✓" : T("Try again.", "Essaie encore.")); } };
  function progress() {
    const n = IDS.filter(i => S.res[i]).length;
    const d = $("#vdone"); if (d) d.hidden = n < IDS.length;
    save();
  }
  function opts(id, list, answer, fixed) {
    IDS.push(id); const ok = !!S.res[id];
    return `<div class="opts" data-q="${id}" data-a="${esc(answer)}">${(fixed ? list : shuffle(list)).map(o =>
      `<button type="button" class="opt${ok && o === answer ? " right" : ""}" data-o="${esc(o)}"${ok ? " disabled" : ""}>${esc(o)}</button>`).join("")}</div>`;
  }
  function render() {
    IDS.length = 0;
    let h = "", k = 0;
    if (A.order) {
      IDS.push("order"); k++;
      const ok = !!S.res.order, placed = ok ? A.order : S.ord.map(i => A.order[i]);
      const left = A.order.map((s, i) => i).filter(i => !S.ord.includes(i));
      h += `<div class="vq" id="vq-order"><h3><span class="k">${k}</span>${T("Watch: put the scenes in order", "Regarde : remets les scènes dans l'ordre")}</h3>
        <p class="c">${T("Click the scenes in the order of the cartoon.", "Clique sur les scènes dans l'ordre du dessin animé.")}</p>
        <ol class="ord">${placed.map((s, i) => `<li><b>${i + 1}</b><span lang="en">${esc(s)}</span></li>`).join("")}</ol>
        ${ok ? "" : `<div class="opts">${shuffle(left).map(i => `<button type="button" class="opt" data-ord="${i}" lang="en">${esc(A.order[i])}</button>`).join("")}</div>
        <div><button type="button" class="opt" data-ordreset>↺ ${T("Start again", "Recommencer")}</button></div>`}
        <p class="fb${ok ? " good" : ""}">${ok ? "✓" : ""}</p></div>`;
    }
    if (A.who) {
      k++;
      h += `<div class="vq"><h3><span class="k">${k}</span>${T("Who is it?", "Qui est-ce ?")}</h3>
        ${A.who.items.map(([q, a], i) => { const id = "who" + i; const r = opts(id, A.who.names, a, true);
          return `<div class="row${S.res[id] ? " ok" : ""}" data-row="${id}"><span class="q" lang="en">${esc(q)}</span>${r}<p class="fb"></p></div>`; }).join("")}</div>`;
    }
    if (A.tf) {
      k++;
      h += `<div class="vq"><h3><span class="k">${k}</span>${T("True or false?", "Vrai ou faux ?")}</h3>
        ${A.tf.map(([q, a], i) => { const id = "tf" + i; const r = opts(id, ["True", "False"], a ? "True" : "False", true);
          return `<div class="row${S.res[id] ? " ok" : ""}" data-row="${id}"><span class="q" lang="en">${esc(q)}</span>${r}<p class="fb"></p></div>`; }).join("")}</div>`;
    }
    if (A.moral) {
      k++;
      h += `<div class="vq" data-row="moral"><h3><span class="k">${k}</span>${T("What is the moral of the story?", "Quelle est la morale de l'histoire ?")}</h3>${opts("moral", A.moral.opts, A.moral.a)}<p class="fb"></p></div>`;
    }
    if (A.diff) {
      k++; IDS.push("diff");
      h += `<div class="vq"><h3><span class="k">${k}</span>${T("The story and the cartoon: what's different?", "L'histoire et le dessin animé : qu'est-ce qui change ?")}</h3>
        <p class="c">${T("Write one or two differences.", "Écris une ou deux différences.")} <i lang="en">In the story, the hare sleeps under a tree, but in the cartoon, he…</i></p>
        <textarea id="vdiff" lang="en" spellcheck="false" aria-label="Differences">${esc(S.diff || "")}</textarea>
        <p class="fb" id="vdifffb"></p></div>`;
    }
    h += `<p class="done" id="vdone" hidden>${T("🎉 Well done! You understood the cartoon.", "Bravo ! Tu as compris le dessin animé.")}</p>`;
    $("#vact").innerHTML = h;
    checkDiff(); progress();
  }
  function checkDiff() {
    const t = $("#vdiff"); if (!t) return;
    const n = (t.value.trim().match(/[A-Za-z'’-]+/g) || []).length, ok = n >= 8 && /\bbut\b/i.test(t.value);
    const f = $("#vdifffb");
    f.className = "fb" + (ok ? " good" : ""); f.textContent = ok ? "✓" : n ? T(`${n} words · use “but”, about 8 words or more`, `${n} mots · utilise « but », 8 mots environ ou plus`) : "";
    if (ok && !S.res.diff) { S.res.diff = 1; progress(); }
  }
  document.addEventListener("input", e => { if (e.target.id === "vdiff") { S.diff = e.target.value; save(); checkDiff(); } });
  document.addEventListener("click", e => {
    const o = e.target.closest("#vact [data-ord]");
    if (o) {
      const i = +o.dataset.ord, want = S.ord.length;
      if (i !== want) { o.classList.add("wrong"); setTimeout(() => o.classList.remove("wrong"), 400); fb($("#vq-order"), false); return; }
      S.ord.push(i); if (S.ord.length === A.order.length) S.res.order = 1; save(); render(); return;
    }
    if (e.target.closest("#vact [data-ordreset]")) { S.ord = []; save(); render(); return; }
    const b = e.target.closest("#vact [data-q] .opt");
    if (b && !b.disabled) {
      const g = b.closest("[data-q]"), id = g.dataset.q, row = b.closest("[data-row]") || g.parentElement;
      if (b.dataset.o === g.dataset.a) {
        S.res[id] = 1; $$(".opt", g).forEach(x => { x.disabled = true; x.classList.remove("wrong"); });
        b.classList.add("right"); row.classList.add("ok"); fb(row, true); progress();
      } else { b.classList.add("wrong"); fb(row, false); }
    }
  });
  render();
})();
