// Telugu content for Aksharam. Romanization follows ISO 15919 lightly (ā ī ū ē ō ṭ ḍ ṇ ḷ ś ṣ ṁ).
// Example words are everyday, standard Telugu. Poems are classical and in the public domain.

export const ACHULU = [
  { l: 'అ', r: 'a', say: 'a as in "about"', w: ['అమ్మ', 'amma', 'mother', '👩'] },
  { l: 'ఆ', r: 'ā', say: 'long a as in "father"', w: ['ఆవు', 'āvu', 'cow', '🐄'] },
  { l: 'ఇ', r: 'i', say: 'i as in "pin"', w: ['ఇల్లు', 'illu', 'house', '🏠'] },
  { l: 'ఈ', r: 'ī', say: 'ee as in "meet"', w: ['ఈగ', 'īga', 'housefly', '🪰'] },
  { l: 'ఉ', r: 'u', say: 'u as in "put"', w: ['ఉడుత', 'uḍuta', 'squirrel', '🐿️'] },
  { l: 'ఊ', r: 'ū', say: 'oo as in "moon"', w: ['ఊయల', 'ūyala', 'swing, cradle', '🪢'] },
  { l: 'ఋ', r: 'ṛ', say: '"ru", a vowel-like r', w: ['ఋషి', 'ṛṣi', 'sage', '🧘'] },
  { l: 'ౠ', r: 'ṝ', say: 'long "roo"; very rare', w: null },
  { l: 'ఎ', r: 'e', say: 'e as in "pet"', w: ['ఎలుక', 'eluka', 'mouse', '🐭'] },
  { l: 'ఏ', r: 'ē', say: 'long e as in "they"', w: ['ఏనుగు', 'ēnugu', 'elephant', '🐘'] },
  { l: 'ఐ', r: 'ai', say: 'ai as in "aisle"', w: ['ఐదు', 'aidu', 'five', '5️⃣'] },
  { l: 'ఒ', r: 'o', say: 'short o, quick "oh"', w: ['ఒంటె', 'oṇṭe', 'camel', '🐫'] },
  { l: 'ఓ', r: 'ō', say: 'long o as in "go"', w: ['ఓడ', 'ōḍa', 'ship', '🚢'] },
  { l: 'ఔ', r: 'au', say: 'au as in "loud"', w: ['ఔషధం', 'auṣadhaṁ', 'medicine', '💊'] },
  { l: 'అం', r: 'aṁ', say: 'a with a nasal "m/n" (sunna)', w: ['అంగడి', 'aṅgaḍi', 'shop', '🏪'] },
  { l: 'అః', r: 'aḥ', say: 'a with a soft breath "h" (visarga)', w: ['దుఃఖం', 'duḥkhaṁ', 'sorrow', '😢'] },
];

