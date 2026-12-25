import { ACHULU, HALLULU, MARKS, GUNINTHAM_WORDS, VATTULU, WORD_GROUPS, PHRASES, DIALOGUE, PADYALU, SAMETHALU } from './data.js';
import { COMICS } from './comics.js';
import { heroArt, parrot, seetha, bujji, crow } from './art.js';
import { say, listen, stopListening, stopSpeaking, grade, canListen, canSpeak, hasTeluguVoice, LISTEN_ERRORS } from './speech.js';
import { initVoice, talkView, bindTalk, stopTalk, voiceButton, bindVoiceButton, deviceInfo } from './voice.js';
import { initWrite, makeBoard, writeView, bindWrite, stopWrite, markWritten } from './write.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const app = $('#app');

// Split Telugu text into aksharas (syllable blocks): consonant clusters joined by virama, plus vowel sign and sunna/visarga.
const AKSHARA = /(?:[క-హౘ-ౚ](?:్[క-హౘ-ౚ])*[ా-్ౕౖౢౣ]?|[అ-ఔౠౡ])[ఀ-ః]*|\S/gu;
const aksharas = w => w.match(AKSHARA) || [];

// ---------------- progress (kept in this browser) ----------------
const KEY = 'aksharam.v1';
const today = () => new Date().toISOString().slice(0, 10);
let P = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
P = { xp: 0, streak: 0, last: '', known: {}, spoken: {}, badges: [], comics: [], poems: [], games: 0, roman: true, english: true, ...P };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {} };

const LEVELS = [
  [0, 'ఓనమాలు', 'First letters'], [60, 'అక్షరాలు', 'Letters'], [160, 'గుణింతాలు', 'Syllables'], [320, 'వత్తులు', 'Conjuncts'],
  [520, 'పదాలు', 'Words'], [800, 'వాక్యాలు', 'Sentences'], [1150, 'సామెతలు', 'Proverbs'], [1600, 'పద్యాలు', 'Verses'], [2200, 'కవి', 'Poet'], [3000, 'పండితులు', 'Scholar'],
];
function level() {
  let i = 0; while (i + 1 < LEVELS.length && P.xp >= LEVELS[i + 1][0]) i++;
  const [base, te, en] = LEVELS[i];
  const next = LEVELS[i + 1]?.[0];
  return { n: i + 1, te, en, pct: next ? Math.round(((P.xp - base) / (next - base)) * 100) : 100, next };
}
const BADGES = {
  first: ['🌱', 'మొదటి అడుగు', 'First step: earned your first points'],
  achulu: ['🔤', 'అచ్చులు', 'Got every vowel right in a game'],
  voice: ['🎙️', 'గొంతు', 'Said your first word out loud'],
  ten: ['🗣️', 'మాటకారి', 'Spoke 10 different words or phrases'],
  comic: ['📖', 'కథ', 'Read a comic strip'],
  poem: ['🪷', 'పద్యం', 'Recited a line of poetry'],
  streak3: ['🔥', 'మూడు రోజులు', 'Practised three days in a row'],
  perfect: ['🏆', 'పదికి పది', 'A perfect 10 out of 10 game'],
  chat: ['🦜', 'చిలకమ్మ స్నేహం', 'Finished a chat with Chilakamma'],
  scholar: ['🎓', 'విద్యార్థి', 'Reached 500 points'],
  write: ['✍️', 'బలపం', 'Wrote your first letter on the slate'],
  write20: ['📜', 'లేఖకులు', 'Wrote 20 different letters or words'],
};
function award(id) {
  if (P.badges.includes(id)) return;
  P.badges.push(id); save();
  const [ic, te, en] = BADGES[id];
  toast(`${ic} <b lang="te">${te}</b> · ${en}`, 4200);
}
function addXP(n) {
  const before = level().n;
  const d = today();
  if (P.last !== d) {
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    P.streak = P.last === y ? P.streak + 1 : 1;
    P.last = d;
  }
  P.xp += n; save();
  if (P.xp > 0) award('first');
  if (P.streak >= 3) award('streak3');
  if (P.xp >= 500) award('scholar');
  const after = level();
  if (after.n > before) toast(`⭐ Level ${after.n}: <b lang="te">${after.te}</b> · ${after.en}`, 4200);
  renderStats();
}
function markSpoken(text) {
  if (!P.spoken[text]) { P.spoken[text] = 1; save(); }
  award('voice');
  if (Object.keys(P.spoken).length >= 10) award('ten');
}

// ---------------- little UI helpers ----------------
let toastTimer;
function toast(html, ms = 2200) {
  const t = $('#toast');
  t.innerHTML = html; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), ms);
}
function renderStats() {
  const L = level();
  $('#stats').innerHTML = `<span title="Points">✦ ${P.xp}</span><span title="Days in a row">🔥 ${P.streak || 0}</span><span class="lvl" title="${esc(L.en)}"><span lang="te">${L.te}</span></span>`;
}
const speakBtn = (text, label = 'Listen') => canSpeak ? `<button class="ib" data-say="${esc(text)}" title="${label}" aria-label="${label}">🔊</button>` : '';
const micBtn = (text, r = '', en = '', alts = '') => `<button class="ib mic" data-practice="${esc(text)}" data-r="${esc(r)}" data-en="${esc(en)}" data-alts="${esc(alts)}" title="Say it" aria-label="Say it out loud">🎤</button>`;
const rom = r => P.roman ? `<span class="rom">${esc(r)}</span>` : '';
const eng = e => P.english ? `<span class="eng">${esc(e)}</span>` : '';

let voiceNoteShown = false;
async function sayAndWarn(text) {
  const ok = hasTeluguVoice();
  if (!ok && !voiceNoteShown) {
    voiceNoteShown = true;
    toast('This device has no Telugu voice installed, so playback may be silent or in another accent. Android and iPhone usually have one; on a computer, follow the romanization.', 6500);
  }
  await say(text);
}

