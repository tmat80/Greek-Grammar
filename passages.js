/* Passages mode: workbook-style syntax exercises on continuous NT passages.
   Data: data/wb/Lnn.js push lessons into window.WB. Everything is answered by tapping. */
window.PASS = (() => {
  const A = () => window.APP;
  const SETS = {case:['Nom','Gen','Dat','Acc','Voc'], tense:['Present','Imperfect','Future','Aorist','Perfect','Pluperfect'],
    mood:['Indicative','Subjunctive','Optative','Imperative','Infinitive','Participle'], voice:['Active','Middle','Passive']};
  const LABEL = {case:'Case', tense:'Tense', mood:'Mood', voice:'Voice', use:'Usage', two:'Choose two', rel:'Word related to', mc:''};
  const PL = {};
  let ready = false;
  function init() {
    if (ready) return; ready = true;
    WB.sort((a, b) => a.n - b.n);
    WB.forEach(L => L.ps.forEach((P, i) => { P.id = `wb-${L.n}-${i + 1}`; P.L = L; P.pts = P.qs.reduce((a, q) => a + q.pts.reduce((x, y) => x + y, 0), 0); PL[P.id] = P; }));
  }
  const $ = s => document.querySelector(s);
  const catId = (sec, n) => sec + ':' + A().slug(n);
  function seeded(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); }
  function sshuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ---- state ---- */
  const st = () => { const s = A().store; s.wb = s.wb || {}; s.wbcur = s.wbcur || {}; s.prefs = s.prefs || {}; return s; };
  let S = null;   // {pid, qi, ans:[[...]], chk:[bool], mode, done}
  function load(pid) {
    const s = st(), P = PL[pid];
    const saved = s.wbcur[pid];
    S = saved && saved.ans && saved.ans.length === P.qs.length ? Object.assign({pid}, saved) : {pid, qi:0, ans:P.qs.map(q => q.parts.map(() => null)), chk:P.qs.map(() => false), mode:s.prefs.wbmode || 'learn', done:false};
    S.relPart = null;
  }
  function persist() { const s = st(); const {pid, ...rest} = S; s.wbcur[pid] = rest; A().save(); }

  /* ---- grading ---- */
  function partOk(p, a) {
    if (a == null) return false;
    if (p.k in SETS) return p.a.includes(a);
    if (p.k === 'use') return p.a.some(x => x[1] === a);
    if (p.k === 'two') return Array.isArray(a) && a.length === 2 && a.every(n => p.a.some(x => x[1] === n));
    if (p.k === 'mc') return p.a.includes(a);
    if (p.k === 'rel') return a === 'none' ? p.a.includes('none') : p.a.some(x => x !== 'none' && x.v === a.v && a.i >= x.i[0] && a.i <= x.i[1]);
    return false;
  }
  const qScore = (q, ans) => q.parts.reduce((t, p, i) => t + (partOk(p, ans[i]) ? q.pts[i] : 0), 0);
  const qMax = q => q.pts.reduce((a, b) => a + b, 0);

  /* ---- list view ---- */
  function viewList() {
    const s = st(), {esc} = A();
    let h = `<h1>Passages</h1><p class="lede">Syntax in context, following the twenty lessons of the Wallace–Edwards workbook. Read the passage, then classify each numbered word: tap its case or tense, its usage, and the word it relates to in the text. Learning mode checks each answer; test mode scores the passage at the end.</p><div class="lessons">`;
    for (const L of WB) {
      const done = L.ps.filter(P => s.wb[P.id]).length;
      h += `<section class="lesson"><div class="lh"><h2>Lesson ${L.n}</h2><span class="hint">${done} / ${L.ps.length} done</span></div><p class="lt">${esc(L.title)}${L.secs.length ? ` · <span class="hint">review: ${L.secs.map(x => `<a href="#learn-${x}">${esc(A().secById[x].title)}</a>`).join(', ')}</span>` : ''}</p>
        <ul class="plist">${L.ps.map(P => { const r = s.wb[P.id], cur = s.wbcur[P.id];
          const prog = cur && !cur.done ? cur.chk.filter(Boolean).length : 0;
          return `<li><a href="#${P.id}"><span class="pref">${esc(P.ref)}</span><span class="hint">${esc(P.kind)} · ${P.qs.length} q · ${P.pts} pts</span>
            <span class="pscore">${r ? `<b>${Math.round(100 * r.best / P.pts)}%</b> best` : prog ? `${prog} answered` : ''}</span></a></li>`; }).join('')}</ul></section>`;
    }
    $('#main').innerHTML = h + '</div>';
  }

  /* ---- passage view ---- */
  function tokensHtml(P) {
    const {esc} = A(), q = P.qs[S.qi], marks = {};
    P.qs.forEach((qq, k) => { if (qq.t) { const key = qq.t.v + ':' + qq.t.i[0]; (marks[key] = marks[key] || []).push(k); } });
    const relAns = q.parts.findIndex(p => p.k === 'rel'), checked = S.chk[S.qi];
    const pickd = relAns >= 0 ? S.ans[S.qi][relAns] : null;
    const okRel = checked && relAns >= 0 ? q.parts[relAns].a.filter(x => x !== 'none') : [];
    return P.vs.map(([v, text]) => `<p class="vs"><sup class="vn">${esc(v)}</sup> ${text.split(' ').map((w, i) => {
      const cls = ['tk'];
      if (q.t && q.t.v === v && i >= q.t.i[0] && i <= q.t.i[1]) cls.push('cur');
      if (pickd && pickd !== 'none' && pickd.v === v && pickd.i === i) cls.push('sel');
      if (okRel.some(x => x.v === v && i >= x.i[0] && i <= x.i[1])) cls.push('okr');
      const m = marks[v + ':' + i];
      const badge = m ? m.map(k => `<button class="qb ${k === S.qi ? 'on' : ''} ${S.chk[k] ? 'dn' : ''}" data-q="${k}" aria-label="Question ${esc(P.qs[k].n)}">${esc(P.qs[k].n)}</button>`).join('') : '';
      return `${badge}<span class="${cls.join(' ')}" data-v="${esc(v)}" data-i="${i}">${esc(w)}</span>`;
    }).join(' ')}</p>`).join('');
  }
  function useOptions(P, q, p, pi) {
    const {catsOf} = A(), sec = p.a[0][0];
    const all = catsOf(sec).map(c => c.n);
    if (S.full) return all;
    const rnd = seeded(P.id + q.n + pi), right = p.a.map(x => x[1]);
    const others = sshuffle(all.filter(n => !right.includes(n)), rnd).slice(0, Math.max(3, (p.k === 'two' ? 7 : 6) - right.length));
    return sshuffle([...right, ...others], rnd);
  }
  function partHtml(P, q, p, pi) {
    const {esc, secById} = A(), a = S.ans[S.qi][pi], checked = S.chk[S.qi], ok = checked && partOk(p, a);
    const mark = checked ? `<span class="pm ${ok ? 'y' : 'n'}">${ok ? '✓' : '✗'} ${ok ? q.pts[pi] : 0}/${q.pts[pi]}</span>` : `<span class="pm">${q.pts[pi]} pt${q.pts[pi] > 1 ? 's' : ''}</span>`;
    const chip = (val, label, on, right, attrs = '') => `<button class="ch ${on ? 'on' : ''} ${checked && right ? 'r' : ''} ${checked && on && !right ? 'w' : ''}" ${checked ? 'disabled' : ''} ${attrs}>${label}</button>`;
    let body = '', title = LABEL[p.k];
    if (p.k in SETS) body = `<div class="chs">${SETS[p.k].map(x => chip(x, esc(x), a === x, p.a.includes(x), `data-p="${pi}" data-val="${esc(x)}"`)).join('')}</div>`;
    else if (p.k === 'use' || p.k === 'two') {
      const sec = p.a[0][0]; title = (p.k === 'two' ? 'Choose two uses' : 'Usage') + ` <span class="hint">· ${esc(secById[sec].title)}</span>`;
      const sel = p.k === 'two' ? (a || []) : [a];
      body = `<div class="chs col">${useOptions(P, q, p, pi).map(n => chip(n, esc(n), sel.includes(n), p.a.some(x => x[1] === n), `data-p="${pi}" data-val="${esc(n)}"`)).join('')}</div>`;
    } else if (p.k === 'rel') {
      const pickd = a && a !== 'none' ? P.vs.find(x => x[0] === a.v)[1].split(' ')[a.i] : null;
      body = `<div class="relbox">${checked ? '' : '<span class="hint">Tap the word in the passage that this one relates to</span>'}
        <div class="chs">${pickd ? `<span class="ch on gk">${esc(pickd)}</span>` : ''}${chip('none', 'No relation', a === 'none', p.a.includes('none'), `data-p="${pi}" data-val="none"`)}</div>
        ${checked && !ok ? `<div class="hint">Answer: ${p.a.map(x => x === 'none' ? 'no relation' : `<span class="gk">${esc(x.w)}</span> (${esc(x.v)})`).join(' or ')}</div>` : ''}</div>`;
    } else if (p.k === 'mc') {
      title = esc(p.q);
      body = `<div class="chs col">${p.o.map((o, k) => chip(k, esc(o), a === k, p.a.includes(k), `data-p="${pi}" data-val="${k}"`)).join('')}</div>`;
    }
    return `<div class="part"><div class="ph"><b>${title}</b>${mark}</div>${body}</div>`;
  }
  function qPanel(P) {
    const {esc} = A(), q = P.qs[S.qi], checked = S.chk[S.qi];
    const tw = q.t ? `<span class="gk big2">${esc(q.t.w)}</span> <span class="hint">${esc(q.t.v)}</span>` : '';
    const last = S.qi === P.qs.length - 1;
    let foot;
    if (S.mode === 'learn') foot = checked ? `<button class="btn" id="nx">${last ? 'See passage score' : 'Next question'}</button>` : `<button class="btn" id="ck">Check</button><button class="btn alt" id="sk">Show answer</button>`;
    else foot = `<button class="btn alt" id="pv" ${S.qi ? '' : 'disabled'}>Previous</button><button class="btn" id="nx">${last ? 'Finish & score' : 'Next'}</button>`;
    return `<div class="qh"><span class="qn">${esc(q.n)}</span>${tw}${q.hint && !checked ? `<button class="ch sm" id="hn">Hint</button>` : ''}</div>
      <div id="hintx" class="hint" hidden>${esc(q.hint || '')}</div>
      ${q.parts.map((p, i) => partHtml(P, q, p, i)).join('')}
      ${checked ? `<div class="fb ${qScore(q, S.ans[S.qi]) === qMax(q) ? '' : 'no'}"><p><b>${qScore(q, S.ans[S.qi])} / ${qMax(q)} points.</b> ${esc(q.note || '')}</p>${reviewLinks(q)}</div>` : ''}
      <div class="nav">${foot}</div>`;
  }
  function reviewLinks(q) {
    const {esc, catById} = A(), ids = [...new Set(q.parts.filter(p => p.k === 'use' || p.k === 'two').flatMap(p => p.a.map(x => catId(x[0], x[1]))))].filter(id => catById[id]);
    return ids.length ? `<p class="hint">Review: ${ids.map(id => `<a href="#learn-${catById[id].sec}">${esc(catById[id].n)}</a>`).join(', ')}</p>` : '';
  }
  function viewPassage(pid) {
    const P = PL[pid]; if (!P) return viewList();
    if (!S || S.pid !== pid) load(pid);
    if (S.done) return viewScore(P);
    const {esc} = A(), score = P.qs.reduce((t, q, k) => t + (S.chk[k] && S.mode === 'learn' ? qScore(q, S.ans[k]) : 0), 0);
    $('#main').innerHTML = `<div class="pv">
      <div class="ptop"><a href="#passages" class="hint">← All passages</a>
        <div class="seg" role="group" aria-label="Mode"><button class="${S.mode === 'learn' ? 'on' : ''}" data-mode="learn">Learning</button><button class="${S.mode === 'test' ? 'on' : ''}" data-mode="test">Test</button></div></div>
      <h1>${esc(P.ref)}</h1>
      <p class="lede">Lesson ${P.L.n} · ${esc(P.L.title)} · ${esc(P.kind)}${S.mode === 'learn' ? ` · <b>${score}</b> of ${P.pts} points so far` : ''}</p>
      <div class="pgrid">
        <section class="ptext" lang="grc">${P.bg ? `<p class="bg">${esc(P.bg)}</p>` : ''}<div id="ptx">${tokensHtml(P)}</div></section>
        <section class="pq" id="pq">${qPanel(P)}</section>
      </div>
      <div class="dots">${P.qs.map((q, k) => `<button data-go="${k}" class="${S.chk[k] ? 'done' : S.ans[k].some(x => x != null) ? 'part' : ''} ${k === S.qi ? 'cur' : ''}">${esc(q.n)}</button>`).join('')}
        <button class="ch sm" id="full">${S.full ? 'Shorter usage lists' : 'Show every category'}</button><button class="ch sm" id="rs">Start passage again</button></div></div>`;
    bind(P);
    const box = document.querySelector('.ptext'), cur = document.querySelector('.tk.cur');
    if (box && cur && S.seenQi !== S.qi) {
      S.seenQi = S.qi;
      const br = box.getBoundingClientRect(), cr = cur.getBoundingClientRect();
      if (cr.top < br.top + 40 || cr.bottom > br.bottom - 20) box.scrollTop += cr.top - br.top - box.clientHeight / 3;
    }
  }
  function rerender(P) { const y = window.scrollY, b = document.querySelector('.ptext'), by = b ? b.scrollTop : 0, q0 = S && S.seenQi; viewPassage(P.id); window.scrollTo(0, y); const b2 = document.querySelector('.ptext'); if (b2 && S && q0 === S.qi) b2.scrollTop = by; }
  function bind(P) {
    const q = P.qs[S.qi];
    document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { if (S.mode === b.dataset.mode) return; S.mode = st().prefs.wbmode = b.dataset.mode; S.chk = P.qs.map(() => false); persist(); rerender(P); });
    document.querySelectorAll('#pq [data-p]').forEach(b => b.onclick = () => {
      const pi = +b.dataset.p, p = q.parts[pi]; let v = b.dataset.val;
      if (p.k === 'mc') v = +v;
      if (p.k === 'two') { const cur = S.ans[S.qi][pi] || []; v = cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v].slice(-2); }
      if (p.k === 'rel' && v === 'none' && S.ans[S.qi][pi] === 'none') v = null;
      S.ans[S.qi][pi] = v; persist(); rerender(P);
    });
    $('#ptx').onclick = e => {
      const b = e.target.closest('.qb'); if (b) { S.qi = +b.dataset.q; persist(); return rerender(P); }
      const t = e.target.closest('.tk'); if (!t || S.chk[S.qi]) return;
      const pi = q.parts.findIndex(p => p.k === 'rel'); if (pi < 0) return;
      S.ans[S.qi][pi] = {v: t.dataset.v, i: +t.dataset.i}; persist(); rerender(P);
    };
    const hn = $('#hn'); if (hn) hn.onclick = () => { $('#hintx').hidden = false; hn.remove(); };
    const ck = $('#ck'); if (ck) ck.onclick = () => grade(P, S.qi);
    const sk = $('#sk'); if (sk) sk.onclick = () => grade(P, S.qi);
    const nx = $('#nx'); if (nx) nx.onclick = () => {
      if (S.qi < P.qs.length - 1) { S.qi++; persist(); rerender(P); focusQ(); }
      else if (S.mode === 'test') finishTest(P);
      else { S.done = true; saveBest(P); persist(); viewPassage(P.id); window.scrollTo(0, 0); }
    };
    const pv = $('#pv'); if (pv) pv.onclick = () => { S.qi--; persist(); rerender(P); focusQ(); };
    document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { S.qi = +b.dataset.go; persist(); rerender(P); focusQ(); });
    $('#full').onclick = () => { S.full = !S.full; rerender(P); };
    $('#rs').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Click again to clear answers'; return; } delete st().wbcur[P.id]; A().save(); S = null; viewPassage(P.id); };
  }
  function focusQ() { if (window.innerWidth < 900) { const g = document.querySelector('.pq'); if (g) window.scrollTo(0, g.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45); return; } const q = document.querySelector('.pq'); if (q && q.getBoundingClientRect().top < 70) window.scrollTo(0, q.getBoundingClientRect().top + window.scrollY - 80); }
  function grade(P, k) {
    const q = P.qs[k]; S.chk[k] = true;
    q.parts.forEach((p, i) => { if (p.k === 'use') { const ok = partOk(p, S.ans[k][i]); p.a.forEach(x => { const id = catId(x[0], x[1]); if (A().catById[id]) A().record(id, ok); }); } });
    persist(); rerender(P);
  }
  function finishTest(P) {
    const left = S.ans.filter(a => a.some(x => x == null)).length;
    const nav = $('#pq .nav');
    if (left && !nav.dataset.sure) { nav.dataset.sure = 1; nav.insertAdjacentHTML('afterbegin', `<p class="hint" style="flex-basis:100%;margin:0">${left} question${left > 1 ? 's have' : ' has'} unanswered parts. Press Finish again to score anyway.</p>`); return; }
    P.qs.forEach((q, k) => { if (!S.chk[k]) grade(P, k); });
    S.done = true; saveBest(P); persist(); viewPassage(P.id); window.scrollTo(0, 0);
  }
  function saveBest(P) {
    const tot = P.qs.reduce((t, q, k) => t + qScore(q, S.ans[k]), 0), s = st();
    const r = s.wb[P.id] || {best:0, n:0}; r.best = Math.max(r.best, tot); r.last = tot; r.n++; r.t = Date.now(); s.wb[P.id] = r; S.total = tot;
  }
  function viewScore(P) {
    const {esc} = A(), tot = P.qs.reduce((t, q, k) => t + qScore(q, S.ans[k]), 0);
    const idx = WB.flatMap(L => L.ps).indexOf(P), next = WB.flatMap(L => L.ps)[idx + 1];
    $('#main').innerHTML = `<div class="pv"><a href="#passages" class="hint">← All passages</a><h1>${esc(P.ref)}</h1>
      <div class="score"><div class="num">${Math.round(100 * tot / P.pts)}%</div><div><p style="margin:0;font-size:19px"><b>${tot}</b> of <b>${P.pts}</b> points</p><p class="lede" style="margin:4px 0 0">Best so far: ${st().wb[P.id].best} points. Lesson ${P.L.n}: ${esc(P.L.title)}.</p></div></div>
      <div class="row"><button class="btn" id="again">Try this passage again</button>${next ? `<a class="btn alt" href="#${next.id}" style="text-decoration:none;display:inline-flex;align-items:center">Next: ${esc(next.ref)}</a>` : ''}</div>
      <h2 style="margin-top:26px">Question by question</h2>
      ${P.qs.map((q, k) => { const sc = qScore(q, S.ans[k]), mx = qMax(q);
        return `<div class="rev"><div class="hint">${esc(q.n)} · ${q.t ? `<span class="gk">${esc(q.t.w)}</span> (${esc(q.t.v)})` : ''} · <b class="${sc === mx ? 'k' : 'x'}">${sc}/${mx}</b></div>
          <ul class="ansl">${q.parts.map((p, i) => `<li class="${partOk(p, S.ans[k][i]) ? 'k' : 'x'}">${partOk(p, S.ans[k][i]) ? '✓' : '✗'} ${esc(p.k === 'mc' ? p.q : LABEL[p.k])}: ${answerText(P, p)}${partOk(p, S.ans[k][i]) ? '' : ` <span class="hint">(you: ${yours(P, p, S.ans[k][i])})</span>`}</li>`).join('')}</ul>
          ${q.note ? `<p class="hint" style="margin:4px 0 0">${esc(q.note)}</p>` : ''}</div>`; }).join('')}</div>`;
    $('#again').onclick = () => { delete st().wbcur[P.id]; A().save(); S = null; viewPassage(P.id); };
  }
  function answerText(P, p) {
    const {esc} = A();
    if (p.k in SETS) return esc(p.a.join(' or '));
    if (p.k === 'use') return esc(p.a.map(x => x[1]).join(' or '));
    if (p.k === 'two') return esc('any two of: ' + p.a.map(x => x[1]).join(', '));
    if (p.k === 'mc') return esc(p.a.map(i => p.o[i]).join(' or '));
    if (p.k === 'rel') return p.a.map(x => x === 'none' ? 'no relation' : `<span class="gk">${esc(x.w)}</span>`).join(' or ');
  }
  function yours(P, p, a) {
    const {esc} = A();
    if (a == null || (Array.isArray(a) && !a.length)) return 'no answer';
    if (p.k === 'mc') return esc(p.o[a]);
    if (p.k === 'two') return esc(a.join(', '));
    if (p.k === 'rel') return a === 'none' ? 'no relation' : `<span class="gk">${esc(P.vs.find(x => x[0] === a.v)[1].split(' ')[a.i])}</span>`;
    return esc(a);
  }
  return {view(mode) { init(); A().store.wb = A().store.wb || {}; if (mode === 'passages') { S = null; viewList(); } else viewPassage(mode); window.scrollTo(0, 0); }};
})();
