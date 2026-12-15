// Original ink-line illustrations for Aksharam, drawn as SVG.
// The look nods to classic Telugu book illustration: long flowing lines, almond eyes,
// a single heavy brush stroke for the braid, flat warm washes. All drawings are new.

const INK = '#2a1a12';
const SKIN = '#e2a877';
const SKIN_D = '#c98a5a';
const HAIR = '#22140f';
const TURMERIC = '#e3a21a';
const VERMILION = '#c8361f';
const MAGENTA = '#a8285e';
const LEAF = '#4d7a35';
const INDIGO = '#26335a';
const PAPER = '#f7ecd4';

const stroke = (w = 2.4) => `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

// Seetha: a young woman in a half-saree, long braid with jasmine. Faces right. Box 200x420.
export function seetha({ x = 0, y = 0, s = 1, flip = false, arm = 'down', mouth = 'smile' } = {}) {
  const tf = `translate(${x},${y}) scale(${flip ? -s : s},${s})${flip ? ' translate(-200,0)' : ''}`;
  const arms = {
    down: `<path d="M134 128 C146 150 148 170 142 196" ${stroke(2.2)}/><path d="M134 128 C146 150 148 170 142 196" fill="none" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M134 128 C146 150 148 170 142 196" ${stroke(1.4)} opacity=".35"/>`,
    wave: `<path d="M134 126 C152 120 160 100 162 74" fill="none" stroke="${SKIN}" stroke-width="8" stroke-linecap="round"/><path d="M130 122 C150 118 156 98 157 74 M138 132 C158 124 166 104 167 76" ${stroke(1.8)}/><path d="M157 72 c2 -10 10 -12 10 -2" ${stroke(1.8)}/><path d="M152 112 h14" stroke="${TURMERIC}" stroke-width="3"/>`,
    point: `<path d="M134 128 C156 136 172 128 186 118" fill="none" stroke="${SKIN}" stroke-width="8" stroke-linecap="round"/><path d="M132 124 C154 132 170 124 186 113 M136 133 C158 141 174 133 188 123" ${stroke(1.8)}/><path d="M186 113 l10 -4" ${stroke(1.8)}/><path d="M160 126 l2 10" stroke="${TURMERIC}" stroke-width="3"/>`,
    hold: `<path d="M134 128 C150 150 150 168 160 176" fill="none" stroke="${SKIN}" stroke-width="8" stroke-linecap="round"/><path d="M131 128 C146 150 146 170 158 180 M138 128 C154 148 154 164 164 172" ${stroke(1.8)}/>`,
  }[arm] || '';
  const mouths = {
    smile: `<path d="M130 93 q5 4 9 -1" ${stroke(1.6)}/>`,
    open: `<path d="M130 92 q5 7 9 0 q-5 -2 -9 0z" fill="${VERMILION}" stroke="${INK}" stroke-width="1.4"/>`,
    calm: `<path d="M131 93 q4 1 7 -1" ${stroke(1.5)}/>`,
  }[mouth];
  return `<g transform="${tf}">
  <!-- braid: one long brush stroke with jasmine -->
  <path d="M92 92 C70 140 98 190 78 240 C62 282 80 318 70 352" fill="none" stroke="${HAIR}" stroke-width="15" stroke-linecap="round"/>
  <path d="M86 120 l10 8 M84 150 l12 6 M86 180 l12 6 M82 210 l11 6 M74 240 l11 6 M70 270 l12 5 M72 300 l11 5 M72 330 l9 5" stroke="#5a3b2e" stroke-width="1.6"/>
  <path d="M70 352 l-6 18 M70 352 l2 19 M70 352 l9 16" stroke="${HAIR}" stroke-width="2.4" stroke-linecap="round"/>
  <g fill="#fffaf0" stroke="${INK}" stroke-width=".8">${[100, 112, 124, 136].map((yy, i) => `<circle cx="${90 - i * 2}" cy="${yy}" r="3.4"/>`).join('')}</g>
  <!-- saree skirt (langa) -->
  <path d="M96 196 C88 260 76 330 62 404 L156 404 C146 330 138 260 134 196 Z" fill="${TURMERIC}"/>
  <path d="M62 404 L156 404 L154 390 C124 396 92 396 64 390 Z" fill="${VERMILION}"/>
  <path d="M64 386 C92 392 124 392 152 386" stroke="${INK}" stroke-width="1.2" fill="none" stroke-dasharray="3 4"/>
  <path d="M112 200 C110 280 106 340 102 400 M122 200 C124 280 128 340 132 400" ${stroke(1.4)} opacity=".55"/>
  <path d="M96 196 C88 260 76 330 62 404 L156 404 C146 330 138 260 134 196" ${stroke(2.2)}/>
  <!-- feet -->
  <path d="M84 404 q8 6 22 2 M118 404 q10 6 24 2" ${stroke(1.8)}/>
  <!-- blouse -->
  <path d="M96 122 C90 150 94 176 98 198 L134 198 C138 176 140 150 134 122 C124 116 106 116 96 122 Z" fill="${MAGENTA}"/>
  <path d="M98 198 L134 198" stroke="${SKIN}" stroke-width="5"/>
  <!-- pallu (voni) crossing the shoulder and falling behind -->
  <path d="M136 204 C126 176 110 146 92 122 C80 150 66 196 58 246 C74 230 86 214 94 196 C108 200 122 204 136 204 Z" fill="${VERMILION}" opacity=".93"/>
  <path d="M136 204 C126 176 110 146 92 122 C80 150 66 196 58 246" ${stroke(2.2)}/>
  <path d="M124 196 C116 172 104 150 94 134" ${stroke(1.2)} opacity=".6"/>
  <path d="M58 246 l4 6 M64 236 l4 6 M70 224 l4 6" stroke="${TURMERIC}" stroke-width="2"/>
  <!-- neck -->
  <path d="M108 100 C108 108 106 116 104 122 L126 122 C122 114 120 106 120 98 Z" fill="${SKIN}"/>
  <path d="M108 102 C108 110 106 116 104 122 M120 100 C120 108 122 114 126 122" ${stroke(1.6)}/>
  <path d="M104 122 C112 132 120 132 126 122" stroke="${TURMERIC}" stroke-width="2.2" fill="none"/>
  <!-- head -->
  <path d="M104 36 C124 28 142 44 142 64 C142 72 146 78 144 82 C142 84 140 84 140 86 C142 90 138 92 136 94 C138 100 132 106 122 106 C108 106 96 96 94 80 C92 60 94 42 104 36 Z" fill="${SKIN}"/>
  <path d="M142 64 C142 72 146 78 144 82 C142 84 140 84 140 86 C142 90 138 92 136 94 C138 100 132 106 122 106 C112 106 102 100 98 90" ${stroke(2)}/>
  <!-- hair: smooth cap with middle-parting sweep -->
  <path d="M98 92 C82 80 84 44 102 32 C120 22 140 30 142 54 C134 44 122 40 112 46 C104 54 104 70 104 86 C102 90 100 92 98 92 Z" fill="${HAIR}"/>
  <path d="M112 46 C124 38 136 44 142 54" stroke="#5a3b2e" stroke-width="1.2" fill="none"/>
  <!-- eye, brow, bindi -->
  <path d="M122 64 C128 58 136 58 140 63" ${stroke(1.6)}/>
  <path d="M122 72 C127 67 134 67 139 71 C134 75 127 76 122 72 Z" fill="#fffaf0" stroke="${INK}" stroke-width="1.6"/>
  <circle cx="132" cy="71" r="2.6" fill="${INK}"/>
  <path d="M121 72 l-5 -2" ${stroke(1.6)}/>
  <circle cx="139" cy="56" r="2" fill="${VERMILION}"/>
  ${mouths}
  <!-- ear and jhumka -->
  <path d="M108 74 c-6 -2 -6 10 0 10" ${stroke(1.5)} fill="${SKIN_D}"/>
  <path d="M106 86 l0 6" ${stroke(1.2)}/>
  <path d="M100 98 q6 -8 12 0 z" fill="${TURMERIC}" stroke="${INK}" stroke-width="1.2"/>
  <!-- arm -->
  ${arms}
</g>`;
}

