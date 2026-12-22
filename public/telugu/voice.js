// Voice-first learning for Aksharam: a talking tutor (Seetha) that speaks, listens and
// answers through whole lessons, voice commands, and a global "say where to go" mic.
import { ACHULU, HALLULU, MARKS, WORD_GROUPS, PHRASES, SAMETHALU } from './data.js';
import { seetha } from './art.js';
import { say, listen, stopListening, stopSpeaking, grade, similarity, norm, canListen, voiceSource, LISTEN_ERRORS } from './speech.js';

const vEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vShuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vPick = a => a[Math.floor(Math.random() * a.length)];
const vq = s => document.querySelector(s);

let X = null; // helpers from app.js: { P, save, addXP, markSpoken, toast, openSlate, letterItem }
export function initVoice(ctx) { X = ctx; }

// ---------- what the device can do ----------
export function deviceInfo() {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const otherIOSBrowser = iOS && /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  const firefox = /Firefox/.test(ua) && !iOS;
  let listenTip = '';
  if (!canListen) {
    listenTip = otherIOSBrowser ? 'On iPad and iPhone the microphone only works in Safari. Open this page in Safari.'
      : firefox ? 'Firefox cannot listen yet. Open this page in Chrome, Edge or Safari.'
      : LISTEN_ERRORS.unsupported;
  } else if (iOS) listenTip = 'On iPad and iPhone, Safari listens using Siri. If the mic does nothing, turn on Settings › Siri, and Settings › General › Keyboard › Enable Dictation.';
  const src = voiceSource();
  const speakTip = src === 'device' ? 'Speaking with this device\u2019s Telugu voice.'
    : src === 'server' ? 'This device has no Telugu voice, so Aksharam streams its own Telugu speech.'
    : src === 'claude' ? 'Speaking with Claude\u2019s voice.'
    : 'No Telugu voice here; follow the romanization.';
  return { iOS, otherIOSBrowser, listenTip, speakTip, src };
}

// ---------- voice commands ----------
const CMDS = {
  next: ['తరువాత', 'తర్వాత', 'ముందుకు', 'నెక్స్ట్', 'next', 'skip', 'స్కిప్', 'వదిలేయ్'],
  again: ['మళ్ళీ', 'మళ్లీ', 'మల్లీ', 'repeat', 'రిపీట్', 'again', 'అగైన్', 'ఇంకోసారి', 'ఇంకొకసారి'],
  stop: ['ఆపు', 'ఆపండి', 'stop', 'స్టాప్', 'చాలు'],
  back: ['వెనక్కి', 'back', 'బ్యాక్', 'ముందుది'],
  hint: ['తెలియదు', 'తెలీదు', 'సహాయం', 'హెల్ప్', 'help', 'hint', 'హింట్'],
};
function command(alts) {
  for (const a of alts) {
    const n = norm(a);
    if (!n || [...n].length > 14) continue;
    for (const [k, words] of Object.entries(CMDS)) if (words.some(w => n.includes(norm(w)))) return k;
  }
  return null;
}