// Consonants in varga order. `w` = example word starting with (or featuring) the letter.
export const HALLULU = [
  { l: 'క', r: 'ka', g: 'k', w: ['కప్ప', 'kappa', 'frog', '🐸'] },
  { l: 'ఖ', r: 'kha', g: 'kh', w: ['ఖడ్గం', 'khaḍgaṁ', 'sword', '🗡️'] },
  { l: 'గ', r: 'ga', g: 'g', w: ['గడియారం', 'gaḍiyāraṁ', 'clock', '🕰️'] },
  { l: 'ఘ', r: 'gha', g: 'gh', w: ['ఘంట', 'ghaṇṭa', 'bell', '🔔'] },
  { l: 'ఙ', r: 'ṅa', g: 'ṅ', w: ['వాఙ్మయం', 'vāṅmayaṁ', 'literature', '📚'], rare: true },
  { l: 'చ', r: 'ca', g: 'c', say: '"cha" as in "chair"', w: ['చిలుక', 'ciluka', 'parrot', '🦜'] },
  { l: 'ఛ', r: 'cha', g: 'ch', say: 'breathy "chha"', w: ['ఛత్రం', 'chatraṁ', 'umbrella', '☂️'] },
  { l: 'జ', r: 'ja', g: 'j', w: ['జడ', 'jaḍa', 'braid', '👧'] },
  { l: 'ఝ', r: 'jha', g: 'jh', w: ['ఝరి', 'jhari', 'waterfall', '🏞️'] },
  { l: 'ఞ', r: 'ña', g: 'ñ', w: ['జ్ఞానం', 'jñānaṁ', 'knowledge', '💡'], rare: true },
  { l: 'ట', r: 'ṭa', g: 'ṭ', say: 'hard "t", tongue curled back', w: ['టమాట', 'ṭamāṭa', 'tomato', '🍅'] },
  { l: 'ఠ', r: 'ṭha', g: 'ṭh', w: ['ఠీవి', 'ṭhīvi', 'grandeur', '👑'] },
  { l: 'డ', r: 'ḍa', g: 'ḍ', say: 'hard "d", tongue curled back', w: ['డబ్బు', 'ḍabbu', 'money', '💰'] },
  { l: 'ఢ', r: 'ḍha', g: 'ḍh', w: ['ఢంకా', 'ḍhaṅkā', 'kettledrum', '🥁'] },
  { l: 'ణ', r: 'ṇa', g: 'ṇ', w: ['బాణం', 'bāṇaṁ', 'arrow', '🏹'] },
  { l: 'త', r: 'ta', g: 't', say: 'soft "t", tongue on teeth', w: ['తల', 'tala', 'head', '🙂'] },
  { l: 'థ', r: 'tha', g: 'th', w: ['రథం', 'rathaṁ', 'chariot', '🛕'] },
  { l: 'ద', r: 'da', g: 'd', say: 'soft "d", tongue on teeth', w: ['దీపం', 'dīpaṁ', 'oil lamp', '🪔'] },
  { l: 'ధ', r: 'dha', g: 'dh', w: ['ధనుస్సు', 'dhanussu', 'bow', '🏹'] },
  { l: 'న', r: 'na', g: 'n', w: ['నెమలి', 'nemali', 'peacock', '🦚'] },
  { l: 'ప', r: 'pa', g: 'p', w: ['పడవ', 'paḍava', 'boat', '⛵'] },
  { l: 'ఫ', r: 'pha', g: 'ph', w: ['ఫలం', 'phalaṁ', 'fruit', '🍎'] },
  { l: 'బ', r: 'ba', g: 'b', w: ['బల్ల', 'balla', 'table, bench', '🪑'] },
  { l: 'భ', r: 'bha', g: 'bh', w: ['భవనం', 'bhavanaṁ', 'building', '🏛️'] },
  { l: 'మ', r: 'ma', g: 'm', w: ['మామిడి', 'māmiḍi', 'mango', '🥭'] },
  { l: 'య', r: 'ya', g: 'y', w: ['యంత్రం', 'yantraṁ', 'machine', '⚙️'] },
  { l: 'ర', r: 'ra', g: 'r', w: ['రైలు', 'railu', 'train', '🚆'] },
  { l: 'ల', r: 'la', g: 'l', w: ['లడ్డు', 'laḍḍu', 'laddu (sweet)', '🟠'] },
  { l: 'వ', r: 'va', g: 'v', w: ['వల', 'vala', 'net', '🥅'] },
  { l: 'శ', r: 'śa', g: 'ś', say: '"sha" as in "shut"', w: ['శంఖం', 'śaṅkhaṁ', 'conch', '🐚'] },
  { l: 'ష', r: 'ṣa', g: 'ṣ', say: '"sha", tongue curled back', w: ['భాష', 'bhāṣa', 'language', '🗣️'] },
  { l: 'స', r: 'sa', g: 's', w: ['సబ్బు', 'sabbu', 'soap', '🧼'] },
  { l: 'హ', r: 'ha', g: 'h', w: ['హంస', 'haṁsa', 'swan', '🦢'] },
  { l: 'ళ', r: 'ḷa', g: 'ḷ', say: '"la" with the tongue curled back', w: ['తాళం', 'tāḷaṁ', 'lock', '🔒'] },
  { l: 'క్ష', r: 'kṣa', g: 'kṣ', say: '"ksha", క + ష joined', w: ['పక్షి', 'pakṣi', 'bird', '🐦'] },
  { l: 'ఱ', r: 'ṟa', g: 'ṟ', say: 'old rolled "ra" (bandi ra)', w: ['గుఱ్ఱం', 'guṟṟaṁ', 'horse (old spelling)', '🐎'], rare: true },
];

// Vowel signs (gunintham marks): [sign, vowel letter, roman ending, Telugu name]
export const MARKS = [
  ['', 'అ', 'a', 'తలకట్టు'],
  ['ా', 'ఆ', 'ā', 'దీర్ఘం'],
  ['ి', 'ఇ', 'i', 'గుడి'],
  ['ీ', 'ఈ', 'ī', 'గుడి దీర్ఘం'],
  ['ు', 'ఉ', 'u', 'కొమ్ము'],
  ['ూ', 'ఊ', 'ū', 'కొమ్ము దీర్ఘం'],
  ['ృ', 'ఋ', 'ṛ', 'వట్రసుడి'],
  ['ౄ', 'ౠ', 'ṝ', 'వట్రసుడి దీర్ఘం'],
  ['ె', 'ఎ', 'e', 'ఎత్వం'],
  ['ే', 'ఏ', 'ē', 'ఏత్వం'],
  ['ై', 'ఐ', 'ai', 'ఐత్వం'],
  ['ొ', 'ఒ', 'o', 'ఒత్వం'],
  ['ో', 'ఓ', 'ō', 'ఓత్వం'],
  ['ౌ', 'ఔ', 'au', 'ఔత్వం'],
  ['ం', 'అం', 'aṁ', 'సున్నా'],
  ['ః', 'అః', 'aḥ', 'విసర్గ'],
];