// ---------------- the big slate (letter viewer + mic) ----------------
let slate = null; // { items, i }
let slateBoard = null; // the chalk slate beside the letter
function openSlate(items, i = 0) {
  slate = { items, i };
  $('#slate').hidden = false;
  document.body.classList.add('locked');
  drawSlate();
  $('#slate .close').focus();
}
function closeSlate() {
  stopListening(); stopSpeaking();
  if (slateBoard) { slateBoard.destroy(); slateBoard = null; }
  $('#slate').hidden = true; slate = null;
  document.body.classList.remove('locked');
}
function bigSize(t) {
  const n = aksharas(t).length;
  if (n <= 1) return 'xl';
  if (n <= 3) return 'l';
  if (n <= 6) return 'm';
  return 's';
}
function drawSlate() {
  const it = slate.items[slate.i];
  const parts = aksharas(it.big);
  const trace = P.trace !== false && aksharas(it.big).length <= 4;
  $('#slateIn').classList.toggle('tracing', trace);
  $('#slate .body').innerHTML = `<div class="slateMain">
    <div class="count">${slate.i + 1} / ${slate.items.length}</div>
    <div class="big ${bigSize(it.big)}" lang="te">${esc(it.big)}</div>
    <div class="romBig">${esc(it.r || '')}</div>
    ${it.hint ? `<div class="hint">${esc(it.hint)}</div>` : ''}
    ${it.parts && parts.length > 1 ? `<div class="parts" lang="te">${parts.map(p => `<span>${esc(p)}</span>`).join('<i>+</i>')}</div>` : ''}
    ${it.en ? `<div class="hint">${esc(it.en)}</div>` : ''}
    ${it.word ? `<button class="exword" data-say="${esc(it.word[0])}"><span class="emo">${it.word[3] || ''}</span><span lang="te">${esc(it.word[0])}</span><small>${esc(it.word[1])} · ${esc(it.word[2])}</small></button>` : ''}
    <div class="slateBtns">
      ${canSpeak ? `<button class="btn" data-say="${esc(it.say || it.big)}">🔊 Listen</button>` : ''}
      <button class="btn hot" id="slateMic">🎤 Say it</button>
      ${aksharas(it.big).length <= 4 ? `<button class="btn" id="slateTrace" aria-pressed="${trace}">✍️ Trace</button>` : ''}
    </div>
    <label class="hands"><input type="checkbox" id="slateHands" ${P.hands !== false ? 'checked' : ''}> Hands-free: listen${trace ? '' : ' and move on'} by voice</label>
    <div class="heard" id="slateHeard" aria-live="polite"></div></div>
    ${trace ? '<div class="slateSide"><p class="sideNote">Trace it with your finger</p><div id="slateBoard"></div></div>' : ''}`;
  if (slateBoard) { slateBoard.destroy(); slateBoard = null; }
  if (trace) slateBoard = makeBoard($('#slateBoard'), { text: it.big, guide: true, onResult: r => {
    if (!r.pass) return;
    addXP(r.pct >= 92 ? 8 : 5); markWritten(it.big);
    say(r.pct >= 92 ? 'చాలా బాగా రాశారు!' : 'బాగుంది!');
  } });
  const tb = $('#slateTrace');
  if (tb) tb.onclick = () => { P.trace = !trace; save(); stopListening(); stopSpeaking(); drawSlate(); };
  $('#slate .prev').disabled = slate.i === 0;
  $('#slate .next').disabled = slate.i === slate.items.length - 1;
  const mine = slate;
  const idx = slate.i;
  const still = () => slate === mine && slate.i === idx && !$('#slate').hidden;
  const go = () => practise({ el: $('#slateHeard'), btn: $('#slateMic'), targets: [it.say || it.big, ...(it.alts || [])], key: it.big, onDone: stars => {
    // Hands-free: after a good answer, move on to the next letter by itself.
    if (stars >= 2 && P.hands !== false && !trace && still() && slate.i < slate.items.length - 1) setTimeout(() => still() && stepSlate(1), 1400);
  } });
  $('#slateMic').onclick = () => { stopSpeaking(); go(); };
  $('#slateHands').onchange = e => { P.hands = e.target.checked; save(); };
  // Voice-first: read the item aloud, then (hands-free) listen for the learner's turn.
  (async () => {
    await say(it.say || it.big);
    if (still() && P.hands !== false && canListen && !$('#slateMic').disabled) go();
  })();
}
function stepSlate(d) {
  if (!slate) return;
  const n = slate.i + d;
  if (n < 0 || n >= slate.items.length) return;
  stopListening(); stopSpeaking(); slate.i = n; drawSlate();
}

// Mic practice used everywhere: listen, grade, show what was heard.
async function practise({ el, btn, targets, key, xp = 5, onDone }) {
  if (!canListen) {
    el.innerHTML = `<p class="warn">${LISTEN_ERRORS.unsupported}</p><button class="btn small" data-selfcheck="${esc(key)}">I said it ✓</button>`;
    el.querySelector('[data-selfcheck]').onclick = () => { addXP(2); markSpoken(key); el.innerHTML = '<p class="good">Nice. Keep practising out loud!</p>'; onDone && onDone(1); };
    return;
  }
  btn.classList.add('listening'); btn.disabled = true;
  el.innerHTML = '<p class="listening-note"><span class="pulse"></span> Listening… speak now in Telugu</p>';
  const res = await listen();
  btn.classList.remove('listening'); btn.disabled = false;
  if (!res.ok) {
    el.innerHTML = `<p class="warn">${esc(LISTEN_ERRORS[res.error] || 'Something went wrong. Try again.')}</p>`;
    onDone && onDone(null);
    return;
  }
  const g = grade(res.alts, targets);
  const stars = '★'.repeat(g.stars) + '☆'.repeat(3 - g.stars);
  const msg = g.stars === 3 ? ['చాలా బాగుంది!', 'Excellent!'] : g.stars === 2 ? ['బాగుంది!', 'Good, nearly there!'] : g.stars === 1 ? ['పరవాలేదు', 'Not bad. Listen once more and try again.'] : ['మళ్ళీ ప్రయత్నించండి', 'Try again.'];
  el.innerHTML = `<div class="stars s${g.stars}">${stars}</div><p><b lang="te">${msg[0]}</b> ${msg[1]}</p><p class="small">I heard: <span lang="te">“${esc(g.heard)}”</span>${g.telugu ? '' : ' (that did not come through as Telugu; check the browser is allowed to use Telugu)'}</p>`;
  if (g.stars >= 2) { addXP(xp + (g.stars === 3 ? 5 : 0)); markSpoken(key); }
  onDone && onDone(g.stars);
}

// ---------------- views ----------------
const NAV = [
  ['#home', 'ముంగిలి', 'Home'], ['#talk', 'మాట్లాడు', 'Talk'], ['#read', 'చదువు', 'Read'], ['#write', 'రాయి', 'Write'], ['#play', 'ఆటలు', 'Play'], ['#speak', 'మాటలు', 'Speak'],
  ['#comics', 'బొమ్మల కథలు', 'Comics'], ['#padyalu', 'పద్యాలు', 'Poetry'], ['#samethalu', 'సామెతలు', 'Proverbs'],
];