// ---------- lesson tracks ----------
const V_WORDS = WORD_GROUPS.flatMap(g => g.words);
const V_COMMON = HALLULU.filter(h => !h.rare && h.l !== 'క్ష');
const TRACKS = [
  { id: 'achulu', te: 'అచ్చులు', en: 'Vowels', mode: 'repeat', make: () => ACHULU.filter(a => a.w).map(a => letterTurn(a)) },
  { id: 'hallulu', te: 'హల్లులు', en: 'Consonants', mode: 'repeat', make: () => HALLULU.filter(h => !h.rare).map(h => letterTurn(h)) },
  { id: 'gunintham', te: 'గుణింతాలు', en: 'Vowel signs', mode: 'repeat', make: () => {
    const c = vPick(V_COMMON);
    return MARKS.filter(m => !['ౄ', 'ః'].includes(m[0])).map(m => ({ show: c.l + m[0], r: c.g + m[2], en: `${c.l} + ${m[1]} (${m[3]})`,
      line: `${c.l + m[0]}. ఇప్పుడు మీరు చెప్పండి.`, bubble: `ఇది “${c.l + m[0]}”. ఇప్పుడు మీరు చెప్పండి!`, bubbleR: `idi “${c.g + m[2]}”. ippuḍu mīru ceppaṇḍi!`,
      sayIt: c.l + m[0], targets: [c.l + m[0]], loose: true }));
  } },
  { id: 'words', te: 'పదాలు', en: 'Words', mode: 'repeat', make: () => vShuffle(V_WORDS).slice(0, 12).map(w => ({ show: w[0], r: w[1], en: w[2], emo: w[3],
      line: `${w[0]}. చెప్పండి.`, bubble: `${w[0]} అంటే “${w[2]}”. చెప్పండి!`, bubbleR: `${w[1]} means “${w[2]}”. Say it!`, sayIt: w[0], targets: [w[0]] })) },
  { id: 'phrases', te: 'మాటలు', en: 'Everyday phrases', mode: 'repeat', make: () => PHRASES.map(p => ({ show: p[0], r: p[1], en: p[2],
      line: `${p[0]}. ఇప్పుడు మీరు.`, bubble: `“${p[2]}” అని చెప్పాలంటే: ${p[0]}`, bubbleR: `To say “${p[2]}”: ${p[1]}`, sayIt: p[0], targets: [p[0]] })) },
  { id: 'samethalu', te: 'సామెతలు', en: 'Proverbs', mode: 'repeat', make: () => vShuffle(SAMETHALU).slice(0, 8).map(s => ({ show: s[0], r: s[1], en: s[3],
      line: `${s[0]}. నాతో పాటు చెప్పండి.`, bubble: `ఈ సామెత నాతో పాటు చెప్పండి.`, bubbleR: 'Say this proverb with me.', sayIt: s[0], targets: [s[0]] })) },
  { id: 'picture', te: 'ఇది ఏమిటి?', en: 'What is this? (picture quiz)', mode: 'answer', make: () => vShuffle(V_WORDS.filter(w => !/[0-9]/.test(w[2]))).slice(0, 10).map(w => ({ show: '', emo: w[3], en: w[2], r: '',
      line: 'ఇది ఏమిటి?', bubble: 'ఇది ఏమిటి? తెలుగులో చెప్పండి!', bubbleR: 'What is this? Say it in Telugu!', reveal: w[0], revealR: w[1], sayIt: w[0], targets: [w[0]] })) },
  { id: 'letterquiz', te: 'ఈ అక్షరం ఏమిటి?', en: 'Name the letter', mode: 'answer', make: () => vShuffle([...ACHULU.filter(a => a.w && a.l.length === 1), ...V_COMMON]).slice(0, 10).map(x => ({ show: x.l, en: '', r: '',
      line: 'ఈ అక్షరం ఏమిటి?', bubble: 'ఈ అక్షరం ఏమిటి? దాని పేరు, లేదా దానితో మొదలయ్యే ఒక పదం చెప్పండి.', bubbleR: 'Which letter is this? Say it, or a word that starts with it.',
      reveal: `${x.l} · ${x.w[0]}`, revealR: `${x.r} · ${x.w[1]}`, sayIt: `${x.l}. ${x.w[0]}`, targets: [x.l, x.w[0]], letter: x.l, loose: true })) },
];
function letterTurn(x) {
  return { show: x.l, r: x.r, en: x.w ? `${x.w[0]} · ${x.w[1]} · ${x.w[2]}` : '', emo: x.w?.[3],
    line: `${x.l}. ${x.l} అంటే ${x.w[0]}. ఇప్పుడు మీరు చెప్పండి.`,
    bubble: `ఇది “${x.l}”. ${x.l} అంటే ${x.w[0]}. ఇప్పుడు మీరు చెప్పండి!`, bubbleR: `This is “${x.r}”. ${x.r} as in ${x.w[1]} (${x.w[2]}). Now you say it!`,
    sayIt: `${x.l}. ${x.w[0]}`, targets: [x.l, x.w[0], `${x.l} ${x.w[0]}`], letter: x.l, loose: true };
}

// Letters are hard for speech recognition on their own, so for letter turns also accept a
// transcript that begins with the letter's sound or contains its example word.
function judge(alts, turn) {
  const g = grade(alts, turn.targets);
  if (turn.loose && g.stars < 2) {
    const base = turn.letter ? [...turn.letter][0] : '';
    const hit = alts.find(a => { const n = norm(a); return (base && n.startsWith(base)) || turn.targets.some(t => [...norm(t)].length > 1 && n.includes(norm(t))); });
    if (hit) return { ...g, stars: 2, score: Math.max(g.score, 0.7), heard: hit };
  }
  return g;
}