// Words that show each consonant's gunintham in use: key = consonant, list of [word, roman, meaning]
export const GUNINTHAM_WORDS = {
  'క': [['కాకి', 'kāki', 'crow'], ['కిటికీ', 'kiṭikī', 'window'], ['కుక్క', 'kukka', 'dog'], ['కూర', 'kūra', 'curry'], ['కేక', 'kēka', 'shout'], ['కోతి', 'kōti', 'monkey']],
  'గ': [['గాలి', 'gāli', 'wind'], ['గుడి', 'guḍi', 'temple'], ['గూడు', 'gūḍu', 'nest'], ['గేదె', 'gēde', 'buffalo'], ['గొడుగు', 'goḍugu', 'umbrella']],
  'చ': [['చాప', 'cāpa', 'mat'], ['చిలుక', 'ciluka', 'parrot'], ['చీమ', 'cīma', 'ant'], ['చెట్టు', 'ceṭṭu', 'tree'], ['చేప', 'cēpa', 'fish'], ['చొక్కా', 'cokkā', 'shirt']],
  'జ': [['జాడీ', 'jāḍī', 'jar'], ['జింక', 'jiṅka', 'deer'], ['జీవి', 'jīvi', 'living being'], ['జుట్టు', 'juṭṭu', 'hair'], ['జెండా', 'jeṇḍā', 'flag']],
  'ట': [['టపా', 'ṭapā', 'post, mail'], ['టికెట్టు', 'ṭikeṭṭu', 'ticket'], ['టోపీ', 'ṭōpī', 'cap']],
  'డ': [['డబ్బా', 'ḍabbā', 'tin box'], ['డొంక', 'ḍoṅka', 'lane'], ['డోలు', 'ḍōlu', 'drum']],
  'త': [['తాత', 'tāta', 'grandfather'], ['తిండి', 'tiṇḍi', 'food'], ['తీగ', 'tīga', 'creeper, wire'], ['తులసి', 'tulasi', 'holy basil'], ['తెలుపు', 'telupu', 'white'], ['తేనె', 'tēne', 'honey'], ['తోట', 'tōṭa', 'garden']],
  'ద': [['దారం', 'dāraṁ', 'thread'], ['దిండు', 'diṇḍu', 'pillow'], ['దీపం', 'dīpaṁ', 'lamp'], ['దుప్పటి', 'duppaṭi', 'blanket'], ['దూడ', 'dūḍa', 'calf'], ['దోసె', 'dōse', 'dosa']],
  'న': [['నాన్న', 'nānna', 'father'], ['నిప్పు', 'nippu', 'fire'], ['నీళ్ళు', 'nīḷḷu', 'water'], ['నువ్వు', 'nuvvu', 'you'], ['నెమలి', 'nemali', 'peacock'], ['నోరు', 'nōru', 'mouth']],
  'ప': [['పాలు', 'pālu', 'milk'], ['పిల్లి', 'pilli', 'cat'], ['పీత', 'pīta', 'crab'], ['పులి', 'puli', 'tiger'], ['పూవు', 'pūvu', 'flower'], ['పెరుగు', 'perugu', 'curd'], ['పైసా', 'paisā', 'paisa'], ['పొలం', 'polaṁ', 'field']],
  'బ': [['బాతు', 'bātu', 'duck'], ['బిందె', 'binde', 'water pot'], ['బీరువా', 'bīruvā', 'cupboard'], ['బొమ్మ', 'bomma', 'doll, picture'], ['బోను', 'bōnu', 'cage']],
  'మ': [['మామిడి', 'māmiḍi', 'mango'], ['మిరప', 'mirapa', 'chilli'], ['మీసం', 'mīsaṁ', 'moustache'], ['ముక్కు', 'mukku', 'nose'], ['మేక', 'mēka', 'goat'], ['మొక్క', 'mokka', 'plant'], ['మౌనం', 'maunaṁ', 'silence']],
  'ర': [['రాయి', 'rāyi', 'stone'], ['రుచి', 'ruci', 'taste'], ['రెక్క', 'rekka', 'wing'], ['రైతు', 'raitu', 'farmer'], ['రొట్టె', 'roṭṭe', 'bread'], ['రోజు', 'rōju', 'day']],
  'ల': [['లావు', 'lāvu', 'fat, thick'], ['లేడి', 'lēḍi', 'deer'], ['లోపల', 'lōpala', 'inside']],
  'వ': [['వాన', 'vāna', 'rain'], ['వీణ', 'vīṇa', 'veena'], ['వేలు', 'vēlu', 'finger'], ['వెన్న', 'venna', 'butter']],
  'స': [['సాంబారు', 'sāmbāru', 'sambar'], ['సింహం', 'siṁhaṁ', 'lion'], ['సీత', 'sīta', 'Sita'], ['సూర్యుడు', 'sūryuḍu', 'sun'], ['సేమ్యా', 'sēmyā', 'vermicelli'], ['సొరకాయ', 'sorakāya', 'bottle gourd']],
  'హ': [['హారం', 'hāraṁ', 'necklace'], ['హృదయం', 'hṛdayaṁ', 'heart'], ['హోలీ', 'hōlī', 'Holi']],
};

