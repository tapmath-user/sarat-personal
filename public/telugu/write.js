// Writing practice for Aksharam: a chalk slate you trace letters on with a finger, and
// lessons where a word is shown or only heard and you write it from memory.
// The check compares your chalk with the real letter shape and gives a match score.
import { ACHULU, HALLULU, WORD_GROUPS } from './data.js';
import { say, stopSpeaking } from './speech.js';

const wEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wShuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wq = (s, el = document) => el.querySelector(s);
const W_AKSHARA = /(?:[క-హౘ-ౚ](?:్[క-హౘ-ౚ])*[ా-్ౕౖౢౣ]?|[అ-ఔౠౡ])[ఀ-ః]*|\S/gu;
const wAksharas = w => w.match(W_AKSHARA) || [];

export const PASS = 80; // match needed to pass, in percent
const FONT = '"Noto Sans Telugu"'; // even, single-weight strokes: the shape a hand writes
const GRID = 220; // width of the grid the check works on

let W = null; // helpers from app.js: { P, save, addXP, toast, award }
export function initWrite(ctx) { W = ctx; }

// ---------- the chalk board ----------
// makeBoard(host, { text, guide, onResult }) draws a slate inside host and returns controls.
export function makeBoard(host, opts) {
  const o = { text: '', guide: true, onResult: null, ...opts };
  host.classList.add('chalk');
  host.innerHTML = `<div class="chalkWrap"><canvas class="chalkCv" aria-label="Chalk slate: write with your finger"></canvas><div class="chalkMsg" aria-live="polite"></div></div>
    <div class="chalkBtns"><button class="cbtn" data-c="undo" title="Undo the last line">↶ Undo</button><button class="cbtn" data-c="clear">Wipe</button><button class="cbtn" data-c="guide" aria-pressed="${o.guide}">Guide</button><button class="cbtn hot" data-c="check">✓ Check</button></div>`;
  const cv = wq('canvas', host), wrap = wq('.chalkWrap', host), msg = wq('.chalkMsg', host);
  const ctx = cv.getContext('2d');
  let strokes = []; // each stroke: [[x,y], ...] in 0..1 of the board
  let cur = null, w = 0, h = 0, dpr = 1, overlay = null, fontReady = false;

  function aspect() { const n = wAksharas(o.text).length; return n <= 1 ? 0.8 : n <= 2 ? 0.62 : 0.5; }
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    w = Math.max(200, wrap.clientWidth); h = Math.round(w * aspect());
    cv.style.height = h + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    draw();
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // ruled lines like a school slate
    ctx.strokeStyle = 'rgba(247,236,212,.08)'; ctx.lineWidth = 1;
    for (const f of [0.2, 0.5, 0.8]) { ctx.beginPath(); ctx.moveTo(10, h * f); ctx.lineTo(w - 10, h * f); ctx.stroke(); }
    if (o.guide && o.text && fontReady) {
      const g = fit(ctx, o.text, w, h);
      ctx.font = g.font; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(247,236,212,.16)'; ctx.fillText(o.text, g.x, g.y);
      ctx.setLineDash([3, 5]); ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(247,236,212,.45)'; ctx.strokeText(o.text, g.x, g.y); ctx.setLineDash([]);
    }
    if (overlay && overlay.length) { ctx.fillStyle = 'rgba(227,162,26,.85)'; const rr = chalkWidth() * 0.45; for (const [x, y] of overlay) { ctx.beginPath(); ctx.arc(x * w, y * h, rr, 0, 7); ctx.fill(); } }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fbf6ea'; ctx.lineWidth = chalkWidth();
    ctx.shadowColor = 'rgba(255,255,255,.35)'; ctx.shadowBlur = 2;
    for (const s of strokes) line(ctx, s, w, h);
    ctx.shadowBlur = 0;
  }
  const chalkWidth = () => Math.max(6, Math.min(w, h * 1.25) * 0.032);

  function pt(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    overlay = null; msg.innerHTML = '';
    cur = [pt(e)]; strokes.push(cur); draw();
  });
  cv.addEventListener('pointermove', e => {
    if (!cur) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of evs) cur.push(pt(ev));
    draw();
  });
  const end = () => { if (cur && cur.length === 1) cur.push([cur[0][0] + 0.002, cur[0][1]]); cur = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  // keep the slate's swipe-to-next and page scrolling away from the chalk
  for (const t of ['touchstart', 'touchmove', 'touchend']) cv.addEventListener(t, e => e.stopPropagation(), { passive: true });

  host.addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    const c = b.dataset.c;
    if (c === 'undo') { strokes.pop(); overlay = null; msg.innerHTML = ''; draw(); }
    if (c === 'clear') api.clear();
    if (c === 'guide') { o.guide = !o.guide; b.setAttribute('aria-pressed', o.guide); draw(); }
    if (c === 'check') api.check();
  });

  const ro = new ResizeObserver(() => { if (wrap.clientWidth && Math.abs(wrap.clientWidth - w) > 2) size(); });
  ro.observe(wrap);
  document.fonts.load(`100px ${FONT}`, o.text || 'అ').then(() => { fontReady = true; draw(); }).catch(() => { fontReady = true; draw(); });

  const api = {
    get strokes() { return strokes; },
    set strokes(s) { strokes = s; overlay = null; draw(); },
    setText(t, guide = o.guide) { o.text = t; o.guide = guide; strokes = []; overlay = null; msg.innerHTML = ''; wq('[data-c=guide]', host).setAttribute('aria-pressed', guide); size(); },
    setGuide(g) { o.guide = g; wq('[data-c=guide]', host).setAttribute('aria-pressed', g); draw(); },
    clear() { strokes = []; overlay = null; msg.innerHTML = ''; draw(); },
    async check() {
      if (!strokes.length) { msg.innerHTML = '<p>Write the letter first, then tap Check.</p>'; return null; }
      await document.fonts.load(`100px ${FONT}`, o.text).catch(() => {});
      const r = score(o.text, strokes, w / h, o.guide);
      overlay = r.missed;
      draw();
      const pass = r.pct >= PASS;
      msg.innerHTML = `<p class="${pass ? 'good' : 'warn'}"><b>${r.pct}%</b> ${pass ? '<span lang="te">భలే!</span> That matches.' : r.pct >= 60 ? 'Close. The gold dots show what is still missing.' : 'Not yet. Follow the gold dots and try again.'}</p>`;
      o.onResult && o.onResult({ ...r, pass });
      return { ...r, pass };
    },
    destroy() { ro.disconnect(); host.innerHTML = ''; },
  };
  host._board = api; // handy for tests and the console
  size();
  return api;
}

