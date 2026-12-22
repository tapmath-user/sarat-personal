// Speaking and listening in Telugu with the browser's Web Speech API.
// Listening (speech recognition) works in Chrome, Edge and Safari; it sends audio to the
// browser maker's speech service. Speaking (synthesis) needs a Telugu voice on the device.

const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
export let canListen = !!Rec;
export let canSpeak = 'speechSynthesis' in window;

// Inside a Claude artifact the browser's mic and voices are sandboxed; use Claude's
// dictation and voice capabilities there when they are offered.
let dict = null, tts = null;
if (window.claude && typeof window.claude.use === 'function') {
  window.claude.use('dictation').then(d => { if (d) { dict = d; canListen = true; } }).catch(() => {});
  window.claude.use('tts').then(t => { if (t) { tts = t; canSpeak = true; } }).catch(() => {});
}

let voices = [];
function loadVoices() {
  if (!canSpeak) return;
  voices = speechSynthesis.getVoices();
}
if (canSpeak) {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function teluguVoice() {
  return voices.find(v => /^te(-|_|$)/i.test(v.lang)) || null;
}

// On the website, devices without a Telugu voice get speech from /api/telugu/tts instead.
const serverVoice = !window.claude && /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) || /[?&]servervoice/.test(location.search);
if (serverVoice) canSpeak = true;
const player = typeof Audio !== 'undefined' ? new Audio() : null;
// iPad and iPhone only let a page play sound after a tap: play a silent clip on the first one.
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let unlocked = false;
export function unlockAudio() {
  if (unlocked || !player) return;
  unlocked = true;
  try { player.src = SILENT; const p = player.play(); p && p.catch(() => {}); } catch {}
  try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch {}
}
if (typeof document !== 'undefined') document.addEventListener('pointerdown', unlockAudio, { once: true, capture: true });

export function hasTeluguVoice() {
  if (tts || serverVoice) return true;
  loadVoices();
  return !!teluguVoice();
}
export function voiceSource() {
  if (tts) return 'claude';
  loadVoices();
  if (teluguVoice()) return 'device';
  if (serverVoice) return 'server';
  return 'none';
}

function chunks(text) {
  const out = [];
  for (const part of text.split(/(?<=[.!?।\n])\s+/)) {
    let p = part.trim();
    while (p.length > 170) { const cut = p.lastIndexOf(' ', 170) > 40 ? p.lastIndexOf(' ', 170) : 170; out.push(p.slice(0, cut)); p = p.slice(cut).trim(); }
    if (p) out.push(p);
  }
  return out;
}
function playClip(text, rate) {
  return new Promise(resolve => {
    if (!player) return resolve(false);
    const done = ok => { player.onended = player.onerror = null; clearTimeout(t); resolve(ok); };
    player.onended = () => done(true);
    player.onerror = () => done(false);
    player.src = '/api/telugu/tts?q=' + encodeURIComponent(text);
    player.playbackRate = Math.max(0.6, Math.min(1.2, rate / 0.85));
    const t = setTimeout(() => done(true), 20000);
    const p = player.play();
    if (p) p.catch(() => done(false));
  });
}
let sayToken = 0;
export function stopSpeaking() {
  sayToken++;
  try { player && player.pause(); } catch {}
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch {}
  try { tts && tts.stop(); } catch {}
}

// Speak Telugu text. Resolves (true if it was spoken) when done.
export async function say(text, { rate = 0.85 } = {}) {
  if (tts) return tts.speak(text, { language: 'te', rate: Math.max(0.7, rate) }).then(() => true, () => false);
  loadVoices();
  if (!teluguVoice() && serverVoice) {
    const my = ++sayToken;
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch {}
    let ok = true;
    for (const c of chunks(text)) {
      if (my !== sayToken) return false;
      ok = await playClip(c, rate) && ok;
      if (!ok) break;
    }
    if (ok) return true;
  }
  return synth(text, rate);
}
function synth(text, rate) {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window)) return resolve(false);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'te-IN';
    const v = teluguVoice();
    if (v) u.voice = v;
    u.rate = rate;
    u.onend = () => resolve(true);
    u.onerror = () => resolve(false);
    speechSynthesis.speak(u);
    // Safety net: some browsers never fire onend for unknown languages.
    setTimeout(() => resolve(!!v), Math.max(2500, text.length * 180));
  });
}

