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
   woorden "v:<doeltaal>|<nl>", luisteren "l:<doeltaal>|<nl>",
   grammatica "g:<groep>:<vraag>". Verander die niet, anders raakt de
   leerling zijn voortgang kwijt.

   Een lijst (in Overhoor.unit) kan hebben:
     id, n (nummer), t (titel), woorden (tekst) of g (generator),
     s: 1      zinnenlijst (komma is geen synoniem; bij meerkeuze: zin bouwen)
     k: 'n'    getallen (bij luisteren mag het antwoord in cijfers)
     soort     vaardigheid, alleen voor de kleur
     richting  'fn' = in het boek alleen doeltaal → Nederlands leren
     uitleg    korte uitleg (html) bij grammatica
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
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const flat = x => x.normalize('NFD').replace(/[̀-ͯ]/g, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const show = a => a.replace(/\|\|/g, ' / ');
const first = a => String(a).split(' / ')[0];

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

/* Blokjes voor "zin bouwen": woorden zonder leestekens, eerste woord klein. */
function blocks(a) {
  const t = first(a).replace(/\s*\([^)]*\)/g, '').split(/\s+/)
    .filter(w => w && !/^[.?!,;:]+$/.test(w)).map(w => w.replace(/[.?!,;:]+$/, ''));
  if (t.length) t[0] = t[0][0].toLowerCase() + t[0].slice(1);
  return t;
}