function line(c, s, w, h) {
  c.beginPath(); c.moveTo(s[0][0] * w, s[0][1] * h);
  for (let i = 1; i < s.length; i++) c.lineTo(s[i][0] * w, s[i][1] * h);
  c.stroke();
}
// Where to place the text so it fills the board, centred on its real ink.
function fit(c, text, w, h) {
  c.font = `100px ${FONT}`;
  const m = c.measureText(text);
  const l = m.actualBoundingBoxLeft || 0, r = m.actualBoundingBoxRight || m.width, a = m.actualBoundingBoxAscent || 80, d = m.actualBoundingBoxDescent || 20;
  const s = Math.min(0.8 * w / (l + r), 0.74 * h / (a + d));
  return { font: `${(100 * s).toFixed(1)}px ${FONT}`, em: 100 * s, x: w / 2 - ((r - l) / 2) * s, y: h / 2 + ((a - d) / 2) * s };
}

// ---------- the check ----------
// The letter is drawn small on a grid and thinned to its centre line, the path a pen takes.
// Your chalk is drawn as a thin line too. Coverage asks how much of the letter's path your
// chalk came close to; neatness asks how much of your chalk stayed close to that path. The
// match is the two multiplied, so both must be good, with partial credit for nearly-there lines.
// When writing from memory (no guide), the chalk is also tried moved and resized onto the
// letter's box, so writing it smaller or off-centre still counts.
function score(text, strokes, ratio, guided) {
  const gw = GRID, gh = Math.round(GRID / ratio);
  const c = document.createElement('canvas'); c.width = gw; c.height = gh;
  const t = c.getContext('2d', { willReadFrequently: true });
  const g = fit(t, text, gw, gh);
  t.font = g.font; t.textBaseline = 'alphabetic'; t.fillStyle = '#000';
  t.fillText(text, g.x, g.y);
  const T = thin(alpha(t, gw, gh), gw, gh);
  const tb = box(T, gw, gh);
  if (!tb) return { pct: 0, cover: 0, neat: 0, missed: [] };
  const dT = distance(T, gw, gh);
  const size = Math.max(tb.w, tb.h);
  const r0 = size * 0.05, r1 = size * 0.13; // full credit within r0, none beyond r1
  const credit = d => d <= r0 ? 1 : d >= r1 ? 0 : 1 - (d - r0) / (r1 - r0);

  function measure(ss) {
    t.clearRect(0, 0, gw, gh);
    t.lineCap = 'round'; t.lineJoin = 'round'; t.strokeStyle = '#000'; t.lineWidth = 1.5;
    for (const s of ss) line(t, s, gw, gh);
    const U = alpha(t, gw, gh);
    const dU = distance(U, gw, gh);
    let tN = 0, cov = 0, uN = 0, nt = 0;
    const missed = [];
    for (let i = 0; i < T.length; i++) {
      if (T[i]) { tN++; const k = credit(dU[i]); cov += k; if (k < 0.5) missed.push(i); }
      if (U[i]) { uN++; nt += credit(dT[i]); }
    }
    const cover = tN ? cov / tN : 0, neat = uN ? nt / uN : 0;
    return { cover, neat, f: cover * neat, missed };
  }
  let best = measure(strokes);
  const ub = ptsBox(strokes);
  if (!guided && ub && (ub.w > 0.03 || ub.h > 0.03)) {
    // move and resize the chalk onto the letter's box, keeping its shape
    const k = Math.min((tb.w / gw) / Math.max(ub.w, 0.01), (tb.h / gh) / Math.max(ub.h, 0.01));
    const cx = (tb.x + tb.w / 2) / gw, cy = (tb.y + tb.h / 2) / gh, ux = ub.x + ub.w / 2, uy = ub.y + ub.h / 2;
    const ky = k * ratio; // keep the aspect of what was written, in board units
    const moved = strokes.map(s => s.map(([x, y]) => [cx + (x - ux) * k, cy + (y - uy) * ky / ratio]));
    const m2 = measure(moved);
    if (m2.f > best.f) best = { ...m2, moved: true };
  }
  const missed = best.moved ? [] : best.missed.map(i => [(i % gw + 0.5) / gw, (Math.floor(i / gw) + 0.5) / gh]);
  return { pct: Math.round(best.f * 100), cover: Math.round(best.cover * 100), neat: Math.round(best.neat * 100), missed };
}
function alpha(c, w, h) {
  const d = c.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
  for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3] > 90 ? 1 : 0;
  return a;
}
// Zhang-Suen thinning: reduce the letter's filled shape to a one-pixel centre line.
function thin(A, w, h) {
  A = A.slice();
  const g = (x, y) => A[y * w + x];
  let changed = true;
  while (changed) {
    changed = false;
    for (const step of [0, 1]) {
      const del = [];
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        if (!g(x, y)) continue;
        const p = [g(x, y - 1), g(x + 1, y - 1), g(x + 1, y), g(x + 1, y + 1), g(x, y + 1), g(x - 1, y + 1), g(x - 1, y), g(x - 1, y - 1)];
        const b = p[0] + p[1] + p[2] + p[3] + p[4] + p[5] + p[6] + p[7];
        if (b < 2 || b > 6) continue;
        let a = 0; for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) a++;
        if (a !== 1) continue;
        if (step === 0 ? (p[0] && p[2] && p[4]) || (p[2] && p[4] && p[6]) : (p[0] && p[2] && p[6]) || (p[0] && p[4] && p[6])) continue;
        del.push(y * w + x);
      }
      for (const i of del) A[i] = 0;
      if (del.length) changed = true;
    }
  }
  return A;
}
// Distance from every grid cell to the nearest set cell (3-4 chamfer, in pixels).
function distance(A, w, h) {
  const D = new Float32Array(w * h);
  for (let i = 0; i < D.length; i++) D[i] = A[i] ? 0 : 1e6;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let v = D[i];
    if (x > 0) v = Math.min(v, D[i - 1] + 3);
    if (y > 0) { v = Math.min(v, D[i - w] + 3); if (x > 0) v = Math.min(v, D[i - w - 1] + 4); if (x < w - 1) v = Math.min(v, D[i - w + 1] + 4); }
    D[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; let v = D[i];
    if (x < w - 1) v = Math.min(v, D[i + 1] + 3);
    if (y < h - 1) { v = Math.min(v, D[i + w] + 3); if (x < w - 1) v = Math.min(v, D[i + w + 1] + 4); if (x > 0) v = Math.min(v, D[i + w - 1] + 4); }
    D[i] = v;
  }
  for (let i = 0; i < D.length; i++) D[i] /= 3;
  return D;
}
function box(A, w, h) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (A[y * w + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
function ptsBox(ss) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of ss) for (const [x, y] of s) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return x1 < x0 ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

// ---------- writing lessons (#write) ----------
const SHORT_WORDS = WORD_GROUPS.flatMap(g => g.words).filter(w => !w[0].includes(' ') && wAksharas(w[0]).length <= 3 && !/[0-9]/.test(w[2]));
const LESSONS = [
  { id: 'achulu', te: 'అచ్చులు దిద్దు', en: 'Trace the vowels', how: 'trace', make: () => ACHULU.filter(a => a.w).map(a => ({ text: a.l, r: a.r, say: a.l, clue: `${a.w[0]} · ${a.w[1]} · ${a.w[2]}`, emo: a.w[3] })) },
  { id: 'hallulu', te: 'హల్లులు దిద్దు', en: 'Trace the consonants', how: 'trace', make: () => HALLULU.filter(h => !h.rare).map(h => ({ text: h.l, r: h.r, say: h.l, clue: `${h.w[0]} · ${h.w[1]} · ${h.w[2]}`, emo: h.w[3] })) },
  { id: 'words', te: 'పదాలు దిద్దు', en: 'Trace short words', how: 'trace', make: () => wShuffle(SHORT_WORDS).slice(0, 8).map(w => ({ text: w[0], r: w[1], say: w[0], clue: w[2], emo: w[3] })) },
  { id: 'see', te: 'చూసి రాయి', en: 'See a word, write it', how: 'see', make: () => wShuffle(SHORT_WORDS.filter(w => wAksharas(w[0]).length <= 2)).slice(0, 8).map(w => ({ text: w[0], r: w[1], say: w[0], clue: w[2], emo: w[3] })) },
  { id: 'hear', te: 'విని రాయి', en: 'Hear a word, write it', how: 'hear', make: () => wShuffle([...SHORT_WORDS.filter(w => wAksharas(w[0]).length <= 2).slice(0, 30), ...ACHULU.filter(a => a.w && a.l.length === 1).map(a => [a.l, a.r, `the letter ${a.r}`, '🔤'])]).slice(0, 8).map(w => ({ text: w[0], r: w[1], say: w[0], clue: w[2], emo: w[3] })) },
];
const HOW = {
  trace: 'Go over the dotted letter with your finger. Tap Check when you finish.',
  see: 'Look at the word, then write it on the slate yourself. The guide is off; tap Guide if you need help.',
  hear: 'Listen, then write what you hear. Tap 🔊 to hear it again, or Hint for a picture.',
};

let L = null, board = null;
export function writeView() {
  stopWrite();
  return `<h1 class="pageTitle"><span lang="te">రాయడం</span> Write</h1>
  <p class="intro">Learn each letter's shape by writing it. Trace it with your finger on the chalk slate, then write words you see or hear. Your writing needs to match about ${PASS}% to pass. Every big-letter view also has a slate beside it: tap ✍️ Trace there.</p>
  <div class="grid tracks">${LESSONS.map(l => `<button class="track" data-wlesson="${l.id}"><span lang="te">${l.te}</span><small>${wEsc(l.en)}</small></button>`).join('')}</div>
  <div id="wStage" class="wStage" hidden></div>`;
}
export function bindWrite() {
  document.querySelectorAll('[data-wlesson]').forEach(b => b.onclick = () => startLesson(b.dataset.wlesson));
}
export function stopWrite() { if (board) board.destroy(); board = null; L = null; }

function startLesson(id) {
  const ls = LESSONS.find(l => l.id === id);
  L = { ls, items: ls.make(), i: 0, tries: 0, score: 0 };
  const st = wq('#wStage'); st.hidden = false;
  st.innerHTML = `<div class="tHead"><b lang="te">${ls.te}</b> <span>${wEsc(ls.en)}</span><button class="btn small" id="wStop">✕ Stop</button></div>
    <div class="dots" id="wDots"></div>
    <div class="wGrid"><div class="wPrompt" id="wPrompt"></div><div id="wBoard"></div></div>
    <div class="row center"><button class="btn" id="wSkip">Next →</button></div>`;
  wq('#wStop').onclick = () => { stopSpeaking(); stopWrite(); st.hidden = true; };
  wq('#wSkip').onclick = () => nextItem();
  board = makeBoard(wq('#wBoard'), { text: '', guide: ls.how === 'trace', onResult });
  st.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showItem();
}
function showItem() {
  const it = L.items[L.i], how = L.ls.how;
  L.tries = 0;
  wq('#wDots').innerHTML = L.items.map((x, n) => `<i class="${n < L.i ? (x.ok ? 'r' : 'w') : n === L.i ? 'c' : ''}"></i>`).join('');
  const P = W.P;
  const romL = P.roman !== false && it.r ? `<div class="rom">${wEsc(it.r)}</div>` : '';
  wq('#wPrompt').innerHTML = how === 'hear'
    ? `<p class="wHow">${HOW.hear}</p><button class="btn hot bigMic" id="wHearBtn">🔊 Hear it</button><div class="wClue" id="wClue"></div><div id="wAns"></div>`
    : `<p class="wHow">${HOW[how]}</p>${how === 'see' || wAksharas(it.text).length > 1 ? `<div class="wBig" lang="te">${wEsc(it.text)}</div>` : ''}${romL}<div class="wClue">${it.emo ? `<span class="tEmo">${it.emo}</span>` : ''} ${wEsc(it.clue || '')}</div><button class="ib" id="wHearBtn" title="Hear it" aria-label="Hear it">🔊</button><div id="wAns"></div>`;
  wq('#wHearBtn').onclick = () => say(it.say, { rate: 0.75 });
  if (how === 'hear') {
    const hint = document.createElement('button'); hint.className = 'btn small'; hint.textContent = 'Hint';
    hint.onclick = () => { wq('#wClue').innerHTML = `${it.emo ? `<span class="tEmo">${it.emo}</span>` : ''} ${wEsc(it.clue)}`; };
    wq('#wPrompt').insertBefore(hint, wq('#wClue'));
  }
  board.setText(it.text, how === 'trace');
  say(how === 'hear' ? `${it.say}. రాయండి.` : it.say, { rate: 0.8 });
}
async function onResult(r) {
  if (!L) return;
  const it = L.items[L.i];
  L.tries++;
  if (r.pass) {
    it.ok = true; L.score++;
    W.addXP(r.pct >= 92 ? 10 : 7);
    markWritten(it.text);
    reveal(it);
    const praise = r.pct >= 92 ? 'చాలా బాగా రాశారు!' : 'బాగుంది!';
    await say(praise);
    const mine = L;
    setTimeout(() => { if (L === mine && L.items[L.i] === it) nextItem(); }, 1300);
    return;
  }
  if (L.tries === 2 && L.ls.how !== 'trace') { reveal(it); board.setGuide(true); wq('#wAns').insertAdjacentHTML('beforeend', '<p class="small">Here is the answer. Trace it once, then the next one is yours.</p>'); }
  if (L.tries >= 3) wq('#wAns').insertAdjacentHTML('beforeend', '<p class="small">Good effort. Tap <b>Next →</b> whenever you like.</p>');
}
function reveal(it) {
  const a = wq('#wAns'); if (!a || a.dataset.shown) return;
  a.dataset.shown = 1;
  if (L.ls.how === 'hear') a.innerHTML = `<div class="wBig sm" lang="te">${wEsc(it.text)}</div>${W.P.roman !== false ? `<div class="rom">${wEsc(it.r)}</div>` : ''}<div class="small">${wEsc(it.clue)}</div>`;
}
function nextItem() {
  if (!L) return;
  stopSpeaking();
  L.i++;
  if (L.i >= L.items.length) {
    const n = L.items.length, s = L.score;
    wq('#wDots').innerHTML = L.items.map(x => `<i class="${x.ok ? 'r' : 'w'}"></i>`).join('');
    wq('#wPrompt').innerHTML = `<p class="wBig sm" lang="te">భలే!</p><p>You wrote ${s} of ${n}.</p><button class="btn hot" id="wAgain">Go again</button>`;
    wq('#wBoard').hidden = true; wq('#wSkip').hidden = true;
    W.addXP(15);
    const id = L.ls.id;
    wq('#wAgain').onclick = () => { wq('#wBoard').hidden = false; wq('#wSkip').hidden = false; stopWrite(); startLesson(id); };
    say(`భలే! మీరు ${n} లో ${s} రాశారు.`);
    return;
  }
  showItem();
}
export function markWritten(text) {
  const P = W.P;
  P.written = P.written || {};
  if (!P.written[text]) { P.written[text] = 1; W.save(); }
  W.award('write');
  if (Object.keys(P.written).length >= 20) W.award('write20');
}