// Vattulu (conjunct forms). [word, roman, meaning, the conjunct inside it, note]
export const VATTULU = [
  ['అక్క', 'akka', 'elder sister', 'క్క', 'క + ్ + క: the same letter doubled (ద్విత్వం)'],
  ['అమ్మ', 'amma', 'mother', 'మ్మ', 'మ doubled'],
  ['అన్న', 'anna', 'elder brother', 'న్న', 'న doubled'],
  ['అత్త', 'atta', 'aunt', 'త్త', 'త doubled'],
  ['పెద్ద', 'pedda', 'big', 'ద్ద', 'ద doubled'],
  ['పప్పు', 'pappu', 'lentils', 'ప్ప', 'ప doubled'],
  ['పచ్చ', 'pacca', 'green', 'చ్చ', 'చ doubled'],
  ['పట్టు', 'paṭṭu', 'silk', 'ట్ట', 'ట doubled'],
  ['గడ్డం', 'gaḍḍaṁ', 'beard', 'డ్డ', 'డ doubled'],
  ['సిగ్గు', 'siggu', 'shyness', 'గ్గ', 'గ doubled'],
  ['మజ్జిగ', 'majjiga', 'buttermilk', 'జ్జ', 'జ doubled'],
  ['సబ్బు', 'sabbu', 'soap', 'బ్బ', 'బ doubled'],
  ['అయ్య', 'ayya', 'sir, father', 'య్య', 'య doubled'],
  ['పిల్లి', 'pilli', 'cat', 'ల్ల', 'ల doubled'],
  ['నవ్వు', 'navvu', 'laugh', 'వ్వ', 'వ doubled'],
  ['కళ్ళు', 'kaḷḷu', 'eyes', 'ళ్ళ', 'ళ doubled'],
  ['ప్రేమ', 'prēma', 'love', 'ప్ర', 'ప + ర: ర-వత్తు, two different letters (సంయుక్తం)'],
  ['గ్రామం', 'grāmaṁ', 'village', 'గ్ర', 'గ + ర-వత్తు'],
  ['రాత్రి', 'rātri', 'night', 'త్ర', 'త + ర-వత్తు'],
  ['నిద్ర', 'nidra', 'sleep', 'ద్ర', 'ద + ర-వత్తు'],
  ['విద్య', 'vidya', 'education', 'ద్య', 'ద + య-వత్తు'],
  ['స్వరం', 'svaraṁ', 'musical note', 'స్వ', 'స + వ-వత్తు'],
  ['పుస్తకం', 'pustakaṁ', 'book', 'స్త', 'స + త-వత్తు'],
  ['కష్టం', 'kaṣṭaṁ', 'hardship', 'ష్ట', 'ష + ట-వత్తు'],
  ['స్నానం', 'snānaṁ', 'bath', 'స్న', 'స + న-వత్తు'],
  ['పక్షి', 'pakṣi', 'bird', 'క్ష', 'క + ష-వత్తు, its own letter క్ష'],
  ['జ్ఞానం', 'jñānaṁ', 'knowledge', 'జ్ఞ', 'జ + ఞ-వత్తు'],
  ['కృష్ణ', 'kṛṣṇa', 'Krishna', 'ష్ణ', 'ష + ణ-వత్తు, and క has ృ'],
  ['వార్త', 'vārta', 'news', 'ర్త', 'ర్ + త: ర sits first, త goes under'],
  ['శ్వాస', 'śvāsa', 'breath', 'శ్వ', 'శ + వ-వత్తు'],
];