// Bujji: a small boy with a tuft of hair. Faces right. Box 120x230.
export function bujji({ x = 0, y = 0, s = 1, flip = false, mouth = 'smile', arm = 'down' } = {}) {
  const tf = `translate(${x},${y}) scale(${flip ? -s : s},${s})${flip ? ' translate(-120,0)' : ''}`;
  const m = mouth === 'open'
    ? `<path d="M74 70 q6 8 12 0 z" fill="${VERMILION}" stroke="${INK}" stroke-width="1.4"/>`
    : mouth === 'sad' ? `<path d="M74 74 q6 -5 12 0" ${stroke(1.6)}/>` : `<path d="M73 70 q7 6 13 0" ${stroke(1.6)}/>`;
  const a = arm === 'up'
    ? `<path d="M80 108 C92 96 98 82 100 66" fill="none" stroke="${SKIN}" stroke-width="8" stroke-linecap="round"/><path d="M77 104 C88 94 94 80 95 66 M84 112 C96 100 102 86 105 68" ${stroke(1.6)}/>`
    : `<path d="M80 108 C90 124 92 140 88 152" fill="none" stroke="${SKIN}" stroke-width="8" stroke-linecap="round"/><path d="M77 108 C86 124 87 140 84 152 M84 106 C94 122 96 140 92 152" ${stroke(1.6)}/>`;
  return `<g transform="${tf}">
  <path d="M42 176 L40 222 M78 176 L80 222" stroke="${SKIN}" stroke-width="10" stroke-linecap="round"/>
  <path d="M36 222 h12 M76 222 h12" ${stroke(2)}/>
  <path d="M36 150 L34 182 L58 182 L60 166 L62 182 L86 182 L84 150 Z" fill="${INDIGO}"/>
  <path d="M36 150 L34 182 L58 182 L60 166 L62 182 L86 182 L84 150" ${stroke(2)}/>
  <path d="M38 98 C30 120 34 140 36 154 L84 154 C88 140 90 120 82 98 C70 92 50 92 38 98 Z" fill="${PAPER}"/>
  <path d="M38 98 C30 120 34 140 36 154 L84 154 C88 140 90 120 82 98 C70 92 50 92 38 98 Z" ${stroke(2)}/>
  <path d="M60 98 L60 150" stroke="${VERMILION}" stroke-width="1.6" stroke-dasharray="2 6"/>
  ${a}
  <path d="M52 86 L52 98 L68 98 L68 86 Z" fill="${SKIN}"/>
  <circle cx="62" cy="56" r="34" fill="${SKIN}"/>
  <path d="M90 60 C94 64 94 70 90 72" ${stroke(1.6)}/>
  <path d="M28 58 C24 24 58 12 82 26 C92 32 96 42 94 50 C84 40 70 36 56 40 C44 44 38 56 36 70 C32 68 29 64 28 58 Z" fill="${HAIR}"/>
  <path d="M62 18 C60 6 70 2 74 8 C70 8 66 12 66 18" fill="${HAIR}" stroke="${HAIR}" stroke-width="2"/>
  <path d="M28 56 C28 80 42 92 62 90 C80 90 94 78 96 58" ${stroke(2)}/>
  <ellipse cx="78" cy="52" rx="5.5" ry="6.5" fill="#fffaf0" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="80" cy="53" r="3" fill="${INK}"/>
  <path d="M71 42 q7 -5 14 -1" ${stroke(1.6)}/>
  <circle cx="74" cy="34" r="1.8" fill="${VERMILION}"/>
  <path d="M40 58 c-6 -2 -6 10 0 10" ${stroke(1.5)} fill="${SKIN_D}"/>
  ${m}
</g>`;
}

