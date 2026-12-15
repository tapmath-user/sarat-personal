// Comic-strip lessons. Each panel: a scene (SVG, 400x300) and speech bubbles placed in %.
import { seetha, bujji, parrot, crow, pot, stones, sun, palm, hut, slate, ground, COLORS } from './art.js';

const sky = (c = '#d7e8ee') => `<rect width="400" height="300" fill="${c}"/>`;
const wall = (c = '#f0d9ae') => `<rect width="400" height="300" fill="${c}"/><path d="M0 230 L400 230" stroke="${COLORS.INK}" stroke-width="2"/><rect y="230" width="400" height="70" fill="#d9b77a"/>`;
const cow = (x, y) => `<g transform="translate(${x},${y})"><ellipse cx="60" cy="50" rx="50" ry="28" fill="#f4efe6" stroke="${COLORS.INK}" stroke-width="2.2"/><ellipse cx="44" cy="44" rx="12" ry="9" fill="#8a6a4f"/><path d="M28 72 v26 M44 74 v24 M78 74 v24 M92 70 v28" stroke="${COLORS.INK}" stroke-width="5" stroke-linecap="round"/><path d="M106 40 c14 -10 28 -6 30 6 c2 14 -10 22 -22 18 z" fill="#f4efe6" stroke="${COLORS.INK}" stroke-width="2.2"/><path d="M118 30 l-4 -10 M128 30 l6 -10" stroke="${COLORS.INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="124" cy="42" r="2" fill="${COLORS.INK}"/><path d="M10 46 q-10 10 -4 24" stroke="${COLORS.INK}" stroke-width="2" fill="none"/><circle cx="104" cy="56" r="4" fill="${COLORS.TURMERIC}" stroke="${COLORS.INK}"/></g>`;
const fly = (x, y) => `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="7" ry="4.5" fill="#2b2a33"/><ellipse cx="-3" cy="-6" rx="6" ry="3.5" fill="#cfe3ec" stroke="${COLORS.INK}" stroke-width="1"/><ellipse cx="4" cy="-6" rx="6" ry="3.5" fill="#cfe3ec" stroke="${COLORS.INK}" stroke-width="1"/><path d="M14 4 q8 -10 18 -2 q8 8 18 -4" stroke="${COLORS.INK}" stroke-width="1" fill="none" stroke-dasharray="2 3"/></g>`;
const basket = (x, y) => `<g transform="translate(${x},${y})">${[[22, 18], [44, 12], [66, 18], [34, 4], [56, 2]].map(([cx, cy]) => `<ellipse cx="${cx}" cy="${cy}" rx="13" ry="10" fill="#f2b233" stroke="${COLORS.INK}" stroke-width="1.6"/><path d="M${cx - 4} ${cy - 6} q6 -4 10 0" stroke="${COLORS.LEAF}" stroke-width="2" fill="none"/>`).join('')}<path d="M0 20 L88 20 L78 56 L10 56 Z" fill="#b98b3e" stroke="${COLORS.INK}" stroke-width="2" stroke-linejoin="round"/><path d="M4 32 h80 M7 44 h74" stroke="#8d6626" stroke-width="1.6"/></g>`;
const flightLines = (x, y) => `<path d="M${x} ${y} q-20 -6 -40 0 M${x} ${y + 12} q-16 -4 -32 0" stroke="${COLORS.INK}" stroke-width="1.4" fill="none" opacity=".6"/>`;
const sweat = (x, y) => `<path d="M${x} ${y} q-4 8 0 10 q4 -2 0 -10z" fill="#9fd0f0" stroke="${COLORS.INK}" stroke-width="1"/>`;
const stall = () => `<rect width="400" height="300" fill="#f3d9a4"/><path d="M0 0 L400 0 L400 40 Q380 60 360 40 Q340 60 320 40 Q300 60 280 40 Q260 60 240 40 Q220 60 200 40 Q180 60 160 40 Q140 60 120 40 Q100 60 80 40 Q60 60 40 40 Q20 60 0 40 Z" fill="${COLORS.VERMILION}" stroke="${COLORS.INK}" stroke-width="2"/><path d="M40 0 L40 44 M120 0 L120 44 M200 0 L200 44 M280 0 L280 44 M360 0 L360 44" stroke="#f3d9a4" stroke-width="10" opacity=".5"/>${ground(400, 236, '#d9b77a')}`;