function home() {
  const L = level();
  const card = (href, te, en, desc, cls = '') => `<a class="card ${cls}" href="${href}"><span class="te" lang="te">${te}</span><b>${en}</b><small>${desc}</small></a>`;
  return `
  <section class="hero">
    <div class="heroText">
      <p class="kicker" lang="te">తెలుగు నేర్చుకుందాం</p>
      <h1><span lang="te">అక్షరం</span><small>Aksharam · learn to read and speak Telugu</small></h1>
      <p class="lede">Big letters, every గుణింతం and వత్తు, words with pictures, games you can talk to, comic-strip lessons, poems and proverbs.</p>
      <div class="levelbar"><div><b lang="te">${L.te}</b> · Level ${L.n} · ${L.en}</div><div class="bar"><i style="width:${L.pct}%"></i></div><small>${P.xp} points${L.next ? ` · ${L.next - P.xp} to the next level` : ''}</small></div>
      <div class="cta"><a class="btn hot" href="#talk">🎙️ Learn by talking</a><a class="btn" href="#read-achulu">Start with అ</a><a class="btn" href="#play">Play a game</a></div>
    </div>
    <div class="heroArt">${heroArt()}</div>
  </section>
  <section class="grid cards">
    ${card('#talk', 'మాట్లాడి నేర్చుకో', 'Learn by talking', 'Seetha speaks, you answer out loud, hands-free', 'warm')}
    ${card('#write', 'రాయడం', 'Write', 'Trace letters on a chalk slate, write words you see or hear', 'warm')}
    ${card('#read-achulu', 'అచ్చులు', 'Vowels', '16 vowel letters, big and clear')}
    ${card('#read-hallulu', 'హల్లులు', 'Consonants', '36 consonants with picture words')}
    ${card('#read-guninthalu', 'గుణింతాలు', 'Vowel signs', 'క కా కి కీ… every combination')}
    ${card('#read-vattulu', 'వత్తులు', 'Conjuncts', 'Letters that stack: క్క, ప్ర, స్త')}
    ${card('#read-words', 'పదాలు', 'Words', 'Family, food, animals, numbers')}
    ${card('#play', 'ఆటలు', 'Games', 'Quizzes and talking games', 'warm')}
    ${card('#speak', 'మాటలు', 'Speak', 'Phrases to say into the mic', 'warm')}
    ${card('#comics', 'బొమ్మల కథలు', 'Comics', 'Little stories that teach', 'warm')}
    ${card('#padyalu', 'పద్యాలు', 'Poetry', 'Vemana, Sumati, Gurajada', 'deep')}
    ${card('#samethalu', 'సామెతలు', 'Proverbs', `${SAMETHALU.length} sayings and their meanings`, 'deep')}
  </section>
  ${sametaOfTheDay()}
  <section class="badges">
    <h2>Your badges</h2>
    <div class="badgeRow">${Object.entries(BADGES).map(([id, [ic, te, en]]) => `<div class="badge ${P.badges.includes(id) ? 'got' : ''}" title="${esc(en)}"><span>${ic}</span><b lang="te">${te}</b><small>${esc(en)}</small></div>`).join('')}</div>
  </section>`;
}

function sametaOfTheDay() {
  const d = Math.floor(Date.now() / 864e5);
  const [te, r, lit, mean] = SAMETHALU[d % SAMETHALU.length];
  return `<section class="sotd"><p class="kicker">Proverb of the day · <span lang="te">నేటి సామెత</span></p><p class="te big2" lang="te">${esc(te)}</p>${rom(r)}<p>${esc(lit)} <i>${esc(mean)}</i></p><div class="row">${speakBtn(te)}${micBtn(te, r, mean)}</div></section>`;
}

function readHub() {
  const t = (href, te, en, sample) => `<a class="tile" href="${href}"><span class="sample" lang="te">${sample}</span><b lang="te">${te}</b><small>${en}</small></a>`;
  return `<h1 class="pageTitle"><span lang="te">చదువు</span> Read</h1>
  <p class="intro">Tap any letter to see it full-screen, hear it and say it back. Start with vowels, then consonants, then how they combine.</p>
  <div class="grid tiles">
    ${t('#read-achulu', 'అచ్చులు', 'Vowels · 16', 'అ ఆ')}
    ${t('#read-hallulu', 'హల్లులు', 'Consonants · 36', 'క ఖ')}
    ${t('#read-guninthalu', 'గుణింతాలు', 'Consonant + vowel sign', 'కా కి')}
    ${t('#read-vattulu', 'వత్తులు', 'Stacked letters', 'క్క ప్ర')}
    ${t('#read-words', 'పదాలు', 'Picture words', 'అమ్మ')}
  </div>`;
}

const letterItem = x => ({ big: x.l, r: x.r, hint: x.say || '', word: x.w, alts: x.w ? [x.w[0], x.r] : [x.r] });
function lettersView(kind) {
  const list = kind === 'achulu' ? ACHULU : HALLULU;
  const title = kind === 'achulu' ? ['అచ్చులు', 'Vowels'] : ['హల్లులు', 'Consonants'];
  const note = kind === 'achulu'
    ? 'Telugu has 16 traditional vowels (అచ్చులు). ౠ is very rare, and అం / అః show the sunna (ం) and visarga (ః) marks.'
    : 'Consonants (హల్లులు) are grouped by where the sound is made: throat, palate, roof, teeth, lips. Letters marked “rare” are mostly seen in older or Sanskrit words.';
  let groups = '';
  if (kind === 'hallulu') {
    const g = [['క వర్గం', 0, 5], ['చ వర్గం', 5, 10], ['ట వర్గం', 10, 15], ['త వర్గం', 15, 20], ['ప వర్గం', 20, 25], ['మిగిలినవి', 25, 36]];
    groups = g.map(([name, a, b]) => `<h3 class="vg" lang="te">${name}</h3><div class="grid letters">${list.slice(a, b).map((x, i) => letterTile(x, a + i)).join('')}</div>`).join('');
  } else groups = `<div class="grid letters">${list.map((x, i) => letterTile(x, i)).join('')}</div>`;
  return `<h1 class="pageTitle"><span lang="te">${title[0]}</span> ${title[1]}</h1>
  <p class="intro">${note}</p>
  <div class="row"><button class="btn" data-slate="${kind}" data-i="0">▶ Go through them full-screen</button><a class="btn" href="#play-letters">Play the letter game</a></div>
  ${groups}`;
}
function letterTile(x, i) {
  return `<button class="ltile ${x.rare ? 'rare' : ''} ${P.known[x.l] ? 'known' : ''}" data-slate="${HALLULU.includes(x) ? 'hallulu' : 'achulu'}" data-i="${i}">
    <span class="L" lang="te">${x.l}</span><span class="r">${x.r}</span>${x.w ? `<span class="w"><span>${x.w[3]}</span> <span lang="te">${x.w[0]}</span></span>` : '<span class="w">—</span>'}${x.rare ? '<em>rare</em>' : ''}</button>`;
}

