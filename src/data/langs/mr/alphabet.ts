import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Marathi (Devanagari) alphabet — वर्णमाला as taught in Maharashtra:
// 12 + 2 vowels (ॲ, ऑ included), consonants ending with ळ क्ष ज्ञ. Single-letter
// romanizations are curated, not auto-transliterated. Example-word romanizations
// follow Marathi pronunciation (final inherent "a" dropped: कमळ = kamaḷ).
// Ids follow the shared scheme (v-a, c-ka, mod-anusvara, conj-tra) — do not rename.
export const ALPHABET: AlphabetData = {
    // स्वर — vowels
    vowels: [
        { id: "v-a", native: "अ", sign: "", iso: "a", phonetic: "a", example: { native: "अननस", iso: "ananas", phonetic: "ananas", english: "pineapple" } },
        { id: "v-aa", native: "आ", sign: "ा", iso: "ā", phonetic: "aa", example: { native: "आई", iso: "āī", phonetic: "aaee", english: "mother" } },
        { id: "v-i", native: "इ", sign: "ि", iso: "i", phonetic: "i", example: { native: "इमारत", iso: "imārat", phonetic: "imaarat", english: "building" } },
        { id: "v-ii", native: "ई", sign: "ी", iso: "ī", phonetic: "ee", example: { native: "ईश्वर", iso: "īśvar", phonetic: "eeshvar", english: "God" } },
        { id: "v-u", native: "उ", sign: "ु", iso: "u", phonetic: "u", example: { native: "उंदीर", iso: "uṁdīr", phonetic: "undeer", english: "mouse" } },
        { id: "v-uu", native: "ऊ", sign: "ू", iso: "ū", phonetic: "oo", example: { native: "ऊस", iso: "ūs", phonetic: "oos", english: "sugarcane" } },
        { id: "v-ru", native: "ऋ", sign: "ृ", iso: "r̥", phonetic: "ru", example: { native: "ऋषी", iso: "r̥ṣī", phonetic: "rushee", english: "sage" } },
        { id: "v-e", native: "ए", sign: "े", iso: "e", phonetic: "e", example: { native: "एक", iso: "ek", phonetic: "ek", english: "one" } },
        { id: "v-ai", native: "ऐ", sign: "ै", iso: "ai", phonetic: "ai", example: { native: "ऐरण", iso: "airaṇ", phonetic: "airan", english: "anvil" } },
        { id: "v-o", native: "ओ", sign: "ो", iso: "o", phonetic: "o", example: { native: "ओठ", iso: "oṭh", phonetic: "oth", english: "lip" } },
        { id: "v-au", native: "औ", sign: "ौ", iso: "au", phonetic: "au", example: { native: "औषध", iso: "auṣadh", phonetic: "aushadh", english: "medicine" } },
        // Marathi letters for English sounds: ॲ as in "bat", ऑ as in "doctor"
        { id: "v-ae", native: "ॲ", sign: "ॅ", iso: "ê", phonetic: "ae", example: { native: "ॲप", iso: "êp", phonetic: "aep", english: "app" } },
        { id: "v-aw", native: "ऑ", sign: "ॉ", iso: "ô", phonetic: "aw", example: { native: "ऑगस्ट", iso: "ôgasṭ", phonetic: "awgast", english: "August" } },
    ],
    // व्यंजन — consonants
    consonants: [
        { id: "c-ka", native: "क", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "कमळ", iso: "kamaḷ", phonetic: "kamal", english: "lotus" } },
        { id: "c-kha", native: "ख", onsetIso: "kh", onsetPhonetic: "kh", group: "Velar", example: { native: "खडू", iso: "khaḍū", phonetic: "khadoo", english: "chalk" } },
        { id: "c-ga", native: "ग", onsetIso: "g", onsetPhonetic: "g", group: "Velar", example: { native: "गवत", iso: "gavat", phonetic: "gavat", english: "grass" } },
        { id: "c-gha", native: "घ", onsetIso: "gh", onsetPhonetic: "gh", group: "Velar", example: { native: "घर", iso: "ghar", phonetic: "ghar", english: "house" } },
        { id: "c-nga", native: "ङ", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar", example: { native: "वाङ्मय", iso: "vāṅmay", phonetic: "vaangmay", english: "literature" } },
        { id: "c-ca", native: "च", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "चमचा", iso: "camcā", phonetic: "chamchaa", english: "spoon" } },
        { id: "c-cha", native: "छ", onsetIso: "ch", onsetPhonetic: "chh", group: "Palatal", example: { native: "छत्री", iso: "chatrī", phonetic: "chhatree", english: "umbrella" } },
        { id: "c-ja", native: "ज", onsetIso: "j", onsetPhonetic: "j", group: "Palatal", example: { native: "जहाज", iso: "jahāj", phonetic: "jahaaj", english: "ship" } },
        { id: "c-jha", native: "झ", onsetIso: "jh", onsetPhonetic: "jh", group: "Palatal", example: { native: "झाड", iso: "jhāḍ", phonetic: "jhaad", english: "tree" } },
        { id: "c-nya", native: "ञ", onsetIso: "ñ", onsetPhonetic: "ny", group: "Palatal", example: { native: "व्यञ्जन", iso: "vyañjan", phonetic: "vyanjan", english: "consonant" } },
        { id: "c-tta", native: "ट", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "टरबूज", iso: "ṭarbūj", phonetic: "tarbooj", english: "watermelon" } },
        { id: "c-ttha", native: "ठ", onsetIso: "ṭh", onsetPhonetic: "th", group: "Retroflex", example: { native: "ठिपका", iso: "ṭhipkā", phonetic: "thipkaa", english: "dot" } },
        { id: "c-dda", native: "ड", onsetIso: "ḍ", onsetPhonetic: "d", group: "Retroflex", example: { native: "डबा", iso: "ḍabā", phonetic: "dabaa", english: "box" } },
        { id: "c-ddha", native: "ढ", onsetIso: "ḍh", onsetPhonetic: "dh", group: "Retroflex", example: { native: "ढग", iso: "ḍhag", phonetic: "dhag", english: "cloud" } },
        { id: "c-nna", native: "ण", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "बाण", iso: "bāṇ", phonetic: "baan", english: "arrow" } },
        { id: "c-ta", native: "त", onsetIso: "t", onsetPhonetic: "t", group: "Dental", example: { native: "तलवार", iso: "talvār", phonetic: "talvaar", english: "sword" } },
        { id: "c-tha", native: "थ", onsetIso: "th", onsetPhonetic: "th", group: "Dental", example: { native: "थवा", iso: "thavā", phonetic: "thavaa", english: "flock" } },
        { id: "c-da", native: "द", onsetIso: "d", onsetPhonetic: "d", group: "Dental", example: { native: "दरवाजा", iso: "darvājā", phonetic: "darvaajaa", english: "door" } },
        { id: "c-dha", native: "ध", onsetIso: "dh", onsetPhonetic: "dh", group: "Dental", example: { native: "धनुष्य", iso: "dhanuṣya", phonetic: "dhanushya", english: "bow" } },
        { id: "c-na", native: "न", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "नळ", iso: "naḷ", phonetic: "nal", english: "tap" } },
        { id: "c-pa", native: "प", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "पतंग", iso: "pataṁg", phonetic: "patang", english: "kite" } },
        { id: "c-pha", native: "फ", onsetIso: "ph", onsetPhonetic: "ph", group: "Labial", example: { native: "फणस", iso: "phaṇas", phonetic: "phanas", english: "jackfruit" } },
        { id: "c-ba", native: "ब", onsetIso: "b", onsetPhonetic: "b", group: "Labial", example: { native: "बदक", iso: "badak", phonetic: "badak", english: "duck" } },
        { id: "c-bha", native: "भ", onsetIso: "bh", onsetPhonetic: "bh", group: "Labial", example: { native: "भाकरी", iso: "bhākrī", phonetic: "bhaakree", english: "flatbread (bhakri)" } },
        { id: "c-ma", native: "म", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "मासा", iso: "māsā", phonetic: "maasaa", english: "fish" } },
        { id: "c-ya", native: "य", onsetIso: "y", onsetPhonetic: "y", group: "Approximant", example: { native: "यंत्र", iso: "yaṁtra", phonetic: "yantra", english: "machine" } },
        { id: "c-ra", native: "र", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "रथ", iso: "rath", phonetic: "rath", english: "chariot" } },
        { id: "c-la", native: "ल", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "लसूण", iso: "lasūṇ", phonetic: "lasoon", english: "garlic" } },
        { id: "c-va", native: "व", onsetIso: "v", onsetPhonetic: "v", group: "Approximant", example: { native: "वाघ", iso: "vāgh", phonetic: "vaagh", english: "tiger" } },
        { id: "c-sha", native: "श", onsetIso: "ś", onsetPhonetic: "sh", group: "Sibilant", example: { native: "शंख", iso: "śaṁkh", phonetic: "shankh", english: "conch" } },
        { id: "c-ssa", native: "ष", onsetIso: "ṣ", onsetPhonetic: "sh", group: "Sibilant", example: { native: "षटकोन", iso: "ṣaṭkon", phonetic: "shatkon", english: "hexagon" } },
        { id: "c-sa", native: "स", onsetIso: "s", onsetPhonetic: "s", group: "Sibilant", example: { native: "ससा", iso: "sasā", phonetic: "sasaa", english: "rabbit" } },
        { id: "c-ha", native: "ह", onsetIso: "h", onsetPhonetic: "h", group: "Sibilant", example: { native: "हरीण", iso: "harīṇ", phonetic: "hareen", english: "deer" } },
        { id: "c-lla", native: "ळ", onsetIso: "ḷ", onsetPhonetic: "l", group: "Other", example: { native: "बाळ", iso: "bāḷ", phonetic: "baal", english: "baby" } },
        { id: "c-ksha", native: "क्ष", onsetIso: "kṣ", onsetPhonetic: "ksh", group: "Other", example: { native: "क्षमा", iso: "kṣamā", phonetic: "kshamaa", english: "forgiveness" } },
        { id: "c-jnya", native: "ज्ञ", onsetIso: "jñ", onsetPhonetic: "dny", group: "Other", example: { native: "ज्ञान", iso: "jñān", phonetic: "dnyaan", english: "knowledge" } },
    ],
    modifiers: [
        { id: "mod-anusvara", native: "ं", iso: "ṁ", phonetic: "n", english: "Anusvara (अनुस्वार) — nasal 'n'/'m' sound, e.g. अं (an)", example: { native: "अंगठी", iso: "aṁgaṭhī", phonetic: "angathee", english: "ring" } },
        { id: "mod-visarga", native: "ः", iso: "ḥ", phonetic: "h", english: "Visarga (विसर्ग) — a breathy 'h', e.g. अः (ah)", example: { native: "दुःख", iso: "duḥkh", phonetic: "dukh", english: "sorrow" } },
        { id: "mod-virama", native: "्", iso: "(halant)", phonetic: "(halant)", english: "Halant (हलंत) — removes the inherent 'a'; joins consonants into जोडाक्षरे", example: { native: "अर्थात्", iso: "arthāt", phonetic: "arthaat", english: "that is to say" } },
    ],
    // जोडाक्षरे — conjuncts (क्ष and ज्ञ are listed with the consonants, as in the Marathi varnamala)
    conjuncts: [
        { id: "conj-tra", native: "त्र", iso: "tra", phonetic: "tra", english: "t + r (written as one letter)", example: { native: "पत्र", iso: "patra", phonetic: "patra", english: "letter" } },
        { id: "conj-shra", native: "श्र", iso: "śra", phonetic: "shra", english: "ś + r (written as one letter)", example: { native: "श्रावण", iso: "śrāvaṇ", phonetic: "shraavan", english: "Shravan (monsoon month)" } },
        { id: "conj-pra", native: "प्र", iso: "pra", phonetic: "pra", english: "p + r cluster", example: { native: "प्रकाश", iso: "prakāś", phonetic: "prakaash", english: "light" } },
        { id: "conj-sta", native: "स्त", iso: "sta", phonetic: "sta", english: "s + t cluster", example: { native: "रस्ता", iso: "rastā", phonetic: "rastaa", english: "road" } },
        { id: "conj-lla", native: "ल्ल", iso: "lla", phonetic: "lla", english: "double l", example: { native: "किल्ला", iso: "killā", phonetic: "killaa", english: "fort" } },
        { id: "conj-tta", native: "त्त", iso: "tta", phonetic: "tta", english: "double t", example: { native: "पत्ता", iso: "pattā", phonetic: "pattaa", english: "address" } },
        { id: "conj-ddha", native: "द्ध", iso: "ddha", phonetic: "ddha", english: "d + dh (stacked)", example: { native: "शुद्ध", iso: "śuddh", phonetic: "shuddh", english: "pure" } },
        { id: "conj-rya", native: "र्य", iso: "rya", phonetic: "rya", english: "r + y — r is written as a hook (reph) on top", example: { native: "सूर्य", iso: "sūrya", phonetic: "soorya", english: "sun" } },
    ],
    comboConsonants: ["c-ka", "c-ga", "c-ca", "c-ja", "c-ta", "c-da", "c-na", "c-pa", "c-ba", "c-ma", "c-ra", "c-la"],
    labels: {
        vowels: "स्वर (Vowels)",
        consonants: "व्यंजन (Consonants)",
        combinations: "बाराखडी (Barakhadi)",
        conjuncts: "जोडाक्षरे (Conjuncts)",
        matraExample: "क",
    },
};