// ---------- the talk page ----------
let T = null;
export function talkView() {
  stopTalk();
  const d = deviceInfo();
  const hands = X.P.hands !== false;
  return `<h1 class="pageTitle"><span lang="te">మాట్లాడి నేర్చుకో</span> Learn by talking</h1>
  <p class="intro">Seetha speaks, you answer out loud, and she tells you how you did. With hands-free on she listens on her own after every line, so you can learn without touching the screen. Say <b lang="te">మళ్ళీ</b> (again), <b lang="te">తరువాత</b> (next) or <b lang="te">ఆపు</b> (stop) at any time.</p>
  <div class="devcheck">
    <p><b>${canListen ? '🎤 Listening works here.' : '🎤 Listening is not available here.'}</b> ${vEsc(d.listenTip)}</p>
    <p><b>🔊</b> ${vEsc(d.speakTip)}</p>
    <div class="row"><button class="btn small" id="micTest">Test the mic</button><label class="hands"><input type="checkbox" id="handsT" ${hands ? 'checked' : ''}> Hands-free (listen automatically)</label></div>
    <div class="heard" id="micTestOut" aria-live="polite"></div>
  </div>
  <h2>Repeat after Seetha</h2>
  <div class="grid tracks">${TRACKS.filter(t => t.mode === 'repeat').map(trackBtn).join('')}</div>
  <h2>Answer Seetha</h2>
  <div class="grid tracks">${TRACKS.filter(t => t.mode === 'answer').map(trackBtn).join('')}<a class="track" href="#play-chat"><span lang="te">చిలకమ్మతో మాటలు</span><small>Chat with Chilakamma the parrot</small></a></div>
  <div id="talkStage" class="talkStage" hidden></div>`;
}
const trackBtn = t => `<button class="track" data-track="${t.id}"><span lang="te">${t.te}</span><small>${vEsc(t.en)}</small></button>`;

export function bindTalk() {
  const test = vq('#micTest');
  if (test) test.onclick = async () => {
    const out = vq('#micTestOut');
    if (!canListen) { out.innerHTML = `<p class="warn">${vEsc(deviceInfo().listenTip)}</p>`; return; }
    test.classList.add('listening');
    out.innerHTML = '<p class="listening-note"><span class="pulse"></span> Say నమస్కారం…</p>';
    const res = await listen();
    test.classList.remove('listening');
    out.innerHTML = res.ok ? `<p class="good">Heard: <b lang="te">${vEsc(res.alts[0])}</b>. The mic works!</p>` : `<p class="warn">${vEsc(LISTEN_ERRORS[res.error] || 'Something went wrong.')}</p>`;
  };
  const h = vq('#handsT');
  if (h) h.onchange = () => { X.P.hands = h.checked; X.save(); if (T) T.hands = h.checked; };
  document.querySelectorAll('[data-track]').forEach(b => b.onclick = () => startTalk(b.dataset.track));
}

function startTalk(id) {
  const tr = TRACKS.find(t => t.id === id);
  T = { tr, items: tr.make(), i: 0, tries: 0, score: 0, hands: X.P.hands !== false, run: Symbol(), busy: false };
  const st = vq('#talkStage');
  st.hidden = false;
  st.innerHTML = `<div class="tHead"><b lang="te">${tr.te}</b> <span>${vEsc(tr.en)}</span><button class="btn small" id="tStop">✕ Stop</button></div>
    <div class="dots" id="tDots"></div>
    <div class="tBody"><svg class="tSeetha" viewBox="0 0 200 420" aria-hidden="true">${seetha({ arm: 'point', mouth: 'open' })}</svg>
      <div class="tMain"><div class="tBubble" id="tBubble"></div><div class="tTarget" id="tTarget"></div>
      <div class="row center" id="tCtl"><button class="ib" id="tAgain" title="Hear again" aria-label="Hear again">🔊</button><button class="btn hot bigMic" id="tMic">🎤 Speak</button><button class="btn" id="tHint">Hint</button><button class="btn" id="tNext">Next →</button></div>
      <div class="heard" id="tHeard" aria-live="polite"></div></div></div>`;
  vq('#tStop').onclick = () => { stopTalk(); st.hidden = true; };
  vq('#tAgain').onclick = () => { fresh(); playTurn(true); };
  vq('#tNext').onclick = () => { fresh(); nextTurn(); };
  vq('#tHint').onclick = () => { fresh(); hint(); };
  vq('#tMic').onclick = () => { fresh(); listenTurn(); };
  st.scrollIntoView({ behavior: 'smooth', block: 'start' });
  playTurn();
}
// Cancel whatever is speaking or listening so a button press starts clean.
function fresh() {
  if (!T) return;
  T.run = Symbol(); T.busy = false;
  stopListening(); stopSpeaking();
}
export function stopTalk() {
  if (T) T.run = Symbol();
  T = null; stopListening(); stopSpeaking();
}