let gCons = 'క';
const gForms = c => MARKS.map(([m, v, rr, name]) => {
  const h = HALLULU.find(h => h.l === c);
  return { big: c + m, r: h.g + rr, hint: `${c} + ${m ? `◌${m}` : '(none)'} · ${name}`, name, sign: m, alts: [] };
});
function guninthalu() {
  const forms = gForms(gCons);
  const words = GUNINTHAM_WORDS[gCons] || [];
  return `<h1 class="pageTitle"><span lang="te">గుణింతాలు</span> Vowel signs</h1>
  <p class="intro">A consonant on its own carries “a”. Add a vowel sign (a <i>gunintham</i> mark) and the vowel changes: క ka, కా kā, కి ki… Pick a consonant:</p>
  <div class="consPick" role="tablist">${HALLULU.map(h => `<button lang="te" class="${h.l === gCons ? 'on' : ''}" data-gcons="${h.l}" aria-pressed="${h.l === gCons}">${h.l}</button>`).join('')}</div>
  <div class="grid gun">${forms.map((f, i) => `<button class="gtile" data-gslate="${i}"><span class="L" lang="te">${f.big}</span><span class="r">${f.r}</span><small lang="te">${f.name}</small></button>`).join('')}</div>
  <div class="row"><button class="btn" data-gslate="0">▶ Full-screen, one by one</button><a class="btn" href="#play-gunintham">Play the gunintham game</a></div>
  ${words.length ? `<h2>Words with <span lang="te">${gCons}</span></h2><div class="grid words">${words.map(([w, r, e]) => wordCard([w, r, e, ''], true)).join('')}</div>` : ''}
  <details class="marks"><summary>The vowel signs and their names</summary>
  <table><thead><tr><th>Vowel</th><th>Sign</th><th>Name</th><th>On ${gCons}</th></tr></thead><tbody>
  ${MARKS.map(([m, v, rr, name]) => `<tr><td lang="te">${v}</td><td lang="te">${m ? '◌' + m : '—'}</td><td lang="te">${name}</td><td lang="te">${gCons + m}</td></tr>`).join('')}
  </tbody></table></details>`;
}

function vattulu() {
  const core = HALLULU.filter(h => h.l !== 'క్ష' && h.l !== 'ఱ' && !['ఙ', 'ఞ'].includes(h.l));
  return `<h1 class="pageTitle"><span lang="te">వత్తులు</span> Conjuncts</h1>
  <p class="intro">When two consonants meet with no vowel between them, the second one shrinks and tucks under the first as a <i>vattu</i>. క + ్ + క = క్క. A doubled letter is <span lang="te">ద్విత్వాక్షరం</span>; two different letters make a <span lang="te">సంయుక్తాక్షరం</span>.</p>
  <h2>Every consonant's vattu, doubled</h2>
  <div class="grid letters">${core.map((h, i) => `<button class="ltile" data-vslate="${i}"><span class="L" lang="te">${h.l}్${h.l}</span><span class="r">${h.g}${h.g}a</span></button>`).join('')}</div>
  <h2>Vattulu in real words</h2>
  <div class="grid words">${VATTULU.map(([w, r, e, c, note]) => `
    <div class="wcard"><div class="wtop"><span class="conj" lang="te">${c}</span></div><div class="wte" lang="te">${w}</div>${rom(r)}${eng(e)}<small class="note">${esc(note)}</small><div class="row">${speakBtn(w)}${micBtn(w, r, e)}</div></div>`).join('')}</div>`;
}
const vattuItems = () => HALLULU.filter(h => h.l !== 'క్ష' && h.l !== 'ఱ' && !['ఙ', 'ఞ'].includes(h.l)).map(h => ({ big: `${h.l}్${h.l}`, r: `${h.g}${h.g}a`, hint: `${h.l} + ్ + ${h.l}`, alts: [] }));

let wGroup = 'family';
function wordCard([w, r, e, emo], small = false) {
  return `<div class="wcard ${small ? 'sm' : ''}">${emo ? `<div class="emo">${emo}</div>` : ''}<button class="wte linky" lang="te" data-wbig="${esc(w)}" data-r="${esc(r)}" data-en="${esc(e)}">${esc(w)}</button>${rom(r)}${eng(e)}<div class="parts" lang="te">${aksharas(w).map(p => `<span>${esc(p)}</span>`).join('')}</div><div class="row">${speakBtn(w)}${micBtn(w, r, e)}</div></div>`;
}
function wordsView() {
  const g = WORD_GROUPS.find(x => x.id === wGroup) || WORD_GROUPS[0];
  return `<h1 class="pageTitle"><span lang="te">పదాలు</span> Words</h1>
  <p class="intro">Each word is broken into its letter blocks (aksharas) so you can read it piece by piece. Tap 🎤 and say it.</p>
  <div class="tabs">${WORD_GROUPS.map(x => `<button class="${x.id === g.id ? 'on' : ''}" data-wgroup="${x.id}"><span lang="te">${x.te}</span> · ${x.en}</button>`).join('')}</div>
  ${toggles()}
  <div class="grid words">${g.words.map(w => wordCard(w)).join('')}</div>`;
}
function toggles() {
  return `<div class="toggles"><label><input type="checkbox" data-toggle="roman" ${P.roman ? 'checked' : ''}> Show romanization</label><label><input type="checkbox" data-toggle="english" ${P.english ? 'checked' : ''}> Show English</label></div>`;
}