export const WORD_GROUPS = [
  { id: 'family', te: 'కుటుంబం', en: 'Family', words: [
    ['అమ్మ', 'amma', 'mother', '👩'], ['నాన్న', 'nānna', 'father', '👨'], ['అక్క', 'akka', 'elder sister', '👧'], ['అన్న', 'anna', 'elder brother', '👦'],
    ['చెల్లి', 'celli', 'younger sister', '👧'], ['తమ్ముడు', 'tammuḍu', 'younger brother', '👦'], ['తాత', 'tāta', 'grandfather', '👴'], ['అమ్మమ్మ', 'ammamma', "grandmother (mother's mother)", '👵'], ['నానమ్మ', 'nānamma', "grandmother (father's mother)", '👵'] ] },
  { id: 'animals', te: 'జంతువులు', en: 'Animals', words: [
    ['ఆవు', 'āvu', 'cow', '🐄'], ['కుక్క', 'kukka', 'dog', '🐕'], ['పిల్లి', 'pilli', 'cat', '🐈'], ['ఏనుగు', 'ēnugu', 'elephant', '🐘'], ['కోతి', 'kōti', 'monkey', '🐒'],
    ['పులి', 'puli', 'tiger', '🐅'], ['సింహం', 'siṁhaṁ', 'lion', '🦁'], ['పాము', 'pāmu', 'snake', '🐍'], ['చేప', 'cēpa', 'fish', '🐟'], ['కాకి', 'kāki', 'crow', '🐦‍⬛'], ['చిలుక', 'ciluka', 'parrot', '🦜'], ['మేక', 'mēka', 'goat', '🐐'] ] },
  { id: 'food', te: 'ఆహారం', en: 'Food', words: [
    ['అన్నం', 'annaṁ', 'cooked rice', '🍚'], ['పప్పు', 'pappu', 'dal, lentils', '🥣'], ['పెరుగు', 'perugu', 'curd', '🥛'], ['పాలు', 'pālu', 'milk', '🥛'], ['నీళ్ళు', 'nīḷḷu', 'water', '💧'],
    ['మామిడి పండు', 'māmiḍi paṇḍu', 'mango', '🥭'], ['అరటి పండు', 'araṭi paṇḍu', 'banana', '🍌'], ['దోసె', 'dōse', 'dosa', '🥞'], ['తేనె', 'tēne', 'honey', '🍯'], ['ఉప్పు', 'uppu', 'salt', '🧂'] ] },
  { id: 'body', te: 'శరీరం', en: 'Body', words: [
    ['తల', 'tala', 'head', '🙂'], ['కన్ను', 'kannu', 'eye', '👁️'], ['ముక్కు', 'mukku', 'nose', '👃'], ['నోరు', 'nōru', 'mouth', '👄'], ['చెవి', 'cevi', 'ear', '👂'],
    ['చెయ్యి', 'ceyyi', 'hand', '✋'], ['కాలు', 'kālu', 'leg', '🦵'], ['జుట్టు', 'juṭṭu', 'hair', '💇'] ] },
  { id: 'nature', te: 'ప్రకృతి', en: 'Nature', words: [
    ['సూర్యుడు', 'sūryuḍu', 'sun', '☀️'], ['చంద్రుడు', 'candruḍu', 'moon', '🌙'], ['నక్షత్రం', 'nakṣatraṁ', 'star', '⭐'], ['చెట్టు', 'ceṭṭu', 'tree', '🌳'], ['పువ్వు', 'puvvu', 'flower', '🌸'],
    ['వాన', 'vāna', 'rain', '🌧️'], ['నది', 'nadi', 'river', '🏞️'], ['కొండ', 'koṇḍa', 'hill', '⛰️'], ['సముద్రం', 'samudraṁ', 'sea', '🌊'] ] },
  { id: 'colours', te: 'రంగులు', en: 'Colours', words: [
    ['ఎరుపు', 'erupu', 'red', '🟥'], ['పసుపు', 'pasupu', 'yellow (also turmeric)', '🟨'], ['ఆకుపచ్చ', 'ākupacca', 'green', '🟩'], ['నీలం', 'nīlaṁ', 'blue', '🟦'], ['తెలుపు', 'telupu', 'white', '⬜'], ['నలుపు', 'nalupu', 'black', '⬛'] ] },
  { id: 'numbers', te: 'అంకెలు', en: 'Numbers', words: [
    ['ఒకటి', 'okaṭi', 'one · ౧', '1️⃣'], ['రెండు', 'reṇḍu', 'two · ౨', '2️⃣'], ['మూడు', 'mūḍu', 'three · ౩', '3️⃣'], ['నాలుగు', 'nālugu', 'four · ౪', '4️⃣'], ['ఐదు', 'aidu', 'five · ౫', '5️⃣'],
    ['ఆరు', 'āru', 'six · ౬', '6️⃣'], ['ఏడు', 'ēḍu', 'seven · ౭', '7️⃣'], ['ఎనిమిది', 'enimidi', 'eight · ౮', '8️⃣'], ['తొమ్మిది', 'tommidi', 'nine · ౯', '9️⃣'], ['పది', 'padi', 'ten · ౧౦', '🔟'] ] },
];