// Chilakamma the parrot. Faces right. Box 100x120.
export function parrot({ x = 0, y = 0, s = 1, flip = false, talk = false } = {}) {
  const tf = `translate(${x},${y}) scale(${flip ? -s : s},${s})${flip ? ' translate(-100,0)' : ''}`;
  return `<g transform="${tf}">
  <path d="M38 78 C28 96 22 110 12 120 C26 114 36 104 44 92" fill="#3f7d2c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M30 60 C26 84 38 98 56 98 C72 96 78 78 74 58 C70 40 58 30 46 32 C36 36 32 46 30 60 Z" fill="#5aa83a" stroke="${INK}" stroke-width="2.2"/>
  <path d="M38 58 C42 74 52 84 64 86 C56 76 50 66 48 52 Z" fill="#3f7d2c" stroke="${INK}" stroke-width="1.6"/>
  <path d="M46 52 C46 66 54 76 64 82" ${stroke(1.2)} opacity=".6"/>
  <circle cx="60" cy="26" r="20" fill="#6cbf45" stroke="${INK}" stroke-width="2.2"/>
  <path d="M44 36 C52 44 66 46 78 38" fill="none" stroke="${VERMILION}" stroke-width="3"/>
  <path d="M76 20 C90 18 96 30 88 40 C84 36 80 34 74 34 Z" fill="${VERMILION}" stroke="${INK}" stroke-width="2"/>
  ${talk ? `<path d="M76 34 C82 40 86 42 88 40" fill="${VERMILION}" stroke="${INK}" stroke-width="1.6"/>` : ''}
  <circle cx="66" cy="20" r="5" fill="#fff6d6" stroke="${INK}" stroke-width="1.4"/>
  <circle cx="67" cy="20" r="2.4" fill="${INK}"/>
  <path d="M48 98 l-2 10 M58 98 l2 10" ${stroke(2)}/>
</g>`;
}