function speakView() {
  return `<h1 class="pageTitle"><span lang="te">మాటలు</span> Speak</h1>
  <p class="intro">Everyday spoken Telugu. Listen, then tap 🎤 and say it. Your browser turns your voice into text and the app checks how close you were. ${canListen ? '' : `<b class="warn">${LISTEN_ERRORS.unsupported}</b>`}</p>
  <div class="row"><a class="btn hot" href="#talk">🎙️ Learn by talking with Seetha</a><a class="btn" href="#play-chat">🦜 Have a conversation with Chilakamma</a><a class="btn" href="#play-speak">🎤 Speaking game</a></div>
  ${toggles()}
  <div class="phrases">${PHRASES.map(([t, r, e]) => `<div class="phrase"><button class="pte linky" lang="te" data-wbig="${esc(t)}" data-r="${esc(r)}" data-en="${esc(e)}">${esc(t)}</button>${rom(r)}${eng(e)}<div class="row">${speakBtn(t)}${micBtn(t, r, e)}</div></div>`).join('')}</div>`;
}

// ---------------- comics ----------------
function comicsView() {
  return `<h1 class="pageTitle"><span lang="te">బొమ్మల కథలు</span> Comics</h1>
  <p class="intro">Short picture stories with Seetha, little Bujji, Chilakamma the parrot and a clever crow. Tap any speech bubble to hear it.</p>
  <div class="grid comicList">${COMICS.map(c => `<a class="comicCard ${P.comics.includes(c.id) ? 'read' : ''}" href="#comics-${c.id}"><div class="thumb"><svg viewBox="0 0 400 300">${c.panels[0].art}</svg></div><b lang="te">${c.te}</b><span>${c.en}</span><small>${c.level}${P.comics.includes(c.id) ? ' · read ✓' : ''}</small></a>`).join('')}</div>`;
}
function comicView(id) {
  const c = COMICS.find(x => x.id === id);
  if (!c) return comicsView();
  if (!P.comics.includes(c.id)) { P.comics.push(c.id); save(); addXP(15); award('comic'); }
  const bubble = b => `<button class="bubble ${b.cap ? 'cap' : ''}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%" data-say="${esc(b.te)}">${b.who ? `<span class="who" lang="te">${b.who}</span>` : ''}<span class="bt" lang="te">${esc(b.te)}</span>${P.roman ? `<span class="br">${esc(b.r)}</span>` : ''}${P.english ? `<span class="be">${esc(b.en)}</span>` : ''}</button>`;
  const lines = c.panels.flatMap(p => p.b);
  const i = COMICS.indexOf(c);
  return `<a class="back" href="#comics">← All comics</a>
  <h1 class="pageTitle comicTitle"><span lang="te">${c.te}</span> ${c.en}</h1>
  ${toggles()}
  <div class="strip">${c.panels.map((p, n) => `<figure class="panel"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.art}</svg>${p.b.map(bubble).join('')}<span class="pn">${n + 1}</span></figure>`).join('')}</div>
  ${c.moral ? `<div class="moral"><span class="kicker">నీతి · Moral</span><p lang="te" class="te big2">${c.moral.te}</p>${rom(c.moral.r)}${eng(c.moral.en)}<div class="row">${speakBtn(c.moral.te)}${micBtn(c.moral.te, c.moral.r, c.moral.en)}</div></div>` : ''}
  <div class="lesson"><b>Learn from this strip:</b> ${c.lesson}</div>
  <h2>Say the lines</h2>
  <div class="phrases">${lines.map(b => `<div class="phrase"><span class="pte" lang="te">${esc(b.te)}</span>${rom(b.r)}${eng(b.en)}<div class="row">${speakBtn(b.te)}${micBtn(b.te, b.r, b.en)}</div></div>`).join('')}</div>
  <div class="row pager">${i > 0 ? `<a class="btn" href="#comics-${COMICS[i - 1].id}">← ${COMICS[i - 1].en}</a>` : ''}${i < COMICS.length - 1 ? `<a class="btn hot" href="#comics-${COMICS[i + 1].id}">Next: ${COMICS[i + 1].en} →</a>` : ''}</div>`;
}

// ---------------- poetry and proverbs ----------------
function padyaluView() {
  return `<h1 class="pageTitle"><span lang="te">పద్యాలు</span> Poetry</h1>
  <p class="intro">Classic Telugu verses that every Telugu child grows up reciting. Vemana's verses all end with the refrain <span lang="te">విశ్వదాభిరామ వినుర వేమ</span>. Listen to a line, then recite it with 🎤.</p>
  ${toggles()}
  <div class="poems">${PADYALU.map((p, i) => `
    <article class="poem">
      <header><span class="poet" lang="te">${p.poet}</span><small>${p.poetEn} · ${esc(p.src)}</small></header>
      <div class="verse">${p.lines.map((l, j) => `<div class="vline"><span class="vt" lang="te">${esc(l)}</span>${P.roman ? `<span class="vr">${esc(p.roman[j])}</span>` : ''}<span class="vbtn">${speakBtn(l, 'Listen to this line')}<button class="ib mic" data-practice="${esc(l)}" data-r="${esc(p.roman[j])}" data-poem="${i}" title="Recite this line" aria-label="Recite this line">🎤</button></span></div>`).join('')}</div>
      ${P.english ? `<p class="meaning">${esc(p.meaning)}</p>` : ''}
      ${p.note ? `<p class="small">${esc(p.note)}</p>` : ''}
      ${canSpeak ? `<button class="btn small" data-say="${esc(p.lines.join('. '))}">🔊 Hear the whole verse</button>` : ''}
    </article>`).join('')}</div>`;
}

function samethaluView() {
  return `<h1 class="pageTitle"><span lang="te">సామెతలు</span> Proverbs</h1>
  <p class="intro">Samethalu are the folk wisdom of Telugu speech: short, rhythmic and often funny. Tap a card to reveal what it means.</p>
  <div class="row"><a class="btn" href="#play-sametha">Play “finish the proverb”</a></div>
  ${toggles()}
  <div class="grid sams">${SAMETHALU.map(([t, r, lit, mean], i) => `
    <div class="sam" data-flip="${i}" tabindex="0">
      <p class="te" lang="te">${esc(t)}</p>${rom(r)}
      <div class="samBack"><p><b>Literally:</b> ${esc(lit)}</p><p><b>Meaning:</b> ${esc(mean)}</p></div>
      <div class="row">${speakBtn(t)}${micBtn(t, r, mean)}<span class="tap">tap for meaning</span></div>
    </div>`).join('')}</div>`;
}

