{
/* ---------- data prep ---------- */
const secs = W.secs, cats = W.cats;
const secById = Object.fromEntries(secs.map(s => [s.id, s]));
const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9α-ω]+/g,'-').replace(/^-|-$/g,'');
cats.forEach((c, i) => {
  c.id = c.sec + ':' + slug(c.n);
  c.x = (c.x || []).map(e => ({ref:e[0], gk:e[1].normalize('NFC'), hl:(e[2]||'').normalize('NFC'), en:e[3]||'', nt:e[4]||'', use:e[5]||''}));
});
const catById = Object.fromEntries(cats.map(c => [c.id, c]));
const catsOf = id => cats.filter(c => c.sec === id);
const parts = [...new Set(secs.map(s => s.part))];

/* ---------- storage (per browser) ---------- */
const KEY = 'wallace-trainer-v1';
let store = {cat:{}, tests:[], prefs:{}};
try { const raw = localStorage.getItem(KEY); if (raw) store = Object.assign(store, JSON.parse(raw)); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch(e) {} };
function record(catId, ok) {
  const r = store.cat[catId] || (store.cat[catId] = {a:0, c:0, s:0});
  r.a++; if (ok) r.c++;
  r.s = Math.max(0, Math.min(5, (r.s||0) + (ok ? 1 : -2)));   // streak-ish strength 0–5
  r.t = Date.now(); save();
}
const acc = id => { const r = store.cat[id]; return r && r.a ? r.c / r.a : null; };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const rand = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[rand(a.length)];
function hl(gk, h) {
  if (!h) return esc(gk);
  const pieces = h.split(/\s*…\s*/).filter(Boolean);
  let out = '', pos = 0;
  for (const p of pieces) {
    const i = gk.indexOf(p, pos);
    if (i < 0) continue;
    out += esc(gk.slice(pos, i)) + '<mark class="h">' + esc(p) + '</mark>';
    pos = i + p.length;
  }
  return out + esc(gk.slice(pos));
}
const pct = v => v == null ? '–' : Math.round(v * 100) + '%';
const nameHtml = c => esc(c.n);