function drawTurn() {
  const it = T.items[T.i];
  vq('#tDots').innerHTML = T.items.map((_, n) => `<i class="${n < T.i ? (T.items[n].ok ? 'r' : 'w') : n === T.i ? 'c' : ''}"></i>`).join('');
  vq('#tBubble').innerHTML = `<span lang="te">${vEsc(it.bubble)}</span>${X.P.roman !== false ? `<small>${vEsc(it.bubbleR)}</small>` : ''}`;
  vq('#tTarget').innerHTML = `${it.emo ? `<div class="tEmo">${it.emo}</div>` : ''}${it.show ? `<div class="tBig" lang="te">${vEsc(it.show)}</div>` : ''}${it.r ? `<div class="rom">${vEsc(it.r)}</div>` : ''}${it.en ? `<div class="eng">${vEsc(it.en)}</div>` : ''}<div class="tReveal" id="tReveal"></div>`;
  vq('#tHeard').innerHTML = '';
  vq('#tCtl').hidden = false;
}

async function playTurn(again = false) {
  if (!T) return;
  const run = T.run;
  if (!again) { T.tries = 0; drawTurn(); }
  const it = T.items[T.i];
  setMic('speaking');
  await say(again && it.sayIt ? it.sayIt : it.line, { rate: again ? 0.7 : 0.85 });
  if (!T || T.run !== run) return;
  setMic('idle');
  if (T.hands && canListen) listenTurn();
}

function setMic(state) {
  const b = vq('#tMic'); if (!b) return;
  b.classList.toggle('listening', state === 'listening');
  b.disabled = state === 'listening';
  b.textContent = state === 'listening' ? '🎤 Listening…' : state === 'speaking' ? '🔊 Seetha is speaking…' : '🎤 Speak';
}

async function listenTurn() {
  if (!T || T.busy) return;
  const out = vq('#tHeard');
  if (!canListen) { out.innerHTML = `<p class="warn">${vEsc(deviceInfo().listenTip)}</p><button class="btn small" id="tSelf">I said it ✓</button>`; vq('#tSelf').onclick = () => passTurn({ stars: 2, heard: '' }); return; }
  const run = T.run; T.busy = true;
  setMic('listening');
  out.innerHTML = '<p class="listening-note"><span class="pulse"></span> Listening… speak now</p>';
  const res = await listen();
  if (!T || T.run !== run) return;
  T.busy = false; setMic('idle');
  if (!res.ok) {
    if (res.error === 'no-speech' && T.hands && T.tries < 1) {
      T.tries++;
      out.innerHTML = '<p>I didn\u2019t hear you. Let\u2019s try again.</p>';
      await say('వినిపించలేదు. మళ్ళీ చెప్పండి.');
      if (T && T.run === run) listenTurn();
      return;
    }
    out.innerHTML = `<p class="warn">${vEsc(LISTEN_ERRORS[res.error] || 'Something went wrong. Tap Speak to try again.')}</p>`;
    return;
  }
  const it = T.items[T.i];
  const g = judge(res.alts, it);
  if (g.stars < 2) {
    const cmd = command(res.alts);
    if (cmd === 'next') return nextTurn();
    if (cmd === 'again') return playTurn(true);
    if (cmd === 'back') { T.i = Math.max(0, T.i - 1); return playTurn(); }
    if (cmd === 'hint') return hint();
    if (cmd === 'stop') { stopTalk(); vq('#talkStage').hidden = true; X.toast('Stopped. Come back any time!'); return; }
  }
  if (g.stars >= 2) return passTurn(g);
  T.tries++;
  const stars = '★'.repeat(g.stars) + '☆'.repeat(3 - g.stars);
  out.innerHTML = `<div class="stars s${g.stars}">${stars}</div><p class="small">I heard: <span lang="te">“${vEsc(g.heard)}”</span></p>`;
  if (T.tries >= 3) {
    revealAnswer();
    out.insertAdjacentHTML('beforeend', '<p>Good effort! Let\u2019s move on.</p>');
    await say('పరవాలేదు. తరువాతది చూద్దాం.');
    if (T && T.run === run) setTimeout(() => T && T.run === run && nextTurn(), 600);
    return;
  }
  out.insertAdjacentHTML('beforeend', '<p><b lang="te">మళ్ళీ వినండి.</b> Listen once more, then try again.</p>');
  if (it.reveal && T.tries >= 1) revealAnswer();
  await say('మళ్ళీ వినండి.');
  if (!T || T.run !== run) return;
  await say(it.sayIt, { rate: 0.7 });
  if (T && T.run === run && T.hands) listenTurn();
}