// ---------------- games ----------------
const GAMES = [
  ['letters', 'అక్షర వేట', 'Letter hunt', 'See the sound, find the letter'],
  ['picture', 'బొమ్మ-మాట', 'Picture words', 'Match the picture to the Telugu word'],
  ['gunintham', 'గుణింతం కూర్పు', 'Build the syllable', 'క + ి = ?'],
  ['meaning', 'అర్థం చెప్పు', 'What does it mean?', 'Read the word, pick the meaning'],
  ['sametha', 'సామెత పూర్తి', 'Finish the proverb', 'Fill in the missing word'],
  ['speak', 'పలుకు', 'Say it!', 'Read the word out loud into the mic'],
  ['chat', 'చిలకమ్మతో మాటలు', 'Chat with Chilakamma', 'A spoken conversation with the parrot'],
];
function playHub() {
  return `<h1 class="pageTitle"><span lang="te">ఆటలు</span> Play</h1>
  <p class="intro">Ten questions a round. Right answers earn points, levels and badges. The 🎤 games listen to you speak Telugu.</p>
  <div class="grid games">${GAMES.map(([id, te, en, d]) => `<a class="game ${id === 'speak' || id === 'chat' ? 'voice' : ''}" href="#play-${id}"><span class="te" lang="te">${te}</span><b>${en}</b><small>${d}</small>${id === 'speak' || id === 'chat' ? '<em>🎤 voice</em>' : ''}</a>`).join('')}</div>`;
}

const ALL_WORDS = WORD_GROUPS.flatMap(g => g.words);
const COMMON = HALLULU.filter(h => !h.rare && h.l !== 'క్ష');
function makeQuestions(kind) {
  const Q = [];
  for (let n = 0; n < 10; n++) {
    if (kind === 'letters') {
      const pool = [...ACHULU.filter(a => a.l !== 'ౠ'), ...COMMON];
      const x = pick(pool);
      const opts = shuffle([x, ...shuffle(pool.filter(y => y !== x)).slice(0, 3)]);
      Q.push({ prompt: `<div class="qbig rom">${x.r}</div><p>${x.say ? esc(x.say) : 'Which letter makes this sound?'}</p>${speakBtn(x.l, 'Hear it')}`, opts: opts.map(o => ({ html: `<span lang="te" class="optL">${o.l}</span>`, ok: o === x })), key: x.l, after: `<span lang="te">${x.l}</span> = ${x.r}${x.w ? ` · <span lang="te">${x.w[0]}</span> ${x.w[3]} ${x.w[2]}` : ''}`, achu: ACHULU.includes(x) ? x.l : null });
    } else if (kind === 'picture') {
      const x = pick(ALL_WORDS);
      const opts = shuffle([x, ...shuffle(ALL_WORDS.filter(y => y[0] !== x[0] && y[3] !== x[3])).slice(0, 3)]);
      Q.push({ prompt: `<div class="qemo">${x[3]}</div><p>${esc(x[2])}</p>`, opts: opts.map(o => ({ html: `<span lang="te" class="optW">${o[0]}</span>`, ok: o === x })), after: `<span lang="te">${x[0]}</span> · ${x[1]} · ${esc(x[2])}`, sayAfter: x[0] });
    } else if (kind === 'gunintham') {
      const c = pick(COMMON);
      const marks = MARKS.filter(m => !['ౄ', 'ః'].includes(m[0]));
      const m = pick(marks.slice(1));
      const opts = shuffle([m, ...shuffle(marks.filter(y => y !== m)).slice(0, 3)]);
      Q.push({ prompt: `<div class="qbig"><span lang="te">${c.l}</span> <i>+</i> <span lang="te">◌${m[0]}</span> <i>=</i> ?</div><p>${c.r} + ${m[2]} (<span lang="te">${m[3]}</span>)</p>`, opts: opts.map(o => ({ html: `<span lang="te" class="optL">${c.l + o[0]}</span>`, ok: o === m })), after: `<span lang="te">${c.l + m[0]}</span> = ${c.g}${m[2]}`, sayAfter: c.l + m[0] });
    } else if (kind === 'meaning') {
      const x = pick(ALL_WORDS);
      const opts = shuffle([x, ...shuffle(ALL_WORDS.filter(y => y[2] !== x[2])).slice(0, 3)]);
      Q.push({ prompt: `<div class="qbig" lang="te">${x[0]}</div>${speakBtn(x[0], 'Hear it')}`, opts: opts.map(o => ({ html: `${esc(o[2])}`, ok: o === x })), after: `<span lang="te">${x[0]}</span> · ${x[1]} · ${x[3]}` });
    } else if (kind === 'sametha') {
      const s = pick(SAMETHALU);
      const words = s[0].split(' ');
      const last = words.pop();
      const others = shuffle(SAMETHALU.filter(y => y !== s).map(y => y[0].split(' ').pop())).filter(w => w !== last).slice(0, 3);
      Q.push({ prompt: `<div class="qsam" lang="te">${esc(words.join(' '))} <span class="blank">______</span></div><p>${esc(s[2])}</p>`, opts: shuffle([last, ...others]).map(o => ({ html: `<span lang="te" class="optW">${esc(o)}</span>`, ok: o === last })), after: `<span lang="te">${esc(s[0])}</span> · ${esc(s[3])}`, sayAfter: s[0] });
    }
  }
  return Q;
}