/* ---------- rail ---------- */
function rail(active, mode) {
  const target = mode === 'learn' ? 'learn-' : 'learn-';
  let h = '';
  for (const p of parts) {
    h += `<h4>${esc(p === 'Nouns' ? 'Nouns & nominals' : p === 'Verbs' ? 'Verbs & verbals' : 'Clauses')}</h4>`;
    for (const s of secs.filter(s => s.part === p)) {
      h += `<a href="#${target}${s.id}" class="${s.id === active ? 'on' : ''}">${esc(s.title)}<span>${catsOf(s.id).length}</span></a>`;
    }
  }
  $('#rail').innerHTML = h;
}
const picker = active => `<div class="picker"><label class="hint" for="chap">Chapter</label><select id="chap">${parts.map(p => `<optgroup label="${esc(p)}">${secs.filter(s => s.part === p).map(s => `<option value="${s.id}" ${s.id === active ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}</optgroup>`).join('')}</select></div>`;

/* ---------- LEARN ---------- */
const learn = {must: !!store.prefs.must, hide: !!store.prefs.hide, q: ''};
function exHtml(e) {
  return `<div class="ex"><div class="ref">${esc(e.ref)}</div><div class="gk" lang="grc">${hl(e.gk, e.hl)}</div>` +
    (e.en ? `<div class="en">${esc(e.en)}</div>` : '') + (e.nt ? `<div class="nt">${esc(e.nt)}</div>` : '') + `</div>`;
}
function catHtml(c, showSec) {
  return `<article class="cat" id="c-${esc(c.id.replace(':','-'))}">
    <h3>${nameHtml(c)} ${c.a ? `<span class="aka">${esc(c.a)}</span>` : ''} ${c.c ? '<span class="tag c">Must know</span>' : ''} ${c.ab ? '<span class="tag ab">Often abused</span>' : ''} ${showSec ? `<span class="aka">· ${esc(secById[c.sec].title)}</span>` : ''}</h3>
    <p class="def">${esc(c.d)}</p>
    ${c.u ? `<ul class="uses">${c.u.map(u => `<li>${esc(u)}</li>`).join('')}</ul>` : ''}
    ${c.k ? `<p class="key"><b>Key:</b> ${esc(c.k)}</p>` : ''}
    ${c.x.map(exHtml).join('')}
  </article>`;
}
function viewLearn(secId) {
  const s = secById[secId] || secs[0];
  rail(s.id, 'learn');
  const q = learn.q.trim().toLowerCase();
  let list = q ? cats.filter(c => (c.n + ' ' + (c.a||'') + ' ' + c.d + ' ' + c.x.map(e => e.ref + ' ' + e.gk + ' ' + e.en).join(' ')).toLowerCase().includes(q)) : catsOf(s.id);
  if (learn.must) list = list.filter(c => c.c);
  let body = '', g = null;
  for (const c of list) {
    if (!q && c.g !== g) { g = c.g; body += `<div class="grp">${esc(g)}</div>`; }
    body += catHtml(c, !!q);
  }
  const cs = catsOf(s.id);
  $('#main').innerHTML = `${picker(s.id)}
    <h1>${q ? 'Search results' : esc(s.title)}</h1>
    <p class="lede">${q ? `${list.length} categor${list.length === 1 ? 'y' : 'ies'} matching “${esc(learn.q)}”` : esc(s.intro)}</p>
    <div class="tools">
      <input type="search" id="q" placeholder="Search all categories, verses, Greek…" value="${esc(learn.q)}" aria-label="Search">
      <label><input type="checkbox" id="must" ${learn.must ? 'checked' : ''}> Must-know only</label>
      <label><input type="checkbox" id="hide" ${learn.hide ? 'checked' : ''}> Hide translations</label>
      ${q ? '' : `<button class="btn alt" id="drill">Practise this chapter (${cs.length})</button>`}
    </div>
    <div class="${learn.hide ? 'hideen' : ''}" id="cats">${body || '<div class="empty">Nothing matches. Try another word or clear the filters.</div>'}</div>`;
  $('#q').addEventListener('input', e => { learn.q = e.target.value; const pos = e.target.selectionStart; viewLearn(s.id); const n = $('#q'); n.focus(); n.setSelectionRange(pos, pos); });
  $('#must').onchange = e => { learn.must = store.prefs.must = e.target.checked; save(); viewLearn(s.id); };
  $('#hide').onchange = e => { learn.hide = store.prefs.hide = e.target.checked; save(); viewLearn(s.id); };
  $('#cats').onclick = e => { const en = e.target.closest('.en'); if (en) en.classList.toggle('show'); };
  const d = $('#drill'); if (d) d.onclick = () => { prac.cfg.secs = [s.id]; prac.sess = null; location.hash = 'practice'; };
  bindPicker(id => location.hash = 'learn-' + id);
}
function bindPicker(fn) { const p = $('#chap'); if (p) p.onchange = e => fn(e.target.value); }

/* ---------- QUESTION GENERATION ---------- */
const TYPES = {ident:'Identify the use', def:'Name from definition', example:'Find the example', gloss:'Preposition sense'};
function pool(secIds, must) {
  return cats.filter(c => secIds.includes(c.sec) && (!must || c.c));
}
function distractors(c, n, pred) {
  const same = shuffle(catsOf(c.sec).filter(o => o !== c && o.n !== c.n && (!pred || pred(o))));
  const sameG = same.filter(o => o.g === c.g), other = same.filter(o => o.g !== c.g);
  return [...sameG.slice(0, 2), ...other, ...sameG.slice(2)].slice(0, n);
}
function makeQ(c, type) {
  const sec = secById[c.sec];
  if (sec.gloss && type === 'ident') type = 'gloss';
  if (sec.gloss && type === 'example') type = 'def';
  if (type === 'gloss') {
    const e = pick(c.x.filter(x => x.use)); if (!e) return null;
    let opts = c.u.slice();
    if (opts.length < 4) opts = opts.concat(shuffle([...new Set(cats.filter(o => o.sec === c.sec && o !== c).flatMap(o => o.u))].filter(u => !opts.includes(u)))).slice(0, 4);
    opts = shuffle(opts.slice(0, 5));
    if (!opts.includes(e.use)) opts[0] = e.use, opts = shuffle(opts);
    return {type, cat:c.id, ex:e, ask:`What sense does ${c.n.split(' ')[0]} carry here?`,
      opts: opts.map(u => ({html: esc(u), ok: u === e.use})), why: c.d};
  }
  if (type === 'ident') {
    if (!c.x.length) return null;
    const e = pick(c.x);
    const ds = distractors(c, 3, o => !o.x.some(x => x.gk === e.gk && x.hl === e.hl));
    if (ds.length < 2) return null;
    return {type, cat:c.id, ex:e, ask:`${sec.title}: which category fits the highlighted words?`,
      opts: shuffle([c, ...ds]).map(o => ({html: nameHtml(o), ok: o === c, cat:o.id})), why: c.k || c.d};
  }
  if (type === 'def') {
    const ds = distractors(c, 3); if (ds.length < 2) return null;
    return {type, cat:c.id, defq: mask(c.d + (c.k && !sec.gloss ? '  Key: ' + c.k : ''), c, ds), ask:`${sec.title}: which category is described?`,
      opts: shuffle([c, ...ds]).map(o => ({html: nameHtml(o), ok: o === c, cat:o.id})), why: c.x[0] ? `Example: ${c.x[0].ref}` : ''};
  }
  if (type === 'example') {
    if (!c.x.length) return null;
    const right = pick(c.x);
    const ds = distractors(c, 6).filter(o => o.x.length).slice(0, 3);
    if (ds.length < 2) return null;
    const wrong = ds.map(o => ({o, e: pick(o.x)}));
    return {type, cat:c.id, ask:`Which example illustrates the ${c.n}?`, title: c.n,
      opts: shuffle([{o:c, e:right}, ...wrong]).map(({o, e}) => ({html:`<span class="gk" lang="grc">${hl(e.gk, e.hl)}</span><small>${esc(e.ref)} · ${esc(e.en)}</small>`, ok: o === c, cat:o.id, label:o.n})), why: c.d};
  }
}
function mask(text, c, ds) {
  const stem = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 6);
  const others = new Set(ds.flatMap(o => (o.n + ' ' + (o.a || '')).split(/[^\p{L}]+/u).map(stem)));
  const give = new Set((c.n + ' ' + (c.a || '')).split(/[^\p{L}]+/u).filter(w => w.length > 3).map(stem).filter(st => !others.has(st)));
  if (!give.size) return text;
  return text.replace(/[\p{L}]+/gu, w => w.length > 3 && give.has(stem(w)) ? '___' : w);
}
function weightFor(c, weak) {
  if (!weak) return 1;
  const r = store.cat[c.id];
  if (!r || !r.a) return 3;
  return 1 + (5 - (r.s || 0)) * 1.5 + (1 - r.c / r.a) * 4;
}
function drawQs(cfg, n) {
  const pl = pool(cfg.secs, cfg.must);
  if (!pl.length) return [];
  const types = cfg.types.length ? cfg.types : ['ident'];
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < n && guard++ < n * 40) {
    let c;
    if (cfg.weak) { const ws = pl.map(c => weightFor(c, true)); let r = Math.random() * ws.reduce((a, b) => a + b, 0); c = pl[ws.findIndex(w => (r -= w) < 0)] || pl[0]; }
    else c = pl[rand(pl.length)];
    if (seen.has(c.id) && seen.size < pl.length) continue;
    const q = makeQ(c, pick(types));
    if (!q) continue;
    seen.add(c.id); out.push(q);
  }
  return out;
}

/* ---------- shared question renderer ---------- */
function qHtml(q, chosen, reveal) {
  const c = catById[q.cat];
  let stem = '';
  if (q.ex) stem = `<div class="ref">${esc(q.ex.ref)}</div><div class="big" lang="grc">${hl(q.ex.gk, q.ex.hl)}</div>${reveal || q.type === 'gloss' ? `<div class="en">${esc(q.ex.en)}</div>` : ''}`;
  else if (q.defq) stem = `<div class="defq">${esc(q.defq)}</div>`;
  else stem = `<div class="big" style="font-size:clamp(22px,3vw,30px)">${esc(q.title)}</div>`;
  const opts = q.opts.map((o, i) => {
    let cls = '';
    if (reveal) cls = o.ok ? 'right' : (i === chosen ? 'wrong' : '');
    else if (i === chosen) cls = 'pick';
    return `<button class="opt ${cls}" data-i="${i}" ${reveal ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${o.html}</span></button>`;
  }).join('');
  return `<div class="card"><p class="ask">${esc(q.ask)}</p>${stem}</div><div class="opts">${opts}</div>`;
}
function fbHtml(q, chosen) {
  const c = catById[q.cat], ok = q.opts[chosen] && q.opts[chosen].ok;
  const right = q.opts.find(o => o.ok);
  const ans = q.type === 'gloss' ? right.html : q.type === 'example' ? esc(c.n) : esc(c.n);
  return `<div class="fb ${ok ? '' : 'no'}">
    <p><b>${ok ? 'Correct.' : chosen == null ? 'Not answered.' : 'Not quite.'}</b> ${q.type === 'example' ? 'The example of' : 'Answer:'} <b>${ans}</b>${q.type === 'gloss' ? ` (${esc(c.n)})` : ''}.</p>
    <p>${esc(c.d)}</p>
    ${c.k ? `<p><b>Key:</b> ${esc(c.k)}</p>` : ''}
    ${q.ex && q.ex.nt ? `<p><i>${esc(q.ex.nt)}</i></p>` : ''}
    ${!ok && chosen != null && q.opts[chosen].cat && q.opts[chosen].cat !== q.cat ? `<p class="hint">You chose ${esc(catById[q.opts[chosen].cat].n)}: ${esc(catById[q.opts[chosen].cat].k || catById[q.opts[chosen].cat].d)}</p>` : ''}
    <p><a href="#learn-${c.sec}" data-jump="${esc(c.id)}">Review this category in Learn →</a></p>
  </div>`;
}
function jumpLinks(root) {
  root.querySelectorAll('[data-jump]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault(); const id = a.dataset.jump; learn.q = ''; learn.must = false;
    location.hash = 'learn-' + catById[id].sec;
    setTimeout(() => { const el = document.getElementById('c-' + id.replace(':', '-')); if (el) el.scrollIntoView({block:'start'}); }, 60);
  }));
}

/* ---------- setup widgets ---------- */
function secChips(sel) {
  return parts.map(p => `<div style="margin-bottom:10px"><div class="row" style="margin-bottom:6px"><b style="font-size:14px">${esc(p)}</b>
    <button class="chip sm" data-part="${esc(p)}">All</button></div><div class="chips">${secs.filter(s => s.part === p).map(s => `<button class="chip" data-sec="${s.id}" aria-pressed="${sel.includes(s.id)}">${esc(s.title)}</button>`).join('')}</div></div>`).join('') +
    `<div class="row"><button class="chip sm" data-all="1">Select everything</button><button class="chip sm" data-none="1">Clear</button></div>`;
}
function bindSecChips(root, cfg, rerender) {
  root.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => { const id = b.dataset.sec; cfg.secs = cfg.secs.includes(id) ? cfg.secs.filter(x => x !== id) : [...cfg.secs, id]; rerender(); });
  root.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { const ids = secs.filter(s => s.part === b.dataset.part).map(s => s.id); const all = ids.every(i => cfg.secs.includes(i)); cfg.secs = all ? cfg.secs.filter(i => !ids.includes(i)) : [...new Set([...cfg.secs, ...ids])]; rerender(); });
  const a = root.querySelector('[data-all]'); if (a) a.onclick = () => { cfg.secs = secs.map(s => s.id); rerender(); };
  const z = root.querySelector('[data-none]'); if (z) z.onclick = () => { cfg.secs = []; rerender(); };
}
function typeChips(cfg) {
  return Object.entries(TYPES).filter(([k]) => k !== 'gloss').map(([k, v]) => `<button class="chip" data-type="${k}" aria-pressed="${cfg.types.includes(k)}">${esc(v)}</button>`).join('');
}
function bindTypeChips(root, cfg, rerender) {
  root.querySelectorAll('[data-type]').forEach(b => b.onclick = () => { const k = b.dataset.type; cfg.types = cfg.types.includes(k) ? cfg.types.filter(x => x !== k) : [...cfg.types, k]; rerender(); });
}

/* ---------- PRACTICE ---------- */
const prac = {cfg: Object.assign({secs:['gen'], types:['ident','def','example'], must:false, weak:false, style:'quiz'}, store.prefs.prac || {}), sess:null};
function viewPractice() {
  rail(null);
  if (prac.sess) return prac.sess.style === 'flash' ? viewFlash() : viewPracQ();
  const cfg = prac.cfg, n = pool(cfg.secs, cfg.must).length;
  $('#main').innerHTML = `<h1>Practice</h1>
    <p class="lede">Learning mode: one question at a time, with the answer and the reasoning straight after. Mistakes come back more often when “Focus on weak spots” is on.</p>
    <div class="setup">
      <div class="box"><h3>Chapters</h3>${secChips(cfg.secs)}</div>
      <div class="box"><h3>Style</h3><div class="chips">
        <button class="chip" data-style="quiz" aria-pressed="${cfg.style === 'quiz'}">Multiple-choice drill</button>
        <button class="chip" data-style="flash" aria-pressed="${cfg.style === 'flash'}">Flashcards (self-marked)</button></div>
        ${cfg.style === 'quiz' ? `<h3 style="margin-top:14px">Question types</h3><div class="chips">${typeChips(cfg)}</div><p class="hint">Prepositions use their own “which sense?” questions.</p>` : ''}
      </div>
      <div class="box"><div class="chips">
        <button class="chip" id="pm" aria-pressed="${cfg.must}">Must-know categories only</button>
        <button class="chip" id="pw" aria-pressed="${cfg.weak}">Focus on weak spots</button></div></div>
      <div class="row"><button class="btn" id="go" ${n && (cfg.style === 'flash' || cfg.types.length) ? '' : 'disabled'}>Start practice</button><span class="hint">${n} categories in the pool</span></div>
    </div>`;
  const rr = () => { store.prefs.prac = cfg; save(); viewPractice(); };
  bindSecChips($('#main'), cfg, rr); bindTypeChips($('#main'), cfg, rr);
  document.querySelectorAll('[data-style]').forEach(b => b.onclick = () => { cfg.style = b.dataset.style; rr(); });
  $('#pm').onclick = () => { cfg.must = !cfg.must; rr(); };
  $('#pw').onclick = () => { cfg.weak = !cfg.weak; rr(); };
  $('#go').onclick = () => { prac.sess = {style: cfg.style, right:0, done:0, q:null, chosen:null, seen:[]}; nextPrac(); };
}
function nextPrac() {
  const s = prac.sess;
  let q, tries = 0;
  do { q = (s.style === 'flash' ? drawFlash(prac.cfg) : drawQs(prac.cfg, 1)[0]); } while (q && s.q && q.cat === s.q.cat && tries++ < 5);
  s.q = q; s.chosen = null; s.flip = false;
  viewPractice(); window.scrollTo(0, 0);
}
function practiceBar() {
  const s = prac.sess;
  return `<div class="qbar"><span>Practice · ${esc(prac.cfg.secs.length === 1 ? secById[prac.cfg.secs[0]].title : prac.cfg.secs.length + ' chapters')}</span><span><b>${s.right}</b> / <b>${s.done}</b> correct ${s.done ? `(${Math.round(100 * s.right / s.done)}%)` : ''}</span></div>`;
}
function viewPracQ() {
  const s = prac.sess, q = s.q;
  if (!q) { $('#main').innerHTML = `<div class="empty">No questions could be made from that selection.</div><div class="nav"><button class="btn alt" id="end">Back</button></div>`; $('#end').onclick = () => { prac.sess = null; viewPractice(); }; return; }
  const answered = s.chosen != null;
  $('#main').innerHTML = `<div class="q">${practiceBar()}${qHtml(q, s.chosen, answered)}${answered ? fbHtml(q, s.chosen) : ''}
    <div class="nav">${answered ? '<button class="btn" id="nx">Next question</button>' : '<button class="btn alt" id="skip">Show answer</button>'}<button class="btn alt" id="end">Finish</button><span class="hint">Keys: 1–4 to answer, Enter for next</span></div></div>`;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => answerPrac(+b.dataset.i));
  if ($('#nx')) $('#nx').onclick = nextPrac;
  if ($('#skip')) $('#skip').onclick = () => answerPrac(-1);
  $('#end').onclick = () => { prac.sess = null; viewPractice(); };
  jumpLinks($('#main'));
  if (answered && $('#nx')) $('#nx').focus();
}
function answerPrac(i) {
  const s = prac.sess; if (s.chosen != null) return;
  s.chosen = i; const ok = i >= 0 && s.q.opts[i].ok;
  s.done++; if (ok) s.right++;
  record(s.q.cat, ok);
  viewPracQ();
}
/* flashcards */
function drawFlash(cfg) {
  const pl = pool(cfg.secs, cfg.must).filter(c => c.x.length);
  if (!pl.length) return null;
  let c;
  if (cfg.weak) { const ws = pl.map(c => weightFor(c, true)); let r = Math.random() * ws.reduce((a, b) => a + b, 0); c = pl[ws.findIndex(w => (r -= w) < 0)] || pl[0]; } else c = pick(pl);
  return {cat:c.id, ex:pick(c.x), front: rand(3) ? 'ex' : 'name'};
}
function viewFlash() {
  const s = prac.sess, q = s.q;
  if (!q) { $('#main').innerHTML = `<div class="empty">No cards in that selection.</div>`; return; }
  const c = catById[q.cat], sec = secById[c.sec];
  const front = q.front === 'ex'
    ? `<p class="ask">${esc(sec.title)}: name the use of the highlighted words</p><div class="ref">${esc(q.ex.ref)}</div><div class="big" lang="grc">${hl(q.ex.gk, q.ex.hl)}</div>`
    : `<p class="ask">${esc(sec.title)}: define it, give the key, recall an example</p><h2 style="font-size:clamp(26px,4vw,38px)">${esc(c.n)}</h2>`;
  const back = `<div class="back"><h2>${esc(c.n)}</h2>${c.a ? `<p class="hint">${esc(c.a)}</p>` : ''}<p>${esc(c.d)}</p>${c.k ? `<p><b>Key:</b> ${esc(c.k)}</p>` : ''}
     ${q.front === 'ex' ? `<p class="hint">${esc(q.ex.en)}</p>` : c.x.slice(0, 2).map(exHtml).join('')}</div>`;
  $('#main').innerHTML = `<div class="q">${practiceBar()}<div class="card flash" id="fc" role="button" tabindex="0" aria-label="Flip card">${front}${s.flip ? '<hr style="border:0;border-top:1px solid var(--line);margin:18px 0">' + back : '<p class="hint" style="margin-top:18px">Click or press Space to turn the card over.</p>'}</div>
    <div class="nav">${s.flip ? '<button class="btn" id="got">I knew it</button><button class="btn alt" id="miss">I missed it</button>' : '<button class="btn" id="flip">Turn over</button>'}<button class="btn alt" id="end">Finish</button></div></div>`;
  const flip = () => { if (!s.flip) { s.flip = true; viewFlash(); } };
  $('#fc').onclick = flip; if ($('#flip')) $('#flip').onclick = flip;
  const mark = ok => { s.done++; if (ok) s.right++; record(q.cat, ok); nextPrac(); };
  if ($('#got')) { $('#got').onclick = () => mark(true); $('#miss').onclick = () => mark(false); $('#got').focus(); }
  $('#end').onclick = () => { prac.sess = null; viewPractice(); };
}

/* ---------- TEST ---------- */
const test = {cfg: Object.assign({secs:['nom','gen','dat','acc'], types:['ident','def','example'], n:20, mins:0, must:false}, store.prefs.test || {}), sess:null, timer:null};
function viewTest() {
  rail(null);
  if (test.sess) return test.sess.done ? viewResults() : viewTestQ();
  const cfg = test.cfg, n = pool(cfg.secs, cfg.must).length;
  $('#main').innerHTML = `<h1>Test</h1>
    <p class="lede">Testing mode: no feedback until you submit. You can move between questions and flag the ones to revisit; the result shows a breakdown by chapter and explains every miss.</p>
    <div class="setup">
      <div class="box"><h3>Chapters</h3>${secChips(cfg.secs)}</div>
      <div class="box"><h3>Question types</h3><div class="chips">${typeChips(cfg)}</div>
        <h3 style="margin-top:14px">Length</h3><div class="chips">${[10, 20, 40, 60].map(k => `<button class="chip" data-n="${k}" aria-pressed="${cfg.n === k}">${k} questions</button>`).join('')}</div>
        <h3 style="margin-top:14px">Time limit</h3><div class="chips">${[0, 10, 20, 45].map(k => `<button class="chip" data-t="${k}" aria-pressed="${cfg.mins === k}">${k ? k + ' min' : 'No limit'}</button>`).join('')}</div>
        <div class="chips" style="margin-top:14px"><button class="chip" id="tm" aria-pressed="${cfg.must}">Must-know categories only</button></div></div>
      <div class="row"><button class="btn" id="go" ${n && cfg.types.length ? '' : 'disabled'}>Begin test</button><span class="hint">${n} categories in the pool</span></div>
    </div>`;
  const rr = () => { store.prefs.test = cfg; save(); viewTest(); };
  bindSecChips($('#main'), cfg, rr); bindTypeChips($('#main'), cfg, rr);
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { cfg.n = +b.dataset.n; rr(); });
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cfg.mins = +b.dataset.t; rr(); });
  $('#tm').onclick = () => { cfg.must = !cfg.must; rr(); };
  $('#go').onclick = () => {
    const qs = drawQs(cfg, cfg.n);
    test.sess = {qs, ans: qs.map(() => null), flags: qs.map(() => false), i:0, start: Date.now(), end: cfg.mins ? Date.now() + cfg.mins * 60000 : 0, done:false};
    startTimer(); viewTest(); window.scrollTo(0, 0);
  };
}
function startTimer() {
  clearInterval(test.timer);
  if (!test.sess || !test.sess.end) return;
  test.timer = setInterval(() => {
    const el = $('#clock'); const left = test.sess.end - Date.now();
    if (left <= 0) { submitTest(); return; }
    if (el) el.textContent = fmt(left);
  }, 1000);
}
const fmt = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function viewTestQ() {
  const t = test.sess, q = t.qs[t.i], answered = t.ans.filter(a => a != null).length;
  $('#main').innerHTML = `<div class="q">
    <div class="qbar"><span>Question <b>${t.i + 1}</b> of <b>${t.qs.length}</b> · ${esc(secById[catById[q.cat].sec].title)}</span><span>${answered} answered${t.end ? ` · <b id="clock">${fmt(t.end - Date.now())}</b> left` : ''}</span></div>
    <div class="meter"><i style="width:${100 * answered / t.qs.length}%"></i></div>
    ${qHtml(q, t.ans[t.i], false)}
    <div class="nav"><button class="btn alt" id="pv" ${t.i ? '' : 'disabled'}>Previous</button><button class="btn" id="nx">${t.i < t.qs.length - 1 ? 'Next' : 'Review & submit'}</button>
      <button class="chip flag" id="fl" aria-pressed="${t.flags[t.i]}">Flag for review</button><button class="btn alt" id="sub">Submit test</button></div>
    <div class="dots">${t.qs.map((_, i) => `<button data-go="${i}" class="${t.ans[i] != null ? 'done' : ''} ${t.flags[i] ? 'fl' : ''} ${i === t.i ? 'cur' : ''}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</div></div>`;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => { t.ans[t.i] = +b.dataset.i; viewTestQ(); });
  $('#pv').onclick = () => { t.i--; viewTestQ(); window.scrollTo(0, 0); };
  $('#nx').onclick = () => { if (t.i < t.qs.length - 1) { t.i++; viewTestQ(); window.scrollTo(0, 0); } else confirmSubmit(); };
  $('#fl').onclick = () => { t.flags[t.i] = !t.flags[t.i]; viewTestQ(); };
  $('#sub').onclick = confirmSubmit;
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { t.i = +b.dataset.go; viewTestQ(); });
}
function confirmSubmit() {
  const t = test.sess, left = t.ans.filter(a => a == null).length, fl = t.flags.filter(Boolean).length;
  if (!left && !fl) return submitTest();
  const nav = $('.nav');
  nav.innerHTML = `<span>${left ? `${left} unanswered` : ''}${left && fl ? ' and ' : ''}${fl ? `${fl} flagged` : ''}. Submit anyway?</span><button class="btn" id="yes">Submit</button><button class="btn alt" id="no">Keep working</button>`;
  $('#yes').onclick = submitTest; $('#no').onclick = viewTestQ;
}
function submitTest() {
  clearInterval(test.timer);
  const t = test.sess; if (!t || t.done) return;
  t.done = true; t.secsTaken = Math.round((Date.now() - t.start) / 1000);
  let right = 0;
  t.qs.forEach((q, i) => { const ok = t.ans[i] != null && q.opts[t.ans[i]].ok; if (ok) right++; record(q.cat, ok); });
  t.right = right;
  store.tests.unshift({d: Date.now(), r: right, n: t.qs.length, s: t.secsTaken, c: [...new Set(t.qs.map(q => catById[q.cat].sec))]});
  store.tests = store.tests.slice(0, 50); save();
  viewTest(); window.scrollTo(0, 0);
}
function viewResults() {
  const t = test.sess, by = {};
  t.qs.forEach((q, i) => { const s = catById[q.cat].sec; by[s] = by[s] || {r:0, n:0}; by[s].n++; if (t.ans[i] != null && q.opts[t.ans[i]].ok) by[s].r++; });
  const p = t.right / t.qs.length;
  const verdict = p >= .9 ? 'Excellent — this material is secure.' : p >= .75 ? 'Solid. Review the misses below.' : p >= .5 ? 'Getting there. Practise the weak chapters with feedback on.' : 'Go back to Learn for these chapters, then practise.';
  $('#main').innerHTML = `<h1>Test result</h1>
    <div class="score"><div class="num">${Math.round(p * 100)}%</div><div><p style="margin:0;font-size:19px"><b>${t.right}</b> of <b>${t.qs.length}</b> correct in ${fmt(t.secsTaken * 1000)}</p><p class="lede" style="margin:4px 0 0">${verdict}</p></div></div>
    <h2>By chapter</h2>
    <div class="bars">${Object.entries(by).sort((a, b) => a[1].r / a[1].n - b[1].r / b[1].n).map(([s, v]) => `<div class="bar"><span>${esc(secById[s].title)}</span><span class="t"><i class="${v.r / v.n < .6 ? 'lo' : ''}" style="width:${100 * v.r / v.n}%"></i></span><span class="v">${v.r} / ${v.n}</span></div>`).join('')}</div>
    <div class="row"><button class="btn" id="again">New test</button><button class="btn alt" id="weak">Practise what I missed</button></div>
    <h2 style="margin-top:28px">Every question</h2>
    ${t.qs.map((q, i) => { const a = t.ans[i], ok = a != null && q.opts[a].ok, c = catById[q.cat], right = q.opts.find(o => o.ok);
      const stem = q.ex ? `<div class="hint">${esc(q.ex.ref)}</div><div class="gk" lang="grc">${hl(q.ex.gk, q.ex.hl)}</div><div class="hint">${esc(q.ex.en)}</div>` : q.defq ? `<div>${esc(q.defq)}</div>` : `<div>Which example illustrates the <b>${esc(q.title)}</b>?</div>`;
      return `<div class="rev"><div class="hint">${i + 1}. ${esc(TYPES[q.type])} · ${esc(secById[c.sec].title)}</div>${stem}
        <div class="you ${ok ? 'k' : 'x'}">${ok ? '✓ Correct' : a == null ? '✗ Not answered' : '✗ You chose: ' + (q.type === 'example' ? esc(q.opts[a].label) + ' example' : q.opts[a].html)} ${ok ? '' : `· Answer: <b>${q.type === 'gloss' ? right.html : esc(c.n)}</b>`}</div>
        ${ok ? '' : `<p class="hint" style="margin:4px 0 0">${esc(c.k || c.d)} <a href="#learn-${c.sec}" data-jump="${esc(c.id)}">Review →</a></p>`}</div>`; }).join('')}`;
  $('#again').onclick = () => { test.sess = null; viewTest(); };
  $('#weak').onclick = () => { prac.cfg.secs = Object.keys(by); prac.cfg.weak = true; prac.sess = null; test.sess = null; location.hash = 'practice'; };
  jumpLinks($('#main'));
}