// Everyday spoken phrases for the speaking practice.
export const PHRASES = [
  ['నమస్కారం', 'namaskāraṁ', 'Hello (respectful greeting)'],
  ['మీరు ఎలా ఉన్నారు?', 'mīru elā unnāru?', 'How are you? (respectful)'],
  ['నేను బాగున్నాను', 'nēnu bāgunnānu', 'I am fine'],
  ['మీ పేరు ఏమిటి?', 'mī pēru ēmiṭi?', 'What is your name?'],
  ['నా పేరు సీత', 'nā pēru sīta', 'My name is Sita'],
  ['ధన్యవాదాలు', 'dhanyavādālu', 'Thank you'],
  ['అవును', 'avunu', 'Yes'],
  ['కాదు', 'kādu', 'No (it is not)'],
  ['సరే', 'sarē', 'Okay'],
  ['భోజనం చేశారా?', 'bhōjanaṁ cēśārā?', 'Have you eaten? (a warm greeting)'],
  ['నాకు తెలుగు కొంచెం వచ్చు', 'nāku telugu koñcem vaccu', 'I know a little Telugu'],
  ['మళ్ళీ చెప్పండి', 'maḷḷī ceppaṇḍi', 'Please say it again'],
  ['ఇది ఎంత?', 'idi enta?', 'How much is this?'],
  ['నీళ్ళు కావాలి', 'nīḷḷu kāvāli', 'I need water'],
  ['ఎక్కడ ఉంది?', 'ekkaḍa undi?', 'Where is it?'],
  ['వెళ్ళొస్తాను', 'veḷḷostānu', 'Goodbye (lit. I will go and come back)'],
];

// A spoken conversation with Chilakamma the parrot. `ok` = words that count as a right answer.
export const DIALOGUE = [
  { q: 'నమస్కారం!', qr: 'namaskāraṁ!', qe: 'Hello!', a: ['నమస్కారం'], ar: 'namaskāraṁ', ae: 'Hello' },
  { q: 'మీ పేరు ఏమిటి?', qr: 'mī pēru ēmiṭi?', qe: 'What is your name?', a: ['నా పేరు', 'పేరు'], ar: 'nā pēru ___', ae: 'My name is ___' },
  { q: 'మీరు ఎలా ఉన్నారు?', qr: 'mīru elā unnāru?', qe: 'How are you?', a: ['బాగున్నాను', 'బాగున్నా', 'బాగానే'], ar: 'nēnu bāgunnānu', ae: 'I am fine' },
  { q: 'భోజనం చేశారా?', qr: 'bhōjanaṁ cēśārā?', qe: 'Have you eaten?', a: ['చేశాను', 'చేసాను', 'అయింది', 'అవును', 'లేదు', 'ఇంకా'], ar: 'cēśānu / inkā lēdu', ae: 'I have eaten / not yet' },
  { q: 'మీకు తెలుగు వచ్చా?', qr: 'mīku telugu vaccā?', qe: 'Do you know Telugu?', a: ['వచ్చు', 'కొంచెం', 'నేర్చుకుంటున్నాను'], ar: 'koñcem vaccu', ae: 'A little' },
  { q: 'మీకు ఏ పండు ఇష్టం?', qr: 'mīku ē paṇḍu iṣṭaṁ?', qe: 'Which fruit do you like?', a: ['మామిడి', 'అరటి', 'ద్రాక్ష', 'జామ', 'పండు', 'ఇష్టం'], ar: 'nāku māmiḍi paṇḍu iṣṭaṁ', ae: 'I like mango' },
  { q: 'సరే, వెళ్ళొస్తాను!', qr: 'sarē, veḷḷostānu!', qe: 'Okay, I will be off!', a: ['వెళ్ళిరండి', 'వెళ్ళి రండి', 'సరే', 'మళ్ళీ', 'వెళ్ళొస్తాను', 'బై'], ar: 'sarē, veḷḷiraṇḍi', ae: 'Okay, go well (and come back)' },
];