export const COMICS = [
  {
    id: 'namaskaram', te: 'నమస్కారం!', en: 'Hello there!', level: 'Greetings',
    lesson: 'Use <b lang="te">ఎలా ఉన్నావు?</b> (elā unnāvu?) with friends and younger people, and <b lang="te">ఎలా ఉన్నారు?</b> (elā unnāru?) with elders and anyone you want to be polite to.',
    panels: [
      { art: sky() + palm({ x: 300, y: 50, s: .9 }) + hut({ x: 10, y: 90, s: 1 }) + ground(400, 230) + bujji({ x: 200, y: 96, s: .8, arm: 'up', mouth: 'open' }),
        b: [{ who: 'బుజ్జి', te: 'అక్కా! నమస్కారం!', r: 'akkā! namaskāraṁ!', en: 'Sister! Hello!', x: 4, y: 6, w: 42 }] },
      { art: sky('#f2e2bd') + ground(400, 240) + seetha({ x: 30, y: 30, s: .62, arm: 'wave', mouth: 'open' }) + bujji({ x: 250, y: 100, s: .62, flip: true }),
        b: [{ who: 'సీత', te: 'నమస్కారం బుజ్జీ! ఎలా ఉన్నావు?', r: 'namaskāraṁ bujjī! elā unnāvu?', en: 'Hello Bujji! How are you?', x: 44, y: 4, w: 52 }] },
      { art: sky('#f2e2bd') + ground(400, 240) + seetha({ x: 30, y: 30, s: .62, mouth: 'smile' }) + bujji({ x: 250, y: 100, s: .62, flip: true, mouth: 'open', arm: 'up' }),
        b: [{ who: 'బుజ్జి', te: 'నేను బాగున్నాను. నువ్వు?', r: 'nēnu bāgunnānu. nuvvu?', en: "I'm fine. And you?", x: 46, y: 4, w: 48 }] },
      { art: sky() + ground(400, 240) + seetha({ x: 20, y: 30, s: .62, arm: 'point', mouth: 'open' }) + parrot({ x: 318, y: 96, s: .7, flip: true, talk: true }) + bujji({ x: 250, y: 120, s: .54, flip: true }),
        b: [{ who: 'సీత', te: 'నేనూ బాగున్నాను! రా, తెలుగు నేర్చుకుందాం.', r: 'nēnū bāgunnānu! rā, telugu nērcukundāṁ.', en: "I'm fine too! Come, let's learn Telugu.", x: 30, y: 2, w: 46 },
            { who: 'చిలకమ్మ', te: 'కీ కీ!', r: 'kī kī!', en: 'Squawk!', x: 78, y: 4, w: 20 }] },
    ],
  },
  {
    id: 'aksharalu', te: 'అ అమ్మ, ఆ ఆవు', en: 'A is for amma', level: 'First letters',
    lesson: '<b lang="te">అంటే</b> (aṇṭē) means "means" or "stands for". <b lang="te">ఇది</b> (idi) is "this". Try making your own: <span lang="te">క అంటే కప్ప!</span>',
    panels: [
      { art: wall() + seetha({ x: 10, y: 30, s: .62, arm: 'hold', mouth: 'open' }) + slate({ x: 130, y: 120, s: .9, letter: 'అ' }) + bujji({ x: 280, y: 110, s: .58, flip: true }),
        b: [{ who: 'సీత', te: 'ఇది "అ". అ అంటే అమ్మ.', r: 'idi "a". a aṇṭē amma.', en: 'This is "a". A is for amma (mother).', x: 40, y: 3, w: 56 }] },
      { art: wall() + slate({ x: 20, y: 40, s: .9, letter: 'ఆ' }) + cow(150, 130) + bujji({ x: 290, y: 90, s: .6, flip: true, mouth: 'open', arm: 'up' }),
        b: [{ who: 'బుజ్జి', te: 'ఆ... ఆవు!', r: 'ā... āvu!', en: 'Aa... cow!', x: 50, y: 4, w: 34 }] },
      { art: wall() + seetha({ x: 10, y: 30, s: .62, arm: 'point', mouth: 'open' }) + slate({ x: 150, y: 130, s: .9, letter: 'ఇ' }) + hut({ x: 280, y: 110, s: .8 }),
        b: [{ who: 'సీత', te: 'ఇ అంటే?', r: 'i aṇṭē?', en: 'And "i" is for?', x: 44, y: 4, w: 30 },
            { who: 'బుజ్జి', te: 'ఇల్లు!', r: 'illu!', en: 'House!', x: 72, y: 16, w: 24 }] },
      { art: wall('#f5e3bd') + slate({ x: 20, y: 140, s: .8, letter: 'ఈ' }) + fly(150, 120) + parrot({ x: 170, y: 100, s: .9, flip: true, talk: true }) + bujji({ x: 280, y: 90, s: .62, flip: true, mouth: 'open' }),
        b: [{ who: 'చిలకమ్మ', te: 'ఈ అంటే ఈగ! కీ కీ!', r: 'ī aṇṭē īga! kī kī!', en: '"ī" is for īga (fly)!', x: 3, y: 3, w: 44 },
            { who: 'బుజ్జి', te: 'చిలకమ్మ కూడా చదువుతోంది!', r: 'cilakamma kūḍā caduvutōndi!', en: 'Chilakamma is reading too!', x: 50, y: 3, w: 47 }] },
    ],
  },
  {
    id: 'kaaki', te: 'దాహం వేసిన కాకి', en: 'The thirsty crow', level: 'A folk tale',
    lesson: 'Story Telugu uses past forms ending in <b lang="te">-ింది</b> (-indi): <span lang="te">వేసింది</span> (put), <span lang="te">చూసింది</span> (saw), <span lang="te">తాగింది</span> (drank). The moral is a famous సామెత.',
    moral: { te: 'ఉపాయం ఉంటే అపాయం ఉండదు', r: 'upāyaṁ uṇṭē apāyaṁ uṇḍadu', en: 'Where there is a clever plan, there is no danger.' },
    panels: [
      { art: sky('#f6d9a0') + sun({ x: 330, y: 70, r: 34, hot: true }) + ground(400, 250, '#e0b56a') + crow({ x: 120, y: 120, s: 1.1 }) + flightLines(120, 150) + sweat(250, 140),
        b: [{ cap: true, te: 'ఒక రోజు ఎండ బాగా కాస్తోంది. ఒక కాకికి దాహం వేసింది.', r: 'oka rōju eṇḍa bāgā kāstōndi. oka kākiki dāhaṁ vēsindi.', en: 'One day the sun was blazing. A crow grew thirsty.', x: 2, y: 2, w: 66 }] },
      { art: sky('#f6d9a0') + sun({ x: 360, y: 40, r: 22, hot: true }) + ground(400, 250, '#e0b56a') + pot({ x: 270, y: 140, s: .9, water: .18 }) + crow({ x: 14, y: 176, s: .85, beak: 'open' }),
        b: [{ cap: true, te: 'కాకి ఒక కుండను చూసింది. నీళ్ళు అడుగున ఉన్నాయి.', r: 'kāki oka kuṇḍanu cūsindi. nīḷḷu aḍuguna unnāyi.', en: 'The crow saw a pot. The water was right at the bottom.', x: 2, y: 2, w: 62 },
            { who: 'కాకి', te: 'అయ్యో! అందడం లేదు.', r: 'ayyō! andaḍaṁ lēdu.', en: "Oh no! I can't reach it.", x: 33, y: 44, w: 32 }] },
      { art: sky('#f6d9a0') + ground(400, 250, '#e0b56a') + pot({ x: 270, y: 150, s: .85, water: .45 }) + crow({ x: 180, y: 70, s: .8, stone: true }) + stones({ x: 30, y: 262, n: 6 }),
        b: [{ cap: true, te: 'కాకి ఒక్కొక్క రాయి తెచ్చి కుండలో వేసింది.', r: 'kāki okkokka rāyi tecci kuṇḍalō vēsindi.', en: 'The crow brought stones one by one and dropped them in.', x: 2, y: 2, w: 44 }] },
      { art: sky('#d7e8ee') + ground(400, 250, '#e0b56a') + pot({ x: 260, y: 150, s: .85, water: .85 }) + crow({ x: 200, y: 79, s: .9, beak: 'open' }),
        b: [{ cap: true, te: 'నీళ్ళు పైకి వచ్చాయి. కాకి తృప్తిగా నీళ్ళు తాగింది!', r: 'nīḷḷu paiki vaccāyi. kāki tṛptigā nīḷḷu tāgindi!', en: 'The water rose up. The crow drank to its heart’s content!', x: 2, y: 2, w: 60 },
            { who: 'కాకి', te: 'ఆహా!', r: 'āhā!', en: 'Aha!', x: 30, y: 58, w: 18 }] },
    ],
  },
  {
    id: 'santha', te: 'సంతలో', en: 'At the market', level: 'Everyday talk',
    lesson: '<b lang="te">ఎంత?</b> (enta?) asks "how much?". <b lang="te">చాలా ఎక్కువ</b> (cālā ekkuva) is "too much". <b lang="te">తీసుకోండి</b> (tīsukōṇḍi) is a polite "please take".',
    panels: [
      { art: stall() + seetha({ x: 20, y: 40, s: .6, arm: 'point', mouth: 'open' }) + basket(200, 190) + bujji({ x: 306, y: 128, s: .56, flip: true }),
        b: [{ who: 'సీత', te: 'మామిడి పండ్లు ఎంత?', r: 'māmiḍi paṇḍlu enta?', en: 'How much are the mangoes?', x: 38, y: 18, w: 36 }] },
      { art: stall() + basket(60, 190) + bujji({ x: 250, y: 100, s: .62, flip: true, mouth: 'open', arm: 'up' }),
        b: [{ who: 'బుజ్జి', te: 'డజను వంద రూపాయలు, అక్కా.', r: 'ḍajanu vanda rūpāyalu, akkā.', en: 'A hundred rupees a dozen, sister.', x: 8, y: 18, w: 54 }] },
      { art: stall() + seetha({ x: 40, y: 40, s: .6, arm: 'wave', mouth: 'open' }) + basket(220, 190),
        b: [{ who: 'సీత', te: 'అయ్యో, చాలా ఎక్కువ! ఎనభై ఇవ్వనా?', r: 'ayyō, cālā ekkuva! enabhai ivvanā?', en: "Oh, that's too much! Shall I give eighty?", x: 46, y: 18, w: 50 }] },
      { art: stall() + seetha({ x: 10, y: 40, s: .6, arm: 'hold', mouth: 'smile' }) + basket(150, 200) + bujji({ x: 306, y: 128, s: .56, flip: true, mouth: 'open', arm: 'up' }),
        b: [{ who: 'బుజ్జి', te: 'సరే, తీసుకోండి!', r: 'sarē, tīsukōṇḍi!', en: 'Okay, take them!', x: 50, y: 18, w: 26 },
            { who: 'సీత', te: 'ధన్యవాదాలు!', r: 'dhanyavādālu!', en: 'Thank you!', x: 22, y: 50, w: 26 }] },
    ],
  },
];
