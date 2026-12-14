/* =====================================================================
   Overhoor — gedeelde engine voor de oefen-apps (eerst Frans; later
   Latijn en andere vakken).

   De engine weet niets van een vak of boek. Een app laadt:
     1. deze engine (+ overhoor.css),
     2. de taalregels van het vak   (inhoud/<vak>/taal.js  → Overhoor.taal),
     3. de inhoud per hoofdstuk     (inhoud/<vak>/<boek>/…  → Overhoor.unit),
     4. en roept Overhoor.start({...}) aan.

   Voortgang staat in localStorage onder <opslag>pref, <opslag>toets,
   <opslag>known, <opslag>hard en <opslag>own. Item-id's zijn stabiel:
   woorden "v:<doeltaal>|<nl>", grammatica "g:<groep>:<vraag>".
   Verander die niet, anders raakt de leerling zijn voortgang kwijt.
   ===================================================================== */
(function () {
'use strict';

const O = window.Overhoor = { units: [], hulp: {} };
let T = null;                                   // taalregels van het vak

/* Aanmelden door de inhoudsbestanden */
O.taal = t => { T = t; };
O.unit = u => { O.units.push(u); };
/* Grammatica-vraag. Een generator geeft een lijst hiervan terug;
   id en antwoordbegrip vult de engine zelf in. */
O.G = (grp, q, a, opts, sub, note) => ({ grp, q, a, opts, sub, note });

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const flat = x => x.normalize('NFD').replace(/[̀-ͯ]/g, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const show = a => a.replace(/\|\|/g, ' / ');

/* Normaliseren voor het nakijken: kleine letters, rechte apostrof,
   œ→oe, leestekens weg, spaties samenvoegen. Accenten tellen mee,
   tenzij het vak "accenten: false" zegt (bijvoorbeeld Latijn). */
function norm(x) {
  x = x.toLowerCase().replace(/[’‘`´]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .replace(/[.?!¡¿,;:"«»]/g, ' ').replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ').trim();
  return T && T.accenten === false ? flat(x) : x;
}

/* Alle goedgekeurde antwoorden bij een tekst uit de lijst.
   ||  gelijkwaardige antwoorden       (le fils unique||la fille unique)
   ,   synoniemen (niet in zinnenlijsten: s)
   (e) beide vormen                    (français(e))
   (…) toelichting, telt niet mee      (l'ami (m))
   nl: bij een Nederlands antwoord mag de/het/een weg. */
function acc(str, s, nl) {
  const out = new Set();
  for (const p of str.split('||')) {
    const vs = p.includes('(e)') ? [p.replace(/\(e\)/g, ''), p.replace(/\(e\)/g, 'e')] : [p];
    for (let v of vs) {
      v = v.replace(/\s*\([^)]*\)/g, '');
      for (let x of (s ? [v] : v.split(/,\s*/))) {
        x = norm(x); if (!x) continue; out.add(x);
        if (nl) out.add(x.replace(/^(de|het|een) /, ''));
      }
    }
  }
  return out;
}
/* Een lijst als tekst: één regel per item, "nl = doeltaal". */
const parse = d => (d || '').split('\n').map(l => l.trim()).filter(l => l.includes('='))
  .map(l => { const i = l.indexOf('='); return { nl: l.slice(0, i).trim(), fr: l.slice(i + 1).trim() }; })
  .filter(p => p.nl && p.fr);

/* =====================================================================
   START
   cfg: { titel, ondertitel, opslag: 'fo-', toets: [lijst-id's] }
   ===================================================================== */
O.start = function (cfg) {
  if (!T) throw new Error('Overhoor: laad eerst de taalregels (Overhoor.taal).');
  const PRE = cfg.opslag;
  const st = {
    get(k, d) { try { const v = localStorage.getItem(PRE + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); } catch (e) {} }
  };
  const lidw = T.lidwoorden || [];
  const LIDW = new RegExp('^(' + lidw.map(w => w.endsWith("'") ? w : w + ' ').join('|') + ')');
  const ART = new RegExp('^(' + lidw.concat(['de', 'het', 'een']).join('|') + ')\\b', 'i');

  document.body.insertAdjacentHTML('afterbegin', markup(cfg));

  /* ---------- lijsten ---------- */
  let OWN = st.get('own', '');
  const L = [], U = {};
  O.units.forEach(u => {
    U[u.u] = u.titel;
    u.lijsten.forEach(l => L.push({ id: l.id, u: u.u, n: l.n, t: l.t, s: l.s, k: l.k, g: l.g, d: l.woorden, soort: l.soort || '' }));
  });
  L.push({ id: 'own', u: 0, n: '', t: 'Eigen woorden' });
  U[0] = 'Eigen woorden';
  const UORD = O.units.map(u => u.u).concat([0]);
  const lab = l => (l.n ? l.n + ' ' : '') + l.t;
  const dataOf = l => l.id === 'own' ? OWN : l.d;

  /* Synoniemen over lijsten heen: "de vriend" mag l'ami én le copain zijn. */
  let N2F, F2N;
  function buildMaps() {
    N2F = new Map(); F2N = new Map();
    const add = (m, k, vals) => { if (!m.has(k)) m.set(k, new Set()); vals.forEach(x => m.get(k).add(x)); };
    for (const l of L) {
      if (l.g) continue;
      for (const p of parse(dataOf(l))) { const nv = acc(p.nl, l.s, 1), fv = acc(p.fr, l.s, 0); nv.forEach(v => add(N2F, v, fv)); fv.forEach(v => add(F2N, v, nv)); }
    }
  }
  function itemsOf(l, dir) { return raw(l, dir).map(i => (i.src = lab(l), i.soort = l.soort, i)); }
  function raw(l, dir) {
    if (l.g) return l.g().map(g => ({ id: 'g:' + g.grp + ':' + g.q, q: g.q, a: g.a, acc: acc(g.a, 1, 0), opts: g.opts, sub: g.sub, note: g.note || '', fr: true, grp: g.grp }));
    const nf = dir === 'nf';
    return parse(dataOf(l)).map(p => {
      const q = nf ? p.nl : p.fr, a = nf ? p.fr : p.nl, all = new Set(acc(a, l.s, !nf));
      acc(q, l.s, nf).forEach(k => { const m = (nf ? N2F : F2N).get(k); if (m) m.forEach(x => all.add(x)); });
      return { id: 'v:' + p.fr + '|' + p.nl, q: show(q), a: show(a), acc: all, fr: nf, grp: 'v' + dir + (l.s ? 's' : '') + (l.k || ''), note: '' };
    });
  }
  const dedupe = a => { const s = new Set(); return a.filter(i => !s.has(i.id) && s.add(i.id)); };
  const allItems = dir => dedupe(L.flatMap(l => itemsOf(l, dir)));

  /* ---------- keuzes en voortgang ---------- */
  let toets = st.get('toets', cfg.toets || []);
  const pref = st.get('pref', {});
  const sel = new Set(pref.sel || toets);
  const P = { dir: pref.dir || 'nf', mode: pref.mode || 'type', n: pref.n || 'all' };
  let hard = st.get('hard', {}), known = st.get('known', {});
  const kn = items => items.filter(i => known[i.id]).length;
  const meter = (k, n) => `<span class="meter"><i style="width:${n ? k / n * 100 : 0}%"></i></span>`;

  function selItems() { return dedupe(L.filter(l => sel.has(l.id)).flatMap(l => itemsOf(l, P.dir))); }
  function rToets() {
    const ls = L.filter(l => toets.includes(l.id)), it = dedupe(ls.flatMap(l => itemsOf(l, P.dir))), k = kn(it);
    $('#toetsList').innerHTML = ls.map(l => `<span>${esc(lab(l))}</span>`).join('');
    $('#toetsProg').innerHTML = `${meter(k, it.length)}<span>${k} van ${it.length} in één keer goed gehad</span>`;
    const same = sel.size === toets.length && toets.every(i => sel.has(i));
    $('#toetsSel').textContent = same ? 'Toetsstof is gekozen' : 'Kies de toetsstof';
    $('#toetsSel').disabled = same;
  }
  function rSetup() {
    $('#lists').innerHTML = UORD.map(u => {
      const ls = L.filter(l => l.u === u && (u || OWN.trim()));
      if (!ls.length) return '';
      return `<div class="grp" data-u="${u}"><div class="gh"><h3>${esc(U[u])}</h3>${u ? `<button class="mini" data-all="${u}">Alles aan/uit</button>` : ''}</div><div class="chips">${ls.map(l => {
        const it = itemsOf(l, P.dir), k = kn(it);
        return `<label class="chip${l.g ? ' gr' : ''}${toets.includes(l.id) ? ' tt' : ''}" data-soort="${l.soort || ''}"><input type="checkbox" value="${l.id}"${sel.has(l.id) ? ' checked' : ''}><span><b>${esc(lab(l))}</b><small>${k} van ${it.length} gekend${l.g ? ' · grammatica' : ''}</small>${meter(k, it.length)}</span></label>`;
      }).join('')}</div></div>`;
    }).join('');
    rToets();
    document.querySelectorAll('.seg').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', P[s.dataset.k] === b.dataset.v)));
    upd();
  }
  function upd() {
    const n = selItems().length, k = P.n === 'all' ? n : Math.min(n, +P.n);
    $('#go').textContent = n ? `Start · ${k} ${k === 1 ? 'vraag' : 'vragen'}` : 'Kies eerst een lijst';
    $('#go').disabled = !n;
    const h = allItems(P.dir).filter(i => hard[i.id]).length;
    $('#hard').hidden = !h; $('#hard').textContent = `Oefen je lastige woorden (${h})`;
    st.set('pref', { sel: [...sel], ...P });
  }
  $('#lists').addEventListener('change', e => { if (e.target.type === 'checkbox') { e.target.checked ? sel.add(e.target.value) : sel.delete(e.target.value); upd(); rToets(); } });
  $('#toetsSel').addEventListener('click', () => { sel.clear(); toets.forEach(i => sel.add(i)); rSetup(); });
  $('#toetsSet').addEventListener('click', () => { if (!sel.size) return; toets = L.filter(l => sel.has(l.id)).map(l => l.id); st.set('toets', toets); rSetup(); });
  $('#lists').addEventListener('click', e => {
    const u = e.target.dataset.all; if (!u) return;
    const ids = L.filter(l => l.u === +u).map(l => l.id); const on = ids.every(i => sel.has(i));
    ids.forEach(i => on ? sel.delete(i) : sel.add(i)); rSetup();
  });
  document.querySelectorAll('.seg').forEach(s => s.addEventListener('click', e => { const v = e.target.closest('button')?.dataset.v; if (!v) return; P[s.dataset.k] = v; rSetup(); }));
  $('#ownT').value = OWN;
  $('#ownSave').addEventListener('click', () => {
    OWN = $('#ownT').value; st.set('own', OWN); buildMaps();
    const n = parse(OWN).length; if (n) sel.add('own');
    $('#ownMsg').textContent = n ? `${n} woorden bewaard` : 'Geen regels met = gevonden'; rSetup();
  });

  /* ---------- voortgang overzetten (zonder account) ----------
     De code is gewoon de inhoud van de opslag-keys. Bij terugzetten wordt
     samengevoegd: wat op een van beide apparaten gekend was, blijft gekend. */
  const KEYS = ['pref', 'toets', 'known', 'hard', 'own'];
  function code() { const o = {}; KEYS.forEach(k => { const v = st.get(k, null); if (v != null) o[PRE + k] = v; }); return JSON.stringify(o); }
  $('#sync').addEventListener('toggle', () => { if ($('#sync').open) $('#bkOut').value = code(); });
  $('#bkCopy').addEventListener('click', () => {
    const t = $('#bkOut'); t.value = code(); t.select();
    const ok = () => { $('#bkMsg').textContent = 'Gekopieerd'; };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t.value).then(ok, () => { document.execCommand('copy'); ok(); });
    else { document.execCommand('copy'); ok(); }
  });
  $('#bkLoad').addEventListener('click', () => {
    let d;
    try { d = JSON.parse($('#bkIn').value.trim()); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || !KEYS.some(k => (PRE + k) in d)) { $('#bkMsg2').textContent = 'Dat is geen geldige code voor deze app.'; return; }
    const sk = d[PRE + 'known'], sh = d[PRE + 'hard'], so = d[PRE + 'own'], stt = d[PRE + 'toets'];
    if (sk && typeof sk === 'object') for (const id in sk) known[id] = 1;
    if (sh && typeof sh === 'object') for (const id in sh) hard[id] = Math.max(hard[id] || 0, +sh[id] || 0);
    if (typeof so === 'string' && so.trim()) {
      const have = new Set(OWN.split('\n').map(x => x.trim()).filter(Boolean));
      const extra = so.split('\n').map(x => x.trim()).filter(x => x && !have.has(x));
      if (extra.length) OWN = (OWN.trim() ? OWN.replace(/\s+$/, '') + '\n' : '') + extra.join('\n');
      $('#ownT').value = OWN; st.set('own', OWN); buildMaps();
    }
    if (Array.isArray(stt) && stt.length) { toets = stt.filter(id => L.some(l => l.id === id)); st.set('toets', toets); }
    st.set('known', known); st.set('hard', hard);
    $('#bkIn').value = ''; $('#bkMsg2').textContent = 'Voortgang samengevoegd.'; rSetup();
  });

  function view(v) { ['setup', 'quiz', 'done'].forEach(x => $('#' + x).hidden = x !== v); window.scrollTo(0, 0); }

  /* ---------- uitspraak (optioneel, stem van het apparaat) ---------- */
  const canSpeak = !!(T.tts && 'speechSynthesis' in window && window.SpeechSynthesisUtterance);
  function say(t) {
    if (!canSpeak) return;
    t = String(t).split(' / ')[0].replace(/\([^)]*\)/g, '').replace(/_+/g, '…').trim();
    const u = new SpeechSynthesisUtterance(t); u.lang = T.tts; u.rate = .9;
    const v = speechSynthesis.getVoices().find(v => (v.lang || '').replace('_', '-').toLowerCase().startsWith(T.tts.slice(0, 2).toLowerCase()));
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  /* Welke tekst in de doeltaal hoort bij deze vraag? */
  function sayText(it) {
    if (!it.fr) return it.q;                                       // vraag staat in de doeltaal
    if (it.grp[0] !== 'v' && it.q.includes('___') && !it.q.includes('→')) return it.q.replace(/_+/, it.a.split(' / ')[0]);
    return it.a;
  }
  $('#say').addEventListener('mousedown', e => e.preventDefault());
  $('#say').addEventListener('click', () => cur && say(sayText(cur)));

  /* =====================================================================
     OVERHOREN
     Vragen geschud; een fout antwoord komt 2 à 3 vragen later terug;
     de ronde is klaar als alles één keer goed is. "In één keer goed"
     telt voor de score en voor "gekend".
     ===================================================================== */
  let S, cur, pending = null, TM, POOL = {};
  const ACC = T.toetsen || [];
  function start(items) {
    if (!items.length) return;
    POOL = {}; allItems(P.dir).forEach(i => (POOL[i.grp] || (POOL[i.grp] = [])).push(i.a));
    S = { total: items.length, items, queue: shuffle(items), bad: new Map(), firstOk: 0, known: 0, tried: new Set() };
    view('quiz'); next();
  }
  $('#go').addEventListener('click', () => { let it = shuffle(selItems()); if (P.n !== 'all') it = it.slice(0, +P.n); start(it); });
  $('#hard').addEventListener('click', () => start(allItems(P.dir).filter(i => hard[i.id])));
  $('#quit').addEventListener('click', () => { clearTimeout(TM); view('setup'); rSetup(); });
  $('#back').addEventListener('click', () => { view('setup'); rSetup(); });
  $('#again').addEventListener('click', () => start([...S.bad.values()]));

  function prog() { $('#bar').style.width = (S.known / S.total * 100) + '%'; $('#prog').textContent = `${S.known} van ${S.total}`; }
  function next() {
    clearTimeout(TM); pending = null;
    if (!S.queue.length) return finish();
    cur = S.queue[0];
    $('#src').textContent = cur.src || '';
    $('.card').dataset.soort = cur.soort || '';
    $('#q').textContent = cur.q;
    $('#sub').textContent = cur.sub || (cur.fr ? `Vertaal naar het ${T.naam}` : 'Vertaal naar het Nederlands');
    $('#q').lang = cur.fr ? (cur.grp[0] === 'v' ? 'nl' : T.code) : T.code;
    $('#say').hidden = !canSpeak || cur.fr;                         // doeltaal-antwoord pas na het antwoorden
    $('#fb').className = 'fb'; $('#fb').innerHTML = ''; $('#acts').innerHTML = '';
    prog();
    const b = $('#body');
    if (P.mode === 'type') {
      b.innerHTML = `<form id="tf" autocomplete="off"><input id="ans" ${cur.fr ? `lang="${T.code}"` : ''} autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Jouw antwoord"><div class="keys"${cur.fr && ACC.length ? '' : ' hidden'}>${ACC.map(c => `<button type="button" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div><button class="go">Controleer</button></form>`;
      $('#ans').focus();
    } else if (P.mode === 'mc') {
      b.innerHTML = `<div class="opts">${options(cur).map((o, i) => `<button class="opt" data-o="${esc(o)}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
    } else {
      b.innerHTML = `<button class="flip" id="flip">Weet je het? Tik om om te draaien</button>`;
    }
  }
  function options(it) {
    if (it.opts) return it.opts.slice();
    const art = x => ART.test(x);
    const c = shuffle([...new Set(POOL[it.grp] || [])].filter(a => a !== it.a && !it.acc.has(norm(a))));
    c.sort((x, y) => (art(x) === art(it.a) ? 0 : 1) - (art(y) === art(it.a) ? 0 : 1));
    return shuffle([it.a, ...c.slice(0, 3)]);
  }
  const isRight = o => o === cur.a || cur.acc.has(norm(o));
  function check(v) {
    const n = norm(v); if (!n) return;
    let ok = cur.acc.has(n), msg = '';
    if (!ok) {
      const all = [...cur.acc];
      if (all.some(x => flat(x) === flat(n))) msg = 'Bijna! Let op de accenten.';
      else if (cur.fr && lidw.length && all.some(x => x !== n && x.replace(LIDW, '') === n)) msg = 'Bijna! Vergeet het lidwoord niet.';
    }
    const i = $('#ans'); i.readOnly = true; i.classList.add(ok ? 'ok' : 'bad');
    answer(ok, msg);
  }
  function answer(ok, msg) {
    pending = { ok };
    $('#say').hidden = !canSpeak;
    const note = cur.note ? `<span class="note">${esc(cur.note)}</span>` : '';
    const fb = $('#fb');
    if (ok) { fb.className = 'fb ok'; fb.innerHTML = `Goed! <b>${esc(cur.a)}</b>${note}`; TM = setTimeout(commit, cur.note ? 2200 : 900); }
    else { fb.className = 'fb bad'; fb.innerHTML = `${esc(msg || 'Helaas.')} Het goede antwoord is <b>${esc(cur.a)}</b>${note}`; }
    $('#acts').innerHTML = (ok ? '' : `<button data-a="ov">Ik had het goed</button>`) + `<button class="next" data-a="go">Verder</button>`;
    if (!ok) $('#acts .next').focus();
  }
  function commit() {
    if (!pending) return; clearTimeout(TM);
    const ok = pending.ok; pending = null;
    const it = S.queue.shift(), first = !S.tried.has(it.id); S.tried.add(it.id);
    if (ok) { S.known++; if (first) { S.firstOk++; known[it.id] = 1; if (hard[it.id]) { hard[it.id]--; if (!hard[it.id]) delete hard[it.id]; } } }
    else { S.bad.set(it.id, it); delete known[it.id]; hard[it.id] = (hard[it.id] || 0) + 1; S.queue.splice(Math.min(S.queue.length, 2 + Math.floor(Math.random() * 2)), 0, it); }
    st.set('hard', hard); st.set('known', known); next();
  }
  $('#body').addEventListener('submit', e => { e.preventDefault(); pending ? commit() : check($('#ans').value); });
  $('#body').addEventListener('mousedown', e => { if (e.target.dataset.k) e.preventDefault(); });
  $('#body').addEventListener('click', e => {
    const k = e.target.closest('[data-k]');
    if (k) { const i = $('#ans'); if (i.readOnly) return; const c = k.dataset.k, a = i.selectionStart ?? i.value.length, z = i.selectionEnd ?? a; i.value = i.value.slice(0, a) + c + i.value.slice(z); i.focus(); i.setSelectionRange(a + c.length, a + c.length); return; }
    const o = e.target.closest('.opt');
    if (o && !pending) { const ok = isRight(o.dataset.o); document.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (isRight(b.dataset.o)) b.classList.add('good'); }); if (!ok) o.classList.add('bad'); answer(ok, ''); return; }
    if (e.target.closest('#flip')) flip();
  });
  function flip() {
    $('#body').innerHTML = `<p class="ans">${esc(cur.a)}</p>${cur.note ? `<p class="sub">${esc(cur.note)}</p>` : ''}`;
    pending = { ok: false, flash: 1 };
    $('#say').hidden = !canSpeak;
    $('#acts').innerHTML = `<button data-a="no">Nog niet</button><button class="next" data-a="yes">Ik wist het</button>`;
  }
  $('#acts').addEventListener('click', e => {
    const a = e.target.closest('button')?.dataset.a; if (!a || !pending) return;
    if (a === 'ov' || a === 'yes') pending.ok = true;
    if (a === 'no') pending.ok = false;
    commit();
  });
  document.addEventListener('keydown', e => {
    if ($('#quiz').hidden) return;
    if (P.mode === 'mc' && !pending && /^[1-6]$/.test(e.key)) { document.querySelectorAll('.opt')[+e.key - 1]?.click(); return; }
    if (P.mode === 'flash') {
      if (!pending && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); flip(); return; }
      if (pending && e.key === '1') { pending.ok = false; commit(); return; }
      if (pending && e.key === '2') { pending.ok = true; commit(); return; }
    }
    if (pending && !pending.flash && e.key === 'Enter' && P.mode !== 'type') { e.preventDefault(); commit(); }
  });
  function finish() {
    view('done');
    const pct = Math.round(S.firstOk / S.total * 100);
    $('#score').textContent = pct + '%';
    $('#scoreTxt').textContent = `${S.firstOk} van de ${S.total} in één keer goed`;
    const bad = [...S.bad.values()];
    $('#badH').textContent = bad.length ? 'Deze gingen eerst fout' : 'Alles in één keer goed!';
    const per = new Map();
    for (const i of S.items) { const r = per.get(i.src) || { n: 0, k: 0 }; r.n++; if (!S.bad.has(i.id)) r.k++; per.set(i.src, r); }
    const ord = s => L.findIndex(l => lab(l) === s), sk = s => (L.find(l => lab(l) === s) || {}).soort || '';
    $('#per').innerHTML = [...per].sort((a, b) => ord(a[0]) - ord(b[0])).map(([s, r]) => `<div data-soort="${sk(s)}"><b>${esc(s)}</b>${meter(r.k, r.n)}<span>${r.k}/${r.n}</span></div>`).join('');
    $('#badL').innerHTML = bad.map(i => `<li data-soort="${i.soort || ''}"><span>${esc(i.q)}</span><b>${esc(i.a)}</b><small>${esc(i.src)}</small></li>`).join('');
    $('#again').hidden = !bad.length;
  }

  buildMaps(); rSetup();
  /* voor tests en foutzoeken */
  O.debug = { allItems, L, acc, norm, sayText };
};