let G = null;
function gameView(kind) {
  const meta = GAMES.find(g => g[0] === kind);
  if (!meta) return playHub();
  if (kind === 'speak') return speakGame();
  if (kind === 'chat') return chatGame();
  G = { kind, Q: makeQuestions(kind), i: 0, score: 0, answered: false, achulu: new Set() };
  return `<a class="back" href="#play">← All games</a><h1 class="pageTitle"><span lang="te">${meta[1]}</span> ${meta[2]}</h1><div id="game" class="gameBox"></div>`;
}
function drawQ() {
  const box = $('#game'); if (!box || !G) return;
  if (G.i >= G.Q.length) return endGame(box);
  const q = G.Q[G.i];
  G.answered = false;
  box.innerHTML = `<div class="gHead"><span>Question ${G.i + 1} of ${G.Q.length}</span><span>Score ${G.score}</span></div>
    <div class="dots">${G.Q.map((_, n) => `<i class="${n < G.i ? (G.Q[n].right ? 'r' : 'w') : n === G.i ? 'c' : ''}"></i>`).join('')}</div>
    <div class="qPrompt">${q.prompt}</div>
    <div class="opts">${q.opts.map((o, n) => `<button class="opt" data-opt="${n}">${o.html}</button>`).join('')}</div>
    <div class="after" aria-live="polite"></div>`;
}
function answer(n) {
  if (!G || G.answered) return;
  G.answered = true;
  const q = G.Q[G.i];
  const ok = q.opts[n].ok;
  q.right = ok;
  document.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (q.opts[k].ok) b.classList.add('right'); else if (k === n) b.classList.add('wrong'); });
  if (ok) {
    G.score++; addXP(10);
    if (q.key) { P.known[q.key] = (P.known[q.key] || 0) + 1; save(); }
    if (q.achu) G.achulu.add(q.achu);
  }
  $('#game .after').innerHTML = `<p class="${ok ? 'good' : 'bad'}"><b lang="te">${ok ? pick(['భలే!', 'శభాష్!', 'సరైనది!', 'బాగుంది!']) : 'అయ్యో!'}</b> ${ok ? '' : 'The answer is '}${q.after}</p><button class="btn hot" id="nextQ">${G.i + 1 < G.Q.length ? 'Next →' : 'See score'}</button>`;
  if (q.sayAfter && ok) say(q.sayAfter);
  $('#nextQ').focus();
  $('#nextQ').onclick = () => { G.i++; drawQ(); };
}
function endGame(box) {
  P.games++; save();
  if (G.score === 10) award('perfect');
  const ach = ACHULU.filter(a => a.l !== 'ౠ').every(a => P.known[a.l]);
  if (ach) award('achulu');
  const msg = G.score >= 9 ? 'అద్భుతం! Outstanding!' : G.score >= 7 ? 'చాలా బాగుంది! Very good!' : G.score >= 4 ? 'బాగుంది! Good going.' : 'పరవాలేదు! Keep practising.';
  box.innerHTML = `<div class="end"><svg viewBox="0 0 100 120" class="endParrot">${parrot({ x: 0, y: 0, s: 1, talk: true })}</svg><div><div class="bigScore">${G.score}<small>/10</small></div><p class="te" lang="te">${msg.split('!')[0]}!</p><p>${msg.split('!').slice(1).join('!')}</p>
  <div class="row"><button class="btn hot" data-again="${G.kind}">Play again</button><a class="btn" href="#play">Other games</a></div></div></div>`;
}

// Speaking game: read the word, say it.
function speakGame() {
  const pool = shuffle([...ALL_WORDS.map(w => [w[0], w[1], w[2], w[3]]), ...PHRASES.slice(0, 10).map(p => [p[0], p[1], p[2], '💬'])]).slice(0, 10);
  G = { kind: 'speak', Q: pool, i: 0, score: 0 };
  setTimeout(drawSpeak);
  return `<a class="back" href="#play">← All games</a><h1 class="pageTitle"><span lang="te">పలుకు</span> Say it!</h1>
  <p class="intro">Read the word out loud. Two stars or more scores a point. ${canListen ? 'Tap 🎤 then speak.' : `<b class="warn">${LISTEN_ERRORS.unsupported}</b>`}</p>
  <div id="game" class="gameBox"></div>`;
}
function drawSpeak() {
  const box = $('#game'); if (!box || G?.kind !== 'speak') return;
  if (G.i >= G.Q.length) return endGame(box);
  const [w, r, e, emo] = G.Q[G.i];
  box.innerHTML = `<div class="gHead"><span>Word ${G.i + 1} of ${G.Q.length}</span><span>Score ${G.score}</span></div>
  <div class="qPrompt"><div class="qemo sm">${emo}</div><div class="qbig" lang="te">${esc(w)}</div><p class="rom">${esc(r)}</p><p>${esc(e)}</p></div>
  <div class="row center">${speakBtn(w, 'Hear it first')}<button class="btn hot bigMic" id="sMic">🎤 Say it</button><button class="btn" id="sSkip">Skip</button></div>
  <div class="heard" id="sHeard" aria-live="polite"></div>`;
  let tries = 0;
  $('#sSkip').onclick = () => { G.i++; drawSpeak(); };
  $('#sMic').onclick = () => practise({ el: $('#sHeard'), btn: $('#sMic'), targets: [w], key: w, xp: 5, onDone: stars => {
    if (stars === null) return;
    tries++;
    if (stars >= 2) { G.score++; setTimeout(() => { G.i++; drawSpeak(); }, 1400); }
    else if (tries >= 3) $('#sHeard').insertAdjacentHTML('beforeend', '<p class="small">Tricky one! Tap Skip to move on, or try once more.</p>');
  } });
}

// Conversation with Chilakamma.
function chatGame() {
  G = { kind: 'chat', i: 0, score: 0 };
  setTimeout(() => { drawChat(); });
  return `<a class="back" href="#play">← All games</a><h1 class="pageTitle"><span lang="te">చిలకమ్మతో మాటలు</span> Chat with Chilakamma</h1>
  <p class="intro">Chilakamma asks, you answer out loud. Not sure what to say? Peek at the hint.</p>
  <div class="chatWrap"><svg class="chatParrot" viewBox="0 0 100 120">${parrot({ talk: true })}</svg><div id="chat" class="chat" aria-live="polite"></div></div>
  <div id="chatCtl" class="row center"></div>`;
}
function drawChat() {
  const box = $('#chat'); if (!box || G?.kind !== 'chat') return;
  const ctl = $('#chatCtl');
  if (G.i >= DIALOGUE.length) {
    award('chat'); addXP(20);
    box.insertAdjacentHTML('beforeend', `<div class="msg them"><span lang="te">భలే! మీరు తెలుగు బాగా మాట్లాడుతున్నారు!</span><small>Wonderful! You speak Telugu well!</small></div>`);
    say('భలే! మీరు తెలుగు బాగా మాట్లాడుతున్నారు!');
    ctl.innerHTML = '<a class="btn hot" href="#play-chat" data-again="chat">Talk again</a><a class="btn" href="#play">Other games</a>';
    return;
  }
  const d = DIALOGUE[G.i];
  box.insertAdjacentHTML('beforeend', `<div class="msg them"><span lang="te">${esc(d.q)}</span>${P.roman ? `<small>${esc(d.qr)}</small>` : ''}<small>${esc(d.qe)}</small></div>`);
  box.scrollTop = box.scrollHeight;
  say(d.q);
  ctl.innerHTML = `${speakBtn(d.q, 'Hear again')}<button class="btn hot bigMic" id="cMic">🎤 Answer</button><button class="btn" id="cHint">Hint</button><button class="btn" id="cSkip">Skip</button><div class="heard" id="cHeard"></div>`;
  $('#cHint').onclick = () => { $('#cHeard').innerHTML = `<p>Try: <b lang="te">${esc(d.a[0] === 'నా పేరు' ? 'నా పేరు …' : d.a[0])}</b> · ${esc(d.ar)} (${esc(d.ae)})</p>`; };
  $('#cSkip').onclick = () => { G.i++; drawChat(); };
  $('#cMic').onclick = async () => {
    if (!canListen) { $('#cHeard').innerHTML = `<p class="warn">${LISTEN_ERRORS.unsupported}</p>`; return; }
    const btn = $('#cMic'); btn.classList.add('listening'); btn.disabled = true;
    $('#cHeard').innerHTML = '<p class="listening-note"><span class="pulse"></span> Listening…</p>';
    const res = await listen();
    btn.classList.remove('listening'); btn.disabled = false;
    if (!res.ok) { $('#cHeard').innerHTML = `<p class="warn">${esc(LISTEN_ERRORS[res.error] || 'Try again.')}</p>`; return; }
    const heard = res.alts[0];
    const hit = res.alts.some(h => d.a.some(a => h.replace(/\s/g, '').includes(a.replace(/\s/g, '')))) || grade(res.alts, d.a).score >= 0.6;
    box.insertAdjacentHTML('beforeend', `<div class="msg me"><span lang="te">${esc(heard)}</span></div>`);
    box.scrollTop = box.scrollHeight;
    if (hit) {
      addXP(10); markSpoken(d.q);
      const reply = pick(['భలే!', 'బాగుంది!', 'శభాష్!']);
      $('#cHeard').innerHTML = `<p class="good"><b lang="te">${reply}</b></p>`;
      await say(reply);
      G.i++; setTimeout(drawChat, 600);
    } else {
      $('#cHeard').innerHTML = `<p class="bad">Hmm, Chilakamma didn't catch that. Try: <b lang="te">${esc(d.a[0] === 'నా పేరు' ? 'నా పేరు …' : d.a[0])}</b> (${esc(d.ar)})</p>`;
    }
  };
}