/* ---------- PROGRESS ---------- */
function viewProgress() {
  rail(null);
  const tried = cats.filter(c => store.cat[c.id] && store.cat[c.id].a);
  const tot = tried.reduce((a, c) => a + store.cat[c.id].a, 0), cor = tried.reduce((a, c) => a + store.cat[c.id].c, 0);
  const mastered = cats.filter(c => (store.cat[c.id] || {}).s >= 3).length;
  const weak = tried.filter(c => store.cat[c.id].a >= 2).sort((a, b) => acc(a.id) - acc(b.id) || store.cat[b.id].a - store.cat[a.id].a).slice(0, 12);
  $('#main').innerHTML = `<h1>Progress</h1>
    <p class="lede">Kept in this browser only. A category counts as mastered after a run of correct answers; a miss knocks it back.</p>
    <div class="stats"><div class="stat"><b>${tried.length}<small style="font-size:16px"> / ${cats.length}</small></b><span>categories attempted</span></div>
      <div class="stat"><b>${mastered}</b><span>mastered</span></div><div class="stat"><b>${tot ? Math.round(100 * cor / tot) + '%' : '–'}</b><span>overall accuracy</span></div>
      <div class="stat"><b>${store.tests.length}</b><span>tests taken</span></div>
      <div class="stat"><b>${Object.keys(store.wb || {}).length}</b><span>passages worked</span></div></div>
    <h2>Mastery by chapter</h2>
    <div class="bars">${secs.map(s => { const cs = catsOf(s.id), m = cs.filter(c => (store.cat[c.id] || {}).s >= 3).length, a = cs.filter(c => store.cat[c.id] && store.cat[c.id].a).length;
      return `<div class="bar"><a href="#learn-${s.id}" style="color:inherit">${esc(s.title)}</a><span class="t"><i style="width:${100 * m / cs.length}%"></i></span><span class="v">${m} / ${cs.length}</span></div>`; }).join('')}</div>
    <h2>Weakest categories</h2>
    ${weak.length ? `<div class="scroll"><table><thead><tr><th>Category</th><th>Chapter</th><th class="n">Right</th><th class="n">Accuracy</th></tr></thead><tbody>${weak.map(c => `<tr><td><a href="#learn-${c.sec}" data-jump="${esc(c.id)}">${esc(c.n)}</a></td><td>${esc(secById[c.sec].title)}</td><td class="n">${store.cat[c.id].c} / ${store.cat[c.id].a}</td><td class="n">${pct(acc(c.id))}</td></tr>`).join('')}</tbody></table></div>
      <div class="row" style="margin-top:12px"><button class="btn" id="pw">Practise these</button></div>` : '<div class="empty">Answer a few questions in Practice or Test and your weakest categories will appear here.</div>'}
    <h2 style="margin-top:28px">Test history</h2>
    ${store.tests.length ? `<div class="scroll"><table><thead><tr><th>Date</th><th>Chapters</th><th class="n">Score</th><th class="n">Time</th></tr></thead><tbody>${store.tests.map(t => `<tr><td>${new Date(t.d).toLocaleString([], {dateStyle:'medium', timeStyle:'short'})}</td><td>${esc(t.c.map(s => secById[s] ? secById[s].title : s).join(', '))}</td><td class="n">${t.r} / ${t.n} (${Math.round(100 * t.r / t.n)}%)</td><td class="n">${fmt(t.s * 1000)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No tests yet.</div>'}
    <div class="row" style="margin-top:28px"><button class="btn alt" id="reset">Reset all progress</button><span class="hint" id="rmsg"></span></div>`;
  if ($('#pw')) $('#pw').onclick = () => { prac.cfg.secs = [...new Set(weak.map(c => c.sec))]; prac.cfg.weak = true; prac.sess = null; location.hash = 'practice'; };
  $('#reset').onclick = e => {
    if (e.target.dataset.sure) { store.cat = {}; store.tests = []; store.wb = {}; save(); viewProgress(); return; }
    e.target.dataset.sure = 1; e.target.textContent = 'Click again to erase everything'; $('#rmsg').textContent = 'This cannot be undone.';
  };
  jumpLinks($('#main'));
}

/* ---------- router & keys ---------- */
function route() {
  const h = location.hash.slice(1) || 'learn';
  const [mode, sec] = h.startsWith('learn-') ? ['learn', h.slice(6)] : [h, null];
  const navm = mode.startsWith('wb-') ? 'passages' : mode;
  document.querySelectorAll('.modes a').forEach(a => a.toggleAttribute('aria-current', false) || (a.dataset.m === navm && a.setAttribute('aria-current', 'page')));
  if (mode !== 'test') clearInterval(test.timer); else startTimer();
  document.querySelector('.wrap').classList.toggle('solo', mode !== 'learn');
  if (mode === 'passages' || mode.startsWith('wb-')) { window.PASS.view(mode); }
  else if (mode === 'practice') viewPractice();
  else if (mode === 'test') viewTest();
  else if (mode === 'progress') viewProgress();
  else { viewLearn(sec || store.prefs.lastSec || 'nom'); if (sec) { store.prefs.lastSec = sec; save(); } }
  window.scrollTo(0, 0);
}
window.APP = {esc, hl, catById, catsOf, secById, record, store, save, shuffle, slug, pct};
window.addEventListener('hashchange', route);
document.addEventListener('keydown', e => {
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const m = location.hash.slice(1);
  if (m === 'practice' && prac.sess) {
    if (prac.sess.style === 'flash') {
      if (e.key === ' ' && !prac.sess.flip) { e.preventDefault(); prac.sess.flip = true; viewFlash(); }
      return;
    }
    if (/^[1-6]$/.test(e.key) && prac.sess.chosen == null && prac.sess.q && +e.key <= prac.sess.q.opts.length) answerPrac(+e.key - 1);
    else if (e.key === 'Enter' && prac.sess.chosen != null && document.activeElement.id !== 'nx') { e.preventDefault(); nextPrac(); }
  } else if (m === 'test' && test.sess && !test.sess.done) {
    const t = test.sess;
    if (/^[1-6]$/.test(e.key) && +e.key <= t.qs[t.i].opts.length) { t.ans[t.i] = +e.key - 1; viewTestQ(); }
    else if (e.key === 'ArrowRight' && t.i < t.qs.length - 1) { t.i++; viewTestQ(); }
    else if (e.key === 'ArrowLeft' && t.i > 0) { t.i--; viewTestQ(); }
  }
});
route();
}