function revealAnswer() {
  const it = T.items[T.i];
  if (it.reveal) vq('#tReveal').innerHTML = `<div class="tBig sm" lang="te">${vEsc(it.reveal)}</div><div class="rom">${vEsc(it.revealR)}</div>`;
}
async function hint() {
  if (!T) return;
  const it = T.items[T.i]; const run = T.run;
  stopListening();
  revealAnswer();
  await say(it.sayIt, { rate: 0.7 });
  if (T && T.run === run && T.hands) listenTurn();
}

async function passTurn(g) {
  const it = T.items[T.i]; const run = T.run;
  it.ok = true; T.score++;
  X.addXP(g.stars === 3 ? 10 : 6); X.markSpoken(it.sayIt || it.show);
  const praise = vPick(['చాలా బాగుంది!', 'భలే!', 'శభాష్!', 'అద్భుతం!', 'బాగా చెప్పారు!']);
  vq('#tHeard').innerHTML = `<div class="stars s${g.stars}">${'★'.repeat(g.stars)}${'☆'.repeat(3 - g.stars)}</div><p><b lang="te">${praise}</b>${g.heard ? ` <span class="small">I heard: <span lang="te">“${vEsc(g.heard)}”</span></span>` : ''}</p>`;
  revealAnswer();
  await say(praise);
  if (T && T.run === run) setTimeout(() => T && T.run === run && nextTurn(), 500);
}

async function nextTurn() {
  if (!T) return;
  T.i++;
  if (T.i >= T.items.length) {
    const run = T.run;
    const n = T.items.length, s = T.score;
    vq('#tDots').innerHTML = T.items.map(x => `<i class="${x.ok ? 'r' : 'w'}"></i>`).join('');
    vq('#tBubble').innerHTML = `<span lang="te">భలే! మీరు ${s} / ${n} చెప్పారు.</span><small>Well done! You said ${s} of ${n}.</small>`;
    vq('#tTarget').innerHTML = `<div class="row center"><button class="btn hot" id="tAgainAll">Go again</button></div>`;
    vq('#tHeard').innerHTML = '';
    vq('#tCtl').hidden = true;
    setMic('idle');
    X.addXP(15);
    vq('#tAgainAll').onclick = () => startTalk(T.tr.id);
    await say(`భలే! మీరు ${n} లో ${s} చెప్పారు.`);
    return;
  }
  playTurn();
}