/* =====================================================================
   START
   cfg: { titel, ondertitel, kicker, opslag: 'fo-', toets: [lijst-id's],
          proef: aantal vragen in een proeftoets (standaard 30) }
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
    u.lijsten.forEach(l => L.push({ id: l.id, u: u.u, n: l.n, t: l.t, s: l.s, k: l.k, g: l.g, d: l.woorden, soort: l.soort || '', richting: l.richting || '', uitleg: l.uitleg || '' }));
  });
  L.push({ id: 'own', u: 0, n: '', t: 'Eigen woorden' });
  U[0] = 'Eigen woorden';
  const UORD = O.units.map(u => u.u).concat([0]);
  const lab = l => (l.n ? l.n + ' ' : '') + l.t;
  const dataOf = l => l.id === 'own' ? OWN : l.d;
  const byId = id => L.find(l => l.id === id);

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
  /* Richting "boek": lijsten met richting 'fn' doeltaal → NL, de rest NL → doeltaal. */
  const dirOf = (l, dir) => dir === 'boek' ? (l.richting === 'fn' ? 'fn' : 'nf') : dir;
  function itemsOf(l, dir) { return raw(l, dir).map(i => (i.src = lab(l), i.soort = l.soort, i.lijst = l.id, i)); }
  function raw(l, dir) {
    if (l.g) return l.g().map(g => ({ id: 'g:' + g.grp + ':' + g.q, q: g.q, a: show(g.a), acc: acc(g.a, 1, 0), opts: g.opts, sub: g.sub, note: g.note || '', fr: true, grp: g.grp }));
    dir = dirOf(l, dir);
    if (dir === 'luister') return parse(dataOf(l)).map(p => {
      const nr = l.k === 'n', all = acc(p.fr, l.s, 0);
      if (nr) acc(p.nl, 1, 0).forEach(x => all.add(x));
      return { id: 'l:' + p.fr + '|' + p.nl, q: nr ? 'Welk getal hoor je?' : 'Wat hoor je?', a: nr ? p.nl + ' · ' + show(p.fr) : show(p.fr), acc: all, fr: true,
        grp: 'vl' + (l.s ? 's' : '') + (l.k || ''), note: '', listen: true, say: show(p.fr), zin: !!l.s,
        sub: nr ? 'Luister en schrijf het getal op, in cijfers of in het ' + T.naam : 'Luister en schrijf op wat je hoort' };
    });
    const nf = dir === 'nf';
    return parse(dataOf(l)).map(p => {
      const q = nf ? p.nl : p.fr, a = nf ? p.fr : p.nl, all = new Set(acc(a, l.s, !nf));
      acc(q, l.s, nf).forEach(k => { const m = (nf ? N2F : F2N).get(k); if (m) m.forEach(x => all.add(x)); });
      return { id: 'v:' + p.fr + '|' + p.nl, q: show(q), a: show(a), acc: all, fr: nf, grp: 'v' + dir + (l.s ? 's' : '') + (l.k || ''), note: '', zin: !!l.s };
    });
  }
  const dedupe = a => { const s = new Set(); return a.filter(i => !s.has(i.id) && s.add(i.id)); };
  const allItems = dir => dedupe(L.flatMap(l => itemsOf(l, dir)));

  /* ---------- keuzes en voortgang ---------- */
  let toets = st.get('toets', cfg.toets || []);
  const pref = st.get('pref', {});
  const sel = new Set(pref.sel || toets);
  const P = { dir: pref.dir || 'boek', mode: pref.mode || 'type', n: pref.n || 'all' };
  let hard = st.get('hard', {}), known = st.get('known', {});
  const kn = items => items.filter(i => known[i.id]).length;
  const meter = (k, n) => `<span class="meter"><i style="width:${n ? k / n * 100 : 0}%"></i></span>`;

  function selItems() { return dedupe(L.filter(l => sel.has(l.id)).flatMap(l => itemsOf(l, P.dir))); }
  function rToets() {
    const ls = L.filter(l => toets.includes(l.id)), it = dedupe(ls.flatMap(l => itemsOf(l, P.dir))), k = kn(it);
    $('#toetsList').innerHTML = ls.map(l => `<span data-soort="${l.soort}">${esc(lab(l))}</span>`).join('');
    $('#toetsProg').innerHTML = `${meter(k, it.length)}<span>${k} van ${it.length} in één keer goed gehad</span>`;
    const same = sel.size === toets.length && toets.every(i => sel.has(i));
    $('#toetsSel').textContent = same ? 'Toetsstof is gekozen' : 'Kies de toetsstof';
    $('#toetsSel').disabled = same;
    $('#proef').disabled = !ls.length;
  }
  const DIRHINT = {
    boek: 'Zoals in het boek: lijsten met FN vraagt de app van ' + T.naam + ' naar Nederlands, de rest van Nederlands naar ' + T.naam + '. Grammatica vraagt altijd het ' + (T.bijv || T.naam) + ' antwoord.',
    nf: 'Grammatica vraagt altijd het ' + (T.bijv || T.naam) + ' antwoord.',
    fn: 'Grammatica vraagt altijd het ' + (T.bijv || T.naam) + ' antwoord.',
    luister: 'Je hoort een woord of zin in het ' + T.naam + ' en schrijft op wat je hoort. Bij meerkeuze bouw je zinnen uit blokjes. Grammatica gaat gewoon door.'
  };
  function rSetup() {
    $('#lists').innerHTML = UORD.map(u => {
      const ls = L.filter(l => l.u === u && (u || OWN.trim()));
      if (!ls.length) return '';
      const ul = ls.filter(l => l.uitleg);
      return `<div class="grp" data-u="${u}"><div class="gh"><h3>${esc(U[u])}</h3>${u ? `<button class="mini" data-all="${u}">Alles aan/uit</button>` : ''}</div><div class="chips">${ls.map(l => {
        const it = itemsOf(l, P.dir), k = kn(it);
        const rt = u && !l.g ? `<em class="rt">${l.richting === 'fn' ? 'FN' : 'FN · NF'}</em>` : '';
        return `<label class="chip${l.g ? ' gr' : ''}${toets.includes(l.id) ? ' tt' : ''}" data-soort="${l.soort || ''}"><input type="checkbox" value="${l.id}"${sel.has(l.id) ? ' checked' : ''}><span><b>${esc(lab(l))}</b><small>${k} van ${it.length} gekend${l.g ? ' · grammatica' : ''}${rt}</small>${meter(k, it.length)}</span></label>`;
      }).join('')}</div>${ul.length ? `<p class="ul">Uitleg: ${ul.map(l => `<button class="mini" data-uitleg="${l.id}" data-soort="${l.soort}">${esc(lab(l))}</button>`).join('')}</p>` : ''}</div>`;
    }).join('');
    rToets();
    $$('.seg').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', P[s.dataset.k] === b.dataset.v)));
    $('#dirHint').textContent = DIRHINT[P.dir] + (P.dir === 'luister' ? voiceNote() : '');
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
    const ub = e.target.closest('[data-uitleg]'); if (ub) { uitleg(ub.dataset.uitleg); return; }
    const u = e.target.dataset.all; if (!u) return;
    const ids = L.filter(l => l.u === +u).map(l => l.id); const on = ids.every(i => sel.has(i));
    ids.forEach(i => on ? sel.delete(i) : sel.add(i)); rSetup();
  });
  $$('.seg').forEach(s => s.addEventListener('click', e => { const v = e.target.closest('button')?.dataset.v; if (!v) return; P[s.dataset.k] = v; rSetup(); }));
  $('#ownT').value = OWN;
  $('#ownSave').addEventListener('click', () => {
    OWN = $('#ownT').value; st.set('own', OWN); buildMaps();
    const n = parse(OWN).length; if (n) sel.add('own');
    $('#ownMsg').textContent = n ? `${n} woorden bewaard` : 'Geen regels met = gevonden'; rSetup();
  });

  /* ---------- uitleg bij grammatica ---------- */
  function uitleg(id) {
    const l = byId(id); if (!l || !l.uitleg) return;
    const d = $('#uitlegD');
    d.dataset.soort = l.soort;
    $('#uitlegT').textContent = lab(l);
    $('#uitlegB').innerHTML = l.uitleg;
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  $('#uitlegX').addEventListener('click', () => { const d = $('#uitlegD'); d.close ? d.close() : d.removeAttribute('open'); });
  $('#uitlegD').addEventListener('click', e => { if (e.target === e.currentTarget && e.currentTarget.close) e.currentTarget.close(); });
  $('#uit').addEventListener('click', () => cur && uitleg(cur.lijst));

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

  function view(v) { ['setup', 'quiz', 'done'].forEach(x => $('#' + x).hidden = x !== v); document.body.dataset.view = v; window.scrollTo(0, 0); }

  /* ---------- uitspraak en luisteren (stem van het apparaat, gratis) ---------- */
  const canSpeak = !!(T.tts && 'speechSynthesis' in window && window.SpeechSynthesisUtterance);
  const tl = T.tts ? T.tts.slice(0, 2).toLowerCase() : '';
  const lng = v => (v.lang || '').replace('_', '-');
  const isTL = v => lng(v).toLowerCase().startsWith(tl);
  /* Stemmen laden vaak pas even later (vooral in Chrome): bewaar ze zodra ze er zijn. */
  let VO = [];
  function loadVoices() { try { VO = speechSynthesis.getVoices() || []; } catch (e) { VO = []; } }
  const vScore = v => (lng(v) === T.tts ? 4 : 0) + (/natural|google|premium|enhanced|online|amélie|audrey|thomas|denise|henri|hortense|julie/i.test(v.name) ? 2 : 0);
  const tlVoices = () => VO.filter(isTL).sort((x, y) => vScore(y) - vScore(x));
  /* De gekozen stem (per apparaat bewaard), anders de beste stem in de doeltaal. */
  function voice() { const vs = tlVoices(), want = st.get('stem', ''); return vs.find(v => v.name === want) || vs[0] || null; }
  function voiceNote() {
    if (!canSpeak) return ' Deze browser kan geen tekst voorlezen; kies een andere richting.';
    return !VO.length || voice() ? '' : ' Let op: op dit apparaat is geen ' + (T.bijv || T.naam) + ' stem gevonden. Kijk bij "Uitspraak" hieronder hoe je er een toevoegt.';
  }
  function onVoices() { loadVoices(); rStem(); if (!$('#setup').hidden) $('#dirHint').textContent = DIRHINT[P.dir] + (P.dir === 'luister' ? voiceNote() : ''); }
  if (canSpeak) {
    loadVoices();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', onVoices); else speechSynthesis.onvoiceschanged = onVoices;
  }
  function say(t, rate) {
    if (!canSpeak) return;
    if (!VO.length) loadVoices();
    const v = voice();
    /* Zijn de stemmen bekend maar zit er geen in de doeltaal bij, dan niet
       voorlezen: anders hoor je een Engelse stem die Frans probeert. */
    if (!v && VO.length) { noVoice(); return; }
    t = first(t).replace(/\([^)]*\)/g, '').replace(/_+/g, '…').trim();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = v ? lng(v) : T.tts; u.rate = rate || .9;
    if (v) u.voice = v;
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function noVoice() {
    const m = $('#vmsg'); if (!m) return;
    m.hidden = false;
    m.textContent = 'Op dit apparaat is geen ' + (T.bijv || T.naam) + ' stem gevonden, dus de app leest niet voor. Bij "Uitspraak" op het beginscherm staat hoe je er een toevoegt.';
  }

  /* ---------- instelling: welke stem ---------- */
  const HOW = (() => {
    const ua = navigator.userAgent;
    if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iPhone/iPad: Instellingen → Toegankelijkheid → Gesproken materiaal → Stemmen → ' + T.naam + '. Kies een stem en download hem (de "verbeterde" klinkt het best).';
    if (/android/i.test(ua)) return 'Android: open Instellingen en zoek op "tekst-naar-spraak". Kies als engine "Spraakservices van Google", tik op het tandwiel → Spraakgegevens installeren → ' + T.naam + '. Sluit daarna de browser helemaal af en open de app opnieuw. Werkt het in deze browser niet, probeer dan Chrome.';
    if (/windows/i.test(ua)) return 'Windows: Instellingen → Tijd en taal → Spraak → Stemmen toevoegen → ' + T.naam + '. Of open de app in Microsoft Edge of Chrome: die hebben zelf al goede stemmen.';
    if (/macintosh/i.test(ua)) return 'Mac: Systeeminstellingen → Toegankelijkheid → Gesproken materiaal → Systeemstem → Beheer stemmen → ' + T.naam + '.';
    return 'Voeg in de instellingen van je apparaat een ' + (T.bijv || T.naam) + ' stem toe (tekst-naar-spraak), of probeer een andere browser.';
  })();
  function rStem() {
    if (!$('#stemSel')) return;
    if (!canSpeak) { $('#stemInfo').textContent = 'Deze browser kan geen tekst voorlezen.'; $('#stemSel').hidden = $('#stemTest').hidden = true; return; }
    const vs = tlVoices(), cv = voice();
    $('#stemSel').hidden = !vs.length;
    $('#stemSel').innerHTML = vs.map(v => `<option value="${esc(v.name)}"${cv && v.name === cv.name ? ' selected' : ''}>${esc(v.name)} (${esc(lng(v))})${v.localService === false ? ' · online' : ''}</option>`).join('');
    $('#stemInfo').textContent = vs.length
      ? (vs.length > 1 ? 'Kies de stem die het best klinkt. ' : '') + 'Stemmen met "online" werken alleen met internet.'
      : VO.length ? 'Geen ' + (T.bijv || T.naam) + ' stem gevonden op dit apparaat. ' + HOW
        : 'De stemmen worden nog geladen, of deze browser toont ze niet. Tik op "Test de stem". Hoor je een Engelse uitspraak? ' + HOW;
  }
  if (canSpeak) {
    $('#stemSel').addEventListener('change', e => { st.set('stem', e.target.value); });
    $('#stemTest').addEventListener('click', () => {
      loadVoices(); rStem();
      const v = voice();
      if (!v && VO.length) { $('#stemInfo').textContent = 'Geen ' + (T.bijv || T.naam) + ' stem gevonden. ' + HOW; return; }
      say(T.test || 'Bonjour');
      $('#stemNow').textContent = v ? 'Je hoort: ' + v.name + ' (' + lng(v) + ').' : 'De browser kiest zelf een stem voor ' + T.tts + '. Klinkt het Engels? ' + HOW;
    });
  }
  $('#stemD').addEventListener('toggle', () => { if ($('#stemD').open) { loadVoices(); rStem(); } });
  rStem();
  /* Welke tekst in de doeltaal hoort bij deze vraag? */
  function sayText(it) {
    if (it.say) return it.say;
    if (!it.fr) return it.q;                                       // vraag staat in de doeltaal
    if (it.grp[0] !== 'v' && it.q.includes('___') && !it.q.includes('→')) return it.q.replace(/_+/, first(it.a));
    return it.a;
  }
  $('#say').addEventListener('mousedown', e => e.preventDefault());
  $('#say').addEventListener('click', () => cur && say(sayText(cur)));

  /* =====================================================================
     OVERHOREN
     Vragen geschud; een fout antwoord komt 2 à 3 vragen later terug;
     de ronde is klaar als alles één keer goed is. "In één keer goed"
     telt voor de score en voor "gekend".
     Proeftoets: elke vraag één keer, geen hulp, cijfer aan het eind.
     ===================================================================== */
  let S, cur, pending = null, TM, POOL = {};
  const ACC = T.toetsen || [];
  const MODE = () => S && S.test ? 'type' : P.mode;
  function start(items, o) {
    if (!items.length) return;
    o = o || {};
    const dir = o.dir || P.dir;
    POOL = {}; allItems(dir).forEach(i => (POOL[i.grp] || (POOL[i.grp] = [])).push(i.a));
    S = { total: items.length, items, queue: o.test ? items.slice() : shuffle(items), bad: new Map(), firstOk: 0, known: 0, tried: new Set(), test: !!o.test };
    $('#quiz').classList.toggle('test', S.test);
    $('#vmsg').hidden = true;
    view('quiz'); next();
  }
  $('#go').addEventListener('click', () => { let it = shuffle(selItems()); if (P.n !== 'all') it = it.slice(0, +P.n); start(it); });
  $('#hard').addEventListener('click', () => start(allItems(P.dir).filter(i => hard[i.id])));
  $('#quit').addEventListener('click', () => { clearTimeout(TM); if (canSpeak) speechSynthesis.cancel(); view('setup'); rSetup(); });
  $('#back').addEventListener('click', () => { view('setup'); rSetup(); });
  $('#again').addEventListener('click', () => start([...S.bad.values()]));

  /* Proeftoets: een steekproef uit de toetsstof, elke lijst minstens 2 vragen,
     woorden in de richting van het boek. */
  $('#proef').addEventListener('click', () => {
    const N = cfg.proef || 30, ls = L.filter(l => toets.includes(l.id));
    const per = ls.map(l => shuffle(itemsOf(l, 'boek'))).filter(a => a.length);
    const tot = per.reduce((s, a) => s + a.length, 0); if (!tot) return;
    const seen = new Set(), pick = [];
    per.forEach(a => { const n = Math.min(a.length, Math.max(2, Math.round(a.length / tot * N))); a.slice(0, n).forEach(i => { if (!seen.has(i.id)) { seen.add(i.id); pick.push(i); } }); });
    start(shuffle(pick).slice(0, Math.max(N, ls.length * 2)), { test: true, dir: 'boek' });
  });

  function prog() {
    $('#bar').style.width = (S.known / S.total * 100) + '%';
    $('#prog').textContent = S.test ? `Proeftoets · ${S.known + 1} van ${S.total}` : `${S.known} van ${S.total}`;
  }
  function next() {
    clearTimeout(TM); pending = null;
    if (!S.queue.length) return finish();
    cur = S.queue[0];
    const M = MODE(), build = M === 'mc' && cur.zin;
    $('#src').textContent = cur.src || '';
    $('.card').dataset.soort = cur.soort || '';
    $('#q').textContent = cur.q;
    $('#sub').textContent = cur.sub || (build ? 'Zet de blokjes in de goede volgorde' : cur.fr ? `Vertaal naar het ${T.naam}` : 'Vertaal naar het Nederlands');
    $('#q').lang = cur.fr ? (cur.grp[0] === 'v' ? 'nl' : T.code) : T.code;
    $('#say').hidden = !canSpeak || cur.fr || S.test;              // doeltaal-antwoord pas na het antwoorden
    $('#uit').hidden = S.test || !(byId(cur.lijst) || {}).uitleg;
    $('#fb').className = 'fb'; $('#fb').innerHTML = ''; $('#acts').innerHTML = '';
    prog();
    const b = $('#body');
    const play = cur.listen ? `<div class="play"><button type="button" class="pl" data-play="1">🔊 Nog eens</button><button type="button" class="pl" data-play=".55">🐢 Langzaam</button></div>` : '';
    if (build) {
      const t = blocks(cur.a);
      let order = shuffle(t.map((w, i) => i));
      for (let n = 0; n < 5 && t.length > 1 && order.every((x, i) => x === i); n++) order = shuffle(order);
      b.innerHTML = `${play}<div class="bAns" id="bAns" ${cur.fr ? `lang="${T.code}"` : ''} aria-label="Jouw zin"></div><div class="bPool" id="bPool" ${cur.fr ? `lang="${T.code}"` : ''}>${order.map(i => `<button type="button" class="blk" data-b="${i}">${esc(t[i])}</button>`).join('')}</div><button class="go" id="bGo" type="button">Controleer</button>`;
    } else if (M === 'type') {
      b.innerHTML = `${play}<form id="tf" autocomplete="off"><input id="ans" ${cur.fr ? `lang="${T.code}"` : ''} ${cur.listen && /n$/.test(cur.grp) ? 'inputmode="text"' : ''} autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Jouw antwoord"><div class="keys"${cur.fr && ACC.length ? '' : ' hidden'}>${ACC.map(c => `<button type="button" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div><button class="go">${S.test ? 'Volgende' : 'Controleer'}</button></form>`;
      $('#ans').focus();
    } else if (M === 'mc') {
      b.innerHTML = `${play}<div class="opts">${options(cur).map((o, i) => `<button class="opt" data-o="${esc(o)}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
    } else {
      b.innerHTML = `${play}<button class="flip" id="flip">${cur.listen ? 'Weet je hoe je het schrijft? Tik om om te draaien' : 'Weet je het? Tik om om te draaien'}</button>`;
    }
    if (cur.listen) setTimeout(() => say(cur.say), 250);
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
    if (S.test) { pending = { ok }; return commit(); }               // proeftoets: geen hulp, door naar de volgende
    if (!ok) {
      const all = [...cur.acc];
      if (all.some(x => flat(x) === flat(n))) msg = 'Bijna! Let op de accenten.';
      else if (cur.fr && lidw.length && all.some(x => x !== n && x.replace(LIDW, '') === n)) msg = 'Bijna! Vergeet het lidwoord niet.';
    }
    const i = $('#ans'); if (i) { i.readOnly = true; i.classList.add(ok ? 'ok' : 'bad'); }
    const ba = $('#bAns'); if (ba) { ba.classList.add(ok ? 'ok' : 'bad'); $$('.blk').forEach(x => x.disabled = true); $('#bGo').hidden = true; }
    answer(ok, msg);
  }
  function answer(ok, msg) {
    pending = { ok };
    $('#say').hidden = !canSpeak;
    const note = cur.note ? `<span class="note">${esc(cur.note)}</span>` : '';
    const fb = $('#fb');
    if (ok) { fb.className = 'fb ok'; fb.innerHTML = `Goed! <b>${esc(cur.a)}</b>${note}`; TM = setTimeout(commit, cur.note ? 2200 : cur.listen ? 1400 : 900); }
    else { fb.className = 'fb bad'; fb.innerHTML = `${esc(msg || 'Helaas.')} Het goede antwoord is <b>${esc(cur.a)}</b>${note}`; }
    $('#acts').innerHTML = (ok ? '' : `<button data-a="ov">Ik had het goed</button>`) + `<button class="next" data-a="go">Verder</button>`;
    if (!ok) $('#acts .next').focus();
  }
  function commit() {
    if (!pending) return; clearTimeout(TM);
    const ok = pending.ok; pending = null;
    const it = S.queue.shift(), firstTry = !S.tried.has(it.id); S.tried.add(it.id);
    if (ok || S.test) S.known++;
    if (ok) { if (firstTry) { S.firstOk++; known[it.id] = 1; if (hard[it.id]) { hard[it.id]--; if (!hard[it.id]) delete hard[it.id]; } } }
    else {
      S.bad.set(it.id, it); delete known[it.id]; hard[it.id] = (hard[it.id] || 0) + 1;
      if (!S.test) S.queue.splice(Math.min(S.queue.length, 2 + Math.floor(Math.random() * 2)), 0, it);
    }
    st.set('hard', hard); st.set('known', known); next();
  }
  $('#body').addEventListener('submit', e => { e.preventDefault(); pending ? commit() : check($('#ans').value); });
  $('#body').addEventListener('mousedown', e => { if (e.target.dataset.k || e.target.closest('.pl')) e.preventDefault(); });
  $('#body').addEventListener('click', e => {
    const k = e.target.closest('[data-k]');
    if (k) { const i = $('#ans'); if (i.readOnly) return; const c = k.dataset.k, a = i.selectionStart ?? i.value.length, z = i.selectionEnd ?? a; i.value = i.value.slice(0, a) + c + i.value.slice(z); i.focus(); i.setSelectionRange(a + c.length, a + c.length); return; }
    const pl = e.target.closest('[data-play]');
    if (pl) { say(cur.say, +pl.dataset.play === 1 ? .9 : +pl.dataset.play); return; }
    const bl = e.target.closest('.blk');
    if (bl && !pending) { (bl.parentNode.id === 'bPool' ? $('#bAns') : $('#bPool')).appendChild(bl); return; }
    if (e.target.closest('#bGo') && !pending) { const w = [...$$('#bAns .blk')].map(x => x.textContent).join(' '); if (w) check(w); return; }
    const o = e.target.closest('.opt');
    if (o && !pending) { const ok = isRight(o.dataset.o); $$('.opt').forEach(b => { b.disabled = true; if (isRight(b.dataset.o)) b.classList.add('good'); }); if (!ok) o.classList.add('bad'); answer(ok, ''); return; }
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
    if ($('#quiz').hidden || ($('#uitlegD').open)) return;
    const M = MODE();
    if (M === 'mc' && !pending && /^[1-6]$/.test(e.key)) { $$('.opt')[+e.key - 1]?.click(); return; }
    if (M === 'flash') {
      if (!pending && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); flip(); return; }
      if (pending && e.key === '1') { pending.ok = false; commit(); return; }
      if (pending && e.key === '2') { pending.ok = true; commit(); return; }
    }
    if (pending && !pending.flash && e.key === 'Enter' && M !== 'type') { e.preventDefault(); commit(); }
  });
  function finish() {
    view('done');
    const T_ = S.test, bad = [...S.bad.values()];
    if (T_) {
      const c = 1 + 9 * S.firstOk / S.total;
      $('#score').textContent = (Math.round(c * 10) / 10).toFixed(1).replace('.', ',');
      $('#scoreTxt').textContent = `Proeftoets: ${S.firstOk} van de ${S.total} goed`;
    } else {
      $('#score').textContent = Math.round(S.firstOk / S.total * 100) + '%';
      $('#scoreTxt').textContent = `${S.firstOk} van de ${S.total} in één keer goed`;
    }
    $('#badH').textContent = bad.length ? (T_ ? 'Deze waren fout' : 'Deze gingen eerst fout') : 'Alles in één keer goed!';
    const per = new Map();
    for (const i of S.items) { const r = per.get(i.lijst) || { n: 0, k: 0 }; r.n++; if (!S.bad.has(i.id)) r.k++; per.set(i.lijst, r); }
    const rows = [...per].sort((a, b) => L.findIndex(l => l.id === a[0]) - L.findIndex(l => l.id === b[0]));
    $('#per').innerHTML = rows.map(([id, r]) => { const l = byId(id) || {}; return `<div data-soort="${l.soort || ''}"><b>${esc(lab(l))}</b>${meter(r.k, r.n)}<span>${r.k}/${r.n}</span></div>`; }).join('');
    /* advies: onderdelen onder de 70% */
    const weak = rows.filter(([, r]) => r.k / r.n < .7).map(([id]) => byId(id)).filter(Boolean);
    $('#advies').hidden = !weak.length;
    $('#advies').innerHTML = weak.length ? `<p><b>Oefen nog:</b> ${weak.map(l => esc(lab(l))).join(', ')}.${weak.some(l => l.uitleg) ? ' Lees eerst de uitleg bij de grammatica.' : ''}</p><button id="weakGo" class="next">Oefen deze onderdelen</button>` : '';
    if (weak.length) $('#weakGo').onclick = () => { sel.clear(); weak.forEach(l => sel.add(l.id)); start(shuffle(selItems())); };
    $('#badL').innerHTML = bad.map(i => `<li data-soort="${i.soort || ''}"><span>${esc(i.listen ? '🔊 ' + i.say : i.q)}</span><b>${esc(i.a)}</b><small>${esc(i.src)}</small></li>`).join('');
    $('#again').hidden = !bad.length;
  }

  buildMaps(); rSetup();
  /* voor tests en foutzoeken */
  O.debug = { allItems, L, acc, norm, sayText, blocks };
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
    <div class="tb"><button id="toetsSel">Kies de toetsstof</button><button id="proef">Proeftoets met cijfer</button><button id="toetsSet" class="mini">Huidige keuze als toetsstof bewaren</button></div>
  </div>
  <div id="lists"></div>

  <h3 class="opt-h">Richting</h3>
  <div class="seg" data-k="dir"><button data-v="boek">Zoals het boek</button><button data-v="nf">Nederlands → ${esc(t)}</button><button data-v="fn">${esc(t)} → Nederlands</button><button data-v="luister">🔊 Luisteren</button></div>
  <p class="hint" id="dirHint"></p>

  <h3 class="opt-h">Manier</h3>
  <div class="seg" data-k="mode"><button data-v="type">Typen</button><button data-v="mc">Meerkeuze</button><button data-v="flash">Flashcards</button></div>
  <p class="hint">Bij meerkeuze bouw je zinnen uit blokjes.</p>

  <h3 class="opt-h">Aantal vragen</h3>
  <div class="seg" data-k="n"><button data-v="10">10</button><button data-v="20">20</button><button data-v="all">Alles</button></div>

  <details>
    <summary>Eigen woorden toevoegen</summary>
    <p class="hint">Eén woord per regel, Nederlands = ${esc(t)}. Zelf overtypen uit het boek is ook al leren.</p>
    <textarea id="ownT" placeholder="${esc(cfg.voorbeeld || '')}" spellcheck="false"></textarea>
    <button id="ownSave">Bewaar mijn lijst</button> <span id="ownMsg" class="hint"></span>
  </details>
  <details id="stemD">
    <summary>Uitspraak (stem)</summary>
    <p class="hint">De app leest voor met een stem van je eigen apparaat. Dat is gratis en werkt zonder account.</p>
    <select id="stemSel" aria-label="Stem"></select>
    <button id="stemTest" type="button">Test de stem</button>
    <p class="hint" id="stemNow"></p>
    <p class="hint" id="stemInfo"></p>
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
    <div class="ctop"><span class="tag" id="src"></span><span class="cbtn"><button id="uit" class="say" type="button" hidden>Uitleg</button><button id="say" class="say" type="button" aria-label="Spreek uit" title="Spreek uit" hidden>🔊</button></span></div>
    <p class="vmsg" id="vmsg" hidden></p>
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
  <div id="advies" class="advies" hidden></div>
  <h3 id="badH">Deze gingen fout</h3>
  <ul id="badL" class="bl"></ul>
  <div class="acts"><button id="again" class="next">Oefen de foute opnieuw</button><button id="back">Terug naar de lijsten</button></div>
</section>
</main>
<dialog id="uitlegD" class="uitleg"><div class="uh"><h2 id="uitlegT"></h2><button id="uitlegX" class="mini" type="button">Sluiten</button></div><div id="uitlegB" class="ub"></div></dialog>`;
}
})();