let active = null;
// Listen once. Resolves with { ok, alts: [transcripts], error }.
let dictWire = null;
function listenDictation() {
  return new Promise(resolve => {
    let text = '', partial = '', done = false, quiet;
    const finish = res => { if (done) return; done = true; clearTimeout(quiet); clearTimeout(cap); dictWire = null; resolve(res); };
    const settle = () => { clearTimeout(quiet); quiet = setTimeout(() => { dict.stop().catch(() => {}); finish(text || partial ? { ok: true, alts: [(text || partial).trim()] } : { ok: false, error: 'no-speech', alts: [] }); }, 1600); };
    const cap = setTimeout(() => { dict.stop().catch(() => {}); finish(text || partial ? { ok: true, alts: [(text || partial).trim()] } : { ok: false, error: 'no-speech', alts: [] }); }, 12000);
    dictWire = {
      partial: t => { partial = t; settle(); },
      final: t => { text += ' ' + t; partial = ''; settle(); },
      state: ({ state, reason }) => { if (state === 'idle' && reason && reason !== 'stopped') finish(text || partial ? { ok: true, alts: [(text || partial).trim()] } : { ok: false, error: 'no-speech', alts: [] }); },
    };
    dict.start().catch(err => finish({ ok: false, error: (err && err.code) === 'not_granted' ? 'not-allowed' : 'start-failed', alts: [] }));
  });
}
let wired = false;
function wireDictation() {
  if (wired || !dict) return; wired = true;
  dict.onPartial(({ text }) => dictWire && dictWire.partial(text || ''));
  dict.onFinal(({ text }) => dictWire && dictWire.final(text || ''));
  dict.onState(s => dictWire && dictWire.state(s));
}

export function listen({ lang = 'te-IN', onStart } = {}) {
  if (dict) { wireDictation(); return listenDictation(); }
  return new Promise(resolve => {
    if (!Rec) return resolve({ ok: false, error: 'unsupported', alts: [] });
    if (active) { try { active.abort(); } catch {} }
    const r = new Rec();
    active = r;
    r.lang = lang;
    r.interimResults = false;
    r.maxAlternatives = 5;
    r.continuous = false;
    let done = false;
    const guard = setTimeout(() => { try { r.abort(); } catch {} finish({ ok: false, error: 'no-speech', alts: [] }); }, 15000);
    const finish = res => { if (!done) { done = true; clearTimeout(guard); active = null; resolve(res); } };
    r.onstart = () => onStart && onStart();
    r.onresult = e => {
      const alts = [];
      for (const res of e.results) for (const a of res) if (a.transcript) alts.push(a.transcript.trim());
      finish({ ok: alts.length > 0, alts });
    };
    r.onerror = e => finish({ ok: false, error: e.error || 'error', alts: [] });
    r.onend = () => finish({ ok: false, error: 'no-speech', alts: [] });
    try { r.start(); } catch (err) { finish({ ok: false, error: 'start-failed', alts: [] }); }
  });
}

export function stopListening() {
  if (dict && dictWire) { dict.stop().catch(() => {}); }
  if (active) { try { active.stop(); } catch {} }
}

// --- comparing what was heard with what was expected ---

const TE = /[ఀ-౿]/;
export function norm(s) {
  return (s || '')
    .normalize('NFC')
    .replace(/[‌‍]/g, '')
    .replace(/[^ఀ-౿a-z0-9]/gi, '')
    .toLowerCase();
}

function lev(a, b) {
  a = [...a]; b = [...b];
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export function similarity(heard, target) {
  const a = norm(heard), b = norm(target);
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || (b.length > 3 && b.includes(a) && a.length >= b.length * 0.6)) return 0.95;
  const d = lev(a, b);
  return Math.max(0, 1 - d / Math.max([...a].length, [...b].length));
}

// Score a listen() result against one or more acceptable targets.
// Returns { score 0..1, heard, stars 0..3 }
export function grade(alts, targets) {
  targets = Array.isArray(targets) ? targets : [targets];
  let best = { score: 0, heard: alts[0] || '' };
  for (const h of alts) for (const t of targets) {
    const sc = similarity(h, t);
    if (sc > best.score) best = { score: sc, heard: h };
  }
  best.stars = best.score >= 0.85 ? 3 : best.score >= 0.65 ? 2 : best.score >= 0.45 ? 1 : 0;
  best.telugu = TE.test(best.heard);
  return best;
}

export const LISTEN_ERRORS = {
  'unsupported': 'This browser cannot listen. Try Chrome or Edge on a computer or Android, or Safari on iPhone.',
  'not-allowed': 'The microphone is blocked. Allow microphone access for this site in the address bar, then try again.',
  'service-not-allowed': 'Speech recognition is turned off in this browser. Try Chrome, or enable Siri and Dictation on iPhone.',
  'no-speech': "I didn't hear anything. Tap the mic and speak clearly, close to the device.",
  'audio-capture': 'No microphone was found.',
  'network': 'Speech recognition needs an internet connection.',
  'language-not-supported': 'This browser does not recognise Telugu speech. Try Chrome.',
};