/* ---------- de pagina ---------- */
function markup(cfg) {
  const t = T.naam;
  return `
<header><div class="wrap">${cfg.kicker ? `<span class="kicker">${esc(cfg.kicker)}</span>` : ''}<h1>${esc(cfg.titel)}</h1><p>${esc(cfg.ondertitel || '')}</p></div></header>
<main class="wrap">
<section id="setup">
  <div class="toets">
    <h2>Toets deze week</h2>
    <p class="tl" id="toetsList"></p>
    <div class="tp" id="toetsProg"></div>
    <div class="tb"><button id="toetsSel">Kies de toetsstof</button><button id="toetsSet" class="mini">Huidige keuze als toetsstof bewaren</button></div>
  </div>
  <div id="lists"></div>

  <h3 class="opt-h">Richting</h3>
  <div class="seg" data-k="dir"><button data-v="nf">Nederlands → ${esc(t)}</button><button data-v="fn">${esc(t)} → Nederlands</button></div>
  <p class="hint">Grammatica vraagt altijd het ${esc(T.bijv || t)} antwoord.</p>

  <h3 class="opt-h">Manier</h3>
  <div class="seg" data-k="mode"><button data-v="type">Typen</button><button data-v="mc">Meerkeuze</button><button data-v="flash">Flashcards</button></div>

  <h3 class="opt-h">Aantal vragen</h3>
  <div class="seg" data-k="n"><button data-v="10">10</button><button data-v="20">20</button><button data-v="all">Alles</button></div>

  <details>
    <summary>Eigen woorden toevoegen</summary>
    <p class="hint">Eén woord per regel, Nederlands = ${esc(t)}. Zelf overtypen uit het boek is ook al leren.</p>
    <textarea id="ownT" placeholder="${esc(cfg.voorbeeld || '')}" spellcheck="false"></textarea>
    <button id="ownSave">Bewaar mijn lijst</button> <span id="ownMsg" class="hint"></span>
  </details>
  <details id="sync">
    <summary>Voortgang overzetten naar een ander apparaat</summary>
    <p class="hint">Je voortgang staat alleen in deze browser. Kopieer deze code en plak hem op het andere apparaat hieronder. De voortgang wordt samengevoegd: wat je op een van beide kende, blijft gekend.</p>
    <textarea id="bkOut" readonly></textarea>
    <button id="bkCopy">Kopieer mijn code</button> <span id="bkMsg" class="hint"></span>
    <textarea id="bkIn" placeholder="Plak hier de code van je andere apparaat" spellcheck="false"></textarea>
    <button id="bkLoad">Voeg samen</button> <span id="bkMsg2" class="hint"></span>
  </details>
  <p class="hint">Voortgang en eigen woorden worden alleen in deze browser bewaard. Met de code hierboven neem je ze mee.</p>

  <div class="startbar">
    <button id="go" class="primary">Start</button>
    <button id="hard" hidden></button>
  </div>
</section>

<section id="quiz" hidden>
  <div class="qtop"><div class="bar"><i id="bar"></i></div><span id="prog"></span><button id="quit" class="ghost">Stoppen</button></div>
  <div class="card">
    <div class="ctop"><span class="tag" id="src"></span><button id="say" class="say" type="button" aria-label="Spreek uit" title="Spreek uit" hidden>🔊</button></div>
    <p class="sub" id="sub"></p>
    <p class="q" id="q"></p>
    <div id="body"></div>
    <div class="fb" id="fb" aria-live="polite"></div>
    <div class="acts" id="acts"></div>
  </div>
</section>

<section id="done" hidden>
  <div class="res"><p class="big" id="score"></p><p id="scoreTxt"></p></div>
  <h3>Per onderdeel</h3>
  <div id="per" class="per"></div>
  <h3 id="badH">Deze gingen fout</h3>
  <ul id="badL" class="bl"></ul>
  <div class="acts"><button id="again" class="next">Oefen de foute opnieuw</button><button id="back">Terug naar de lijsten</button></div>
</section>
</main>`;
}
})();