// Kaaki the crow. Faces right. Box 120x100.
export function crow({ x = 0, y = 0, s = 1, flip = false, beak = 'closed', stone = false } = {}) {
  const tf = `translate(${x},${y}) scale(${flip ? -s : s},${s})${flip ? ' translate(-120,0)' : ''}`;
  return `<g transform="${tf}">
  <path d="M30 56 C10 62 2 70 0 76 C14 74 24 70 34 66" fill="#1c1a1f" stroke="${INK}" stroke-width="2"/>
  <path d="M26 54 C28 36 48 28 70 30 C86 32 92 46 88 60 C84 74 64 80 44 76 C34 72 26 64 26 54 Z" fill="#2b2a33" stroke="${INK}" stroke-width="2"/>
  <path d="M36 50 C48 44 64 46 74 56 C62 60 48 62 36 58 Z" fill="#191820" stroke="#57556a" stroke-width="1.2"/>
  <circle cx="86" cy="30" r="15" fill="#3a3944" stroke="${INK}" stroke-width="2"/>
  ${beak === 'open'
    ? `<path d="M98 24 L118 22 L100 30 Z M98 32 L114 38 L98 36 Z" fill="#4a4a52" stroke="${INK}" stroke-width="1.6"/>`
    : `<path d="M98 24 L120 30 L98 36 Z" fill="#4a4a52" stroke="${INK}" stroke-width="1.6"/>`}
  <circle cx="90" cy="26" r="3.4" fill="#f7ecd4"/><circle cx="91" cy="26" r="1.6" fill="${INK}"/>
  <path d="M56 76 L52 94 M66 76 L68 94" ${stroke(2)}/>
  <path d="M46 94 h10 M64 94 h10" ${stroke(1.8)}/>
  ${stone ? `<ellipse cx="120" cy="32" rx="7" ry="5.5" fill="#9b8f80" stroke="${INK}" stroke-width="1.6"/>` : ''}
</g>`;
}

// Kunda: a clay pot. Box 120x130. `water` = 0..1 fill level drawn as a cut-away.
export function pot({ x = 0, y = 0, s = 1, water = 0 } = {}) {
  const wy = 120 - water * 84;
  return `<g transform="translate(${x},${y}) scale(${s})">
  <defs><clipPath id="potclip${x}${y}"><path d="M30 26 C6 46 4 100 26 120 C46 134 74 134 94 120 C116 100 114 46 90 26 Z"/></clipPath></defs>
  <path d="M30 26 C6 46 4 100 26 120 C46 134 74 134 94 120 C116 100 114 46 90 26 Z" fill="#b5562e"/>
  ${water > 0 ? `<g clip-path="url(#potclip${x}${y})"><rect x="0" y="${wy}" width="120" height="140" fill="#5b8fb8" opacity=".85"/><path d="M0 ${wy} q15 -4 30 0 t30 0 t30 0 t30 0" stroke="#e8f3ff" stroke-width="2" fill="none"/></g>
  <path d="M40 50 C30 70 30 100 44 116" stroke="${PAPER}" stroke-width="2" fill="none" stroke-dasharray="4 5" opacity=".7"/>` : ''}
  <path d="M30 26 C6 46 4 100 26 120 C46 134 74 134 94 120 C116 100 114 46 90 26" ${stroke(2.4)}/>
  <path d="M26 16 L94 16 L90 28 L30 28 Z" fill="#9c4524" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M14 66 C40 74 80 74 106 66" stroke="${TURMERIC}" stroke-width="3" fill="none"/>
  <path d="M16 74 C40 82 80 82 104 74" stroke="${PAPER}" stroke-width="1.6" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>
</g>`;
}

export function stones({ x = 0, y = 0, n = 5 } = {}) {
  let out = '';
  for (let i = 0; i < n; i++) out += `<ellipse cx="${x + i * 16 + (i % 2) * 4}" cy="${y - (i % 2) * 8}" rx="8" ry="6" fill="#9b8f80" stroke="${INK}" stroke-width="1.6"/>`;
  return out;
}

export function sun({ x = 0, y = 0, r = 26, hot = false } = {}) {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    rays += `<path d="M${x + Math.cos(a) * (r + 6)} ${y + Math.sin(a) * (r + 6)} L${x + Math.cos(a) * (r + (hot ? 22 : 14))} ${y + Math.sin(a) * (r + (hot ? 22 : 14))}" stroke="${hot ? VERMILION : TURMERIC}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<g>${rays}<circle cx="${x}" cy="${y}" r="${r}" fill="${hot ? '#f1872a' : '#f6c24a'}" stroke="${INK}" stroke-width="2"/></g>`;
}