// ---------------- router ----------------
function route() {
  stopListening();
  stopSpeaking(); stopTalk(); stopWrite();
  // Hashes look like #read-achulu (older #read-achulu links still work).
  const h = (location.hash || '').replace(/^#\/?/, '').replace(/^home$/, '');
  const [a = '', b = ''] = h.split(/[\/-]/);
  let html;
  if (!a) html = home();
  else if (a === 'read' && !b) html = readHub();
  else if (a === 'read' && (b === 'achulu' || b === 'hallulu')) html = lettersView(b);
  else if (a === 'read' && b === 'guninthalu') html = guninthalu();
  else if (a === 'read' && b === 'vattulu') html = vattulu();
  else if (a === 'read' && b === 'words') html = wordsView();
  else if (a === 'speak') html = speakView();
  else if (a === 'talk') html = talkView();
  else if (a === 'write') html = writeView();
  else if (a === 'play' && !b) html = playHub();
  else if (a === 'play') html = gameView(b);
  else if (a === 'comics' && b) html = comicView(b);
  else if (a === 'comics') html = comicsView();
  else if (a === 'padyalu') html = padyaluView();
  else if (a === 'samethalu') html = samethaluView();
  else html = home();
  app.innerHTML = html;
  document.querySelectorAll('nav.main a').forEach(x => x.classList.toggle('on', x.getAttribute('href') === '#' + (a || 'home')));
  if (G && a === 'play' && b && b !== 'speak' && b !== 'chat') drawQ();
  if (a === 'talk') bindTalk();
  if (a === 'write') bindWrite();
  document.querySelector('nav.main a.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  window.scrollTo(0, 0);
}

// ---------------- events ----------------
document.addEventListener('click', e => {
  const t = e.target.closest('button, a, [data-flip]');
  if (!t) return;
  const d = t.dataset;
  if (d.say !== undefined) { e.preventDefault(); e.stopPropagation(); sayAndWarn(d.say); return; }
  if (d.practice !== undefined) {
    e.stopPropagation();
    const item = { big: d.practice, r: d.r, en: d.en, parts: true, alts: d.alts ? d.alts.split('|') : [] };
    openSlate([item], 0);
    if (d.poem !== undefined) setTimeout(() => { if (!P.poems.includes(d.practice)) { P.poems.push(d.practice); save(); } award('poem'); }, 0);
    return;
  }
  if (d.slate) { const list = d.slate === 'achulu' ? ACHULU : HALLULU; openSlate(list.map(letterItem), +d.i); return; }
  if (d.gslate !== undefined) { openSlate(gForms(gCons), +d.gslate); return; }
  if (d.vslate !== undefined) { openSlate(vattuItems(), +d.vslate); return; }
  if (d.wbig) { openSlate([{ big: d.wbig, r: d.r, en: d.en, parts: true }], 0); return; }
  if (d.gcons) { gCons = d.gcons; app.innerHTML = guninthalu(); return; }
  if (d.wgroup) { wGroup = d.wgroup; app.innerHTML = wordsView(); return; }
  if (d.opt !== undefined) { answer(+d.opt); return; }
  if (d.again) { e.preventDefault(); if (location.hash === '#play-' + d.again) route(); else location.hash = '#play-' + d.again; return; }
  if (d.flip !== undefined) { t.classList.toggle('flipped'); return; }
});
document.addEventListener('change', e => {
  const k = e.target.dataset.toggle;
  if (!k) return;
  P[k] = e.target.checked; save();
  const y = scrollY; route(); scrollTo(0, y);
});
document.addEventListener('keydown', e => {
  if (slate) {
    if (e.key === 'Escape') closeSlate();
    else if (e.key === 'ArrowRight') stepSlate(1);
    else if (e.key === 'ArrowLeft') stepSlate(-1);
    else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); $('#slateMic')?.click(); }
  } else if (e.key === 'Enter' && e.target.dataset?.flip !== undefined) e.target.classList.toggle('flipped');
});
$('#slate .close').onclick = closeSlate;
$('#slate .prev').onclick = () => stepSlate(-1);
$('#slate .next').onclick = () => stepSlate(1);
$('#slate').addEventListener('click', e => { if (e.target.id === 'slate') closeSlate(); });
// swipe on the slate
let tx = null;
$('#slate').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
$('#slate').addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 60) stepSlate(dx < 0 ? 1 : -1); tx = null; });

$('nav.main').innerHTML = NAV.map(([h, te, en]) => `<a href="${h}"><span lang="te">${te}</span><small>${en}</small></a>`).join('');
window.addEventListener('hashchange', route);
document.body.insertAdjacentHTML('beforeend', voiceButton());
initVoice({ P, save, addXP, markSpoken, toast, openSlate, letterItem });
initWrite({ P, save, addXP, toast, award });
bindVoiceButton();
renderStats();
route();