// Padyalu: classical verses, public domain.
export const PADYALU = [
  { poet: 'వేమన', poetEn: 'Vemana', src: 'Vemana Shatakam (17th–18th c.)', lines: [
    'అనగ ననగ రాగ మతిశయిల్లుచు నుండు',
    'తినగ తినగ వేము తియ్యనుండు',
    'సాధనమున పనులు సమకూరు ధరలోన',
    'విశ్వదాభిరామ వినుర వేమ'],
    roman: ['anaga nanaga rāga matiśayillucu nuṇḍu', 'tinaga tinaga vēmu tiyyanuṇḍu', 'sādhanamuna panulu samakūru dharalōna', 'viśvadābhirāma vinura vēma'],
    meaning: 'Sing a raga again and again and it grows ever richer; eat neem again and again and even it turns sweet. In this world, work gets done through practice. Listen, Vema.',
    note: 'The perfect verse for a learner: practice makes it sweet.' },
  { poet: 'వేమన', poetEn: 'Vemana', src: 'Vemana Shatakam', lines: [
    'ఉప్పు కప్పురంబు నొక్కపోలికనుండు',
    'చూడ చూడ రుచుల జాడ వేరు',
    'పురుషులందు పుణ్య పురుషులు వేరయా',
    'విశ్వదాభిరామ వినుర వేమ'],
    roman: ['uppu kappurambu nokkapōlikanuṇḍu', 'cūḍa cūḍa rucula jāḍa vēru', 'puruṣulandu puṇya puruṣulu vērayā', 'viśvadābhirāma vinura vēma'],
    meaning: 'Salt and camphor look alike, but taste them and they are worlds apart. So too, among people, the truly good stand apart. Listen, Vema.' },
  { poet: 'వేమన', poetEn: 'Vemana', src: 'Vemana Shatakam', lines: [
    'అల్పుడెపుడు పల్కు నాడంబరముగాను',
    'సజ్జనుండు పల్కు చల్లగాను',
    'కంచు మ్రోగునట్లు కనకంబు మ్రోగునా',
    'విశ్వదాభిరామ వినుర వేమ'],
    roman: ['alpuḍepuḍu palku nāḍambaramugānu', 'sajjanuṇḍu palku callagānu', 'kañcu mrōgunaṭlu kanakambu mrōgunā', 'viśvadābhirāma vinura vēma'],
    meaning: 'A small-minded person always speaks with show; a good person speaks gently. Bronze clangs loudly, but does gold? Listen, Vema.' },
  { poet: 'వేమన', poetEn: 'Vemana', src: 'Vemana Shatakam', lines: [
    'చెప్పులోన రాయి చెవిలోన జోరీగ',
    'కంటిలోన నలుసు కాలి ముల్లు',
    'ఇంటిలోన పోరు నింతింత గాదయా',
    'విశ్వదాభిరామ వినుర వేమ'],
    roman: ['ceppulōna rāyi cevilōna jōrīga', 'kaṇṭilōna nalusu kāli mullu', 'iṇṭilōna pōru nintinta gādayā', 'viśvadābhirāma vinura vēma'],
    meaning: 'A pebble in the sandal, a fly buzzing in the ear, a speck in the eye, a thorn in the foot: none is as bad as a quarrel at home. Listen, Vema.' },
  { poet: 'వేమన', poetEn: 'Vemana', src: 'Vemana Shatakam', lines: [
    'ఆత్మశుద్ధి లేని యాచారమదియేల',
    'భాండశుద్ధి లేని పాకమేల',
    'చిత్తశుద్ధి లేని శివపూజలేలరా',
    'విశ్వదాభిరామ వినుర వేమ'],
    roman: ['ātmaśuddhi lēni yācāramadiyēla', 'bhāṇḍaśuddhi lēni pākamēla', 'cittaśuddhi lēni śivapūjalēlarā', 'viśvadābhirāma vinura vēma'],
    meaning: 'What use is ritual without a pure self, or cooking in an unclean pot? What use is worship without a pure heart? Listen, Vema.' },
  { poet: 'బద్దెన', poetEn: 'Baddena', src: 'Sumati Shatakam (13th c.)', lines: [
    'ఎప్పుడు సంపద కలిగిన',
    'నప్పుడె బంధువులు వత్తు రది యెట్లన్నన్',
    'దెప్పలుగ జెఱువు నిండిన',
    'గప్పలు పదివేలు చేరు గదరా సుమతీ'],
    roman: ['eppuḍu sampada kaligina', 'nappuḍe bandhuvulu vattu radi yeṭlannan', 'deppaluga jeṟuvu niṇḍina', 'gappalu padivēlu cēru gadarā sumatī'],
    meaning: 'The moment you have wealth, relatives come crowding, just as ten thousand frogs gather when a lake fills to the brim. Know this, wise one.' },
  { poet: 'గురజాడ అప్పారావు', poetEn: 'Gurajada Apparao', src: 'దేశభక్తి (1910), opening', lines: [
    'దేశమును ప్రేమించుమన్నా',
    'మంచి యన్నది పెంచుమన్నా',
    'వట్టి మాటలు కట్టిపెట్టోయ్',
    'గట్టి మేల్ తలపెట్టవోయ్'],
    roman: ['dēśamunu prēmiñcumannā', 'mañci yannadi pencumannā', 'vaṭṭi māṭalu kaṭṭipeṭṭōy', 'gaṭṭi mēl talapeṭṭavōy'],
    meaning: 'Love your land, brother; grow whatever is good. Put away empty words, and set your mind to real, solid good.' },
  { poet: 'జానపదం', poetEn: 'Folk lullaby', src: 'traditional', lines: [
    'చందమామ రావే',
    'జాబిల్లి రావే',
    'కొండెక్కి రావే',
    'గోగుపూలు తేవే'],
    roman: ['candamāma rāvē', 'jābilli rāvē', 'koṇḍekki rāvē', 'gōgupūlu tēvē'],
    meaning: 'Come, uncle moon; come, dear moon; climb over the hill and come, and bring gogu flowers. (Sung to children at mealtime under the moon.)' },
];