// ---------- the floating "say anything" mic ----------
const PLACES = [
  [['అచ్చులు', 'అచ్చు', 'vowels', 'వవల్స్'], 'read-achulu'], [['హల్లులు', 'హల్లు', 'consonants'], 'read-hallulu'],
  [['గుణింతాలు', 'గుణింతం', 'గుణింతము'], 'read-guninthalu'], [['వత్తులు', 'వత్తు'], 'read-vattulu'], [['పదాలు', 'పదం', 'words', 'వర్డ్స్'], 'read-words'],
  [['చదువు', 'చదవడం', 'reading'], 'read'], [['ఆటలు', 'ఆట', 'games', 'గేమ్స్', 'గేమ్'], 'play'], [['చిలకమ్మ', 'చిలక', 'చిలుక'], 'play-chat'],
  [['కథలు', 'కథ', 'బొమ్మల కథలు', 'కామిక్స్', 'comics'], 'comics'], [['కాకి కథ', 'దాహం వేసిన కాకి'], 'comics-kaaki'],
  [['పద్యాలు', 'పద్యం', 'వేమన', 'poems', 'poetry'], 'padyalu'], [['సామెతలు', 'సామెత', 'proverbs'], 'samethalu'],
  [['మాట్లాడు', 'మాట్లాడదాం', 'నేర్చుకుందాం', 'talk', 'టాక్'], 'talk'], [['మాటలు', 'phrases', 'speak'], 'speak'], [['ముంగిలి', 'హోమ్', 'home', 'ఇల్లు'], 'home'],
];
function findPlace(alts) {
  for (const a of alts) {
    const n = norm(a);
    for (const [words, h] of PLACES) if (words.some(w => n === norm(w) || (n.length <= 18 && n.includes(norm(w)) && [...norm(w)].length >= 3))) return h;
  }
  return null;
}
function findThing(alts) {
  let best = null;
  const pool = [
    ...ACHULU.map(x => ({ t: x.w ? x.w[0] : x.l, item: X.letterItem(x) })),
    ...HALLULU.map(x => ({ t: x.w[0], item: X.letterItem(x) })),
    ...V_WORDS.map(w => ({ t: w[0], item: { big: w[0], r: w[1], en: w[2], parts: true } })),
    ...PHRASES.map(p => ({ t: p[0], item: { big: p[0], r: p[1], en: p[2], parts: true } })),
  ];
  for (const a of alts) for (const p of pool) {
    const s = similarity(a, p.t);
    if (s >= 0.75 && (!best || s > best.s)) best = { s, ...p, heard: a };
  }
  return best;
}
export function voiceButton() {
  return `<button class="vfab" id="vfab" aria-label="Talk to Aksharam: say a section or a word" title="Say a section or a Telugu word">🎙️</button><div class="vpop" id="vpop" hidden aria-live="polite"></div>`;
}
export function bindVoiceButton() {
  const b = vq('#vfab'), pop = vq('#vpop');
  if (!b) return;
  b.onclick = async () => {
    if (b.classList.contains('listening')) { stopListening(); return; }
    stopSpeaking();
    pop.hidden = false;
    if (!canListen) { pop.innerHTML = `<p>${vEsc(deviceInfo().listenTip)}</p>`; setTimeout(() => pop.hidden = true, 6000); return; }
    b.classList.add('listening');
    pop.innerHTML = '<p class="listening-note"><span class="pulse"></span> Say a section (<span lang="te">అచ్చులు, ఆటలు, కథలు, పద్యాలు…</span>) or any Telugu word</p>';
    const res = await listen();
    b.classList.remove('listening');
    if (!res.ok) { pop.innerHTML = `<p>${vEsc(LISTEN_ERRORS[res.error] || 'Try again.')}</p>`; setTimeout(() => pop.hidden = true, 4000); return; }
    const heard = res.alts[0];
    const place = findPlace(res.alts);
    if (place) {
      pop.innerHTML = `<p>Heard <b lang="te">“${vEsc(heard)}”</b>. Going there…</p>`;
      location.hash = '#' + place;
      say('సరే!');
      setTimeout(() => pop.hidden = true, 1800);
      return;
    }
    const thing = findThing(res.alts);
    if (thing) {
      pop.hidden = true;
      X.markSpoken(thing.t); X.addXP(5);
      X.openSlate([thing.item], 0);
      say(`భలే! ${thing.t}`);
      return;
    }
    pop.innerHTML = `<p>Heard <b lang="te">“${vEsc(heard)}”</b>. Try a section like <span lang="te">అచ్చులు, ఆటలు, కథలు, సామెతలు</span>, say <span lang="te">మాట్లాడదాం</span> to start a spoken lesson, or say a word like <span lang="te">అమ్మ</span>.</p>`;
    setTimeout(() => pop.hidden = true, 7000);
  };
}