export function palm({ x = 0, y = 0, s = 1 } = {}) {
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M40 200 C44 150 36 100 48 40" fill="none" stroke="#7a5230" stroke-width="10" stroke-linecap="round"/>
  <path d="M40 200 C44 150 36 100 48 40" ${stroke(1.6)} stroke-dasharray="2 8"/>
  ${[[-60, -6], [-20, -30], [20, -26], [60, 0], [-40, 20], [40, 22]].map(([dx, dy]) =>
    `<path d="M48 40 Q${48 + dx * 0.5} ${40 + dy - 20} ${48 + dx} ${40 + dy + 10}" fill="none" stroke="${LEAF}" stroke-width="7" stroke-linecap="round"/><path d="M48 40 Q${48 + dx * 0.5} ${40 + dy - 20} ${48 + dx} ${40 + dy + 10}" ${stroke(1.2)}/>`).join('')}
</g>`;
}

export function hut({ x = 0, y = 0, s = 1 } = {}) {
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M10 70 L10 130 L130 130 L130 70" fill="#e9cfa0" stroke="${INK}" stroke-width="2"/>
  <path d="M0 74 L70 10 L140 74 Z" fill="#b98b3e" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  ${[20, 40, 60, 80, 100, 120].map(xx => `<path d="M70 14 L${xx} 72" stroke="#8d6626" stroke-width="1.2"/>`).join('')}
  <path d="M56 130 L56 92 Q70 80 84 92 L84 130" fill="#5a3b2e" stroke="${INK}" stroke-width="2"/>
  <path d="M20 128 l100 0" stroke="${VERMILION}" stroke-width="3" stroke-dasharray="2 5"/>
</g>`;
}

// A palm-leaf / slate tablet with a big letter
export function slate({ x = 0, y = 0, s = 1, letter = 'అ' } = {}) {
  return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="0" y="0" width="120" height="96" rx="10" fill="#7a5230" stroke="${INK}" stroke-width="2"/>
  <rect x="9" y="9" width="102" height="78" rx="5" fill="#2f3a33"/>
  <text x="60" y="66" text-anchor="middle" font-family="'Noto Serif Telugu',serif" font-size="50" fill="#f7ecd4">${letter}</text>
</g>`;
}

export function ground(w, y, color = '#d9b77a') {
  return `<path d="M0 ${y} C${w * .25} ${y - 6} ${w * .5} ${y + 6} ${w * .75} ${y - 2} S${w} ${y + 2} ${w} ${y} L${w} 1000 L0 1000 Z" fill="${color}"/><path d="M0 ${y} C${w * .25} ${y - 6} ${w * .5} ${y + 6} ${w * .75} ${y - 2} S${w} ${y + 2} ${w} ${y}" ${stroke(2)}/>`;
}

export function kolam({ x = 0, y = 0, r = 30 } = {}) {
  let d = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    d += `<ellipse cx="${x + Math.cos(a) * r * .55}" cy="${y + Math.sin(a) * r * .55}" rx="${r * .45}" ry="${r * .18}" transform="rotate(${(a * 180) / Math.PI} ${x + Math.cos(a) * r * .55} ${y + Math.sin(a) * r * .55})"/>`;
  }
  return `<g fill="none" stroke="${PAPER}" stroke-width="1.6">${d}<circle cx="${x}" cy="${y}" r="${r * .16}" fill="${PAPER}"/></g>`;
}

export const COLORS = { INK, SKIN, HAIR, TURMERIC, VERMILION, MAGENTA, LEAF, INDIGO, PAPER };

// Hero picture: Seetha teaching, parrot on the slate.
export function heroArt() {
  return `<svg viewBox="0 0 420 440" role="img" aria-label="Seetha holding a slate with the letter అ while a green parrot watches">
  <circle cx="230" cy="200" r="170" fill="#f3d9a4"/>
  ${kolam({ x: 230, y: 200, r: 150 }).replace(/stroke="#f7ecd4"/, 'stroke="#e7c27f"')}
  ${seetha({ x: 70, y: 20, s: 1, arm: 'hold' })}
  ${slate({ x: 205, y: 170, s: 1.15, letter: 'అ' })}
  ${parrot({ x: 270, y: 70, s: 1, flip: true, talk: true })}
</svg>`;
}