// Samethalu (proverbs): [Telugu, roman, literal, meaning]
export const SAMETHALU = [
  ['ఆలస్యం అమృతం విషం', 'ālasyaṁ amṛtaṁ viṣaṁ', 'Delay turns nectar into poison.', 'Act in time; a good thing done late can do harm.'],
  ['అనగ అనగ రాగం, తినగ తినగ రోగం', 'anaga anaga rāgaṁ, tinaga tinaga rōgaṁ', 'Sing and sing: a raga. Eat and eat: a disease.', 'Practice perfects, but excess harms.'],
  ['కోటి విద్యలు కూటి కొరకే', 'kōṭi vidyalu kūṭi korakē', 'A crore of skills, all for a meal.', 'All learning ultimately serves to earn a living.'],
  ['అందని ద్రాక్ష పుల్లన', 'andani drākṣa pullana', 'Grapes out of reach are sour.', 'We belittle what we cannot get.'],
  ['ఇంట గెలిచి రచ్చ గెలువు', 'iṇṭa gelici racca geluvu', 'Win at home, then win in public.', 'Set your own house in order before taking on the world.'],
  ['చెరపకురా చెడేవు', 'cerapakurā ceḍēvu', "Don't spoil others; you'll be spoiled.", 'Harm you do to others comes back to you.'],
  ['అడగందే అమ్మైనా అన్నం పెట్టదు', 'aḍagandē ammainā annaṁ peṭṭadu', "Even mother won't serve rice unless you ask.", 'Speak up for what you need.'],
  ['ఆరోగ్యమే మహాభాగ్యం', 'ārōgyamē mahābhāgyaṁ', 'Health itself is the great fortune.', 'Health is wealth.'],
  ['ఏ ఎండకా గొడుగు', 'ē eṇḍakā goḍugu', 'An umbrella for each sun.', 'Someone who changes sides to suit the moment.'],
  ['కాకి పిల్ల కాకికి ముద్దు', 'kāki pilla kākiki muddu', "A crow's chick is darling to the crow.", 'Every parent thinks their child is the most beautiful.'],
  ['మొక్కై వంగనిది మానై వంగునా', 'mokkai vaṅganidi mānai vaṅgunā', 'What did not bend as a sapling, will it bend as a tree?', 'Habits must be shaped young.'],
  ['పిట్ట కొంచెం కూత ఘనం', 'piṭṭa koñcem kūta ghanaṁ', 'Small bird, mighty song.', 'Someone small who makes a big noise (or does big things).'],
  ['రొట్టె విరిగి నేతిలో పడ్డట్టు', 'roṭṭe virigi nētilō paḍḍaṭṭu', 'Like bread breaking and falling into ghee.', 'A mishap that turns into a stroke of luck.'],
  ['గోరుచుట్టు మీద రోకలి పోటు', 'gōrucuṭṭu mīda rōkali pōṭu', 'A pestle blow on a sore finger.', 'Adding insult to injury.'],
  ['చేతులు కాలాక ఆకులు పట్టుకున్నట్టు', 'cētulu kālāka ākulu paṭṭukunnaṭṭu', 'Grabbing leaves after the hands are burnt.', 'Taking precautions too late.'],
  ['పెరుగుట విరుగుట కొరకే', 'peruguṭa viruguṭa korakē', 'Rising is only for breaking.', 'Pride comes before a fall.'],
  ['నిజం నిప్పు లాంటిది', 'nijaṁ nippu lāṇṭidi', 'Truth is like fire.', 'The truth cannot be hidden for long.'],
  ['అన్నీ ఉన్న విస్తరి అణిగిమణిగి ఉంటుంది', 'annī unna vistari aṇigimaṇigi uṇṭundi', 'The leaf-plate that holds everything lies low.', 'The truly accomplished are humble.'],
  ['ఉట్టికి ఎగరలేనమ్మ స్వర్గానికి ఎగిరిందట', 'uṭṭiki egaralēnamma svargāniki egirindaṭa', "She who couldn't jump to the hanging pot leapt to heaven, they say.", 'Mocking big claims from someone who fails at small things.'],
  ['నవ్వు నాలుగు విధాల చేటు', 'navvu nālugu vidhāla cēṭu', 'Laughter is ruin in four ways.', 'Careless mockery brings trouble.'],
];
