import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Hindi (Devanagari) alphabet. Single-letter romanizations are
// curated, not auto-transliterated. Example-word romanizations follow Hindi
// pronunciation (final inherent "a" dropped: कमल = kamal). Nukta letters are
// stored in NFC form (base letter + ़ U+093C), which is how real text encodes them.
// Ids follow the shared scheme (v-a, c-ka, mod-anusvara, conj-tra) — do not rename.
export const ALPHABET: AlphabetData = {
    // स्वर — vowels
    vowels: [
        { id: "v-a", native: "अ", sign: "", iso: "a", phonetic: "a", example: { native: "अनार", iso: "anār", phonetic: "anaar", english: "pomegranate" } },
        { id: "v-aa", native: "आ", sign: "ा", iso: "ā", phonetic: "aa", example: { native: "आम", iso: "ām", phonetic: "aam", english: "mango" } },
        { id: "v-i", native: "इ", sign: "ि", iso: "i", phonetic: "i", example: { native: "इमली", iso: "imlī", phonetic: "imlee", english: "tamarind" } },
        { id: "v-ii", native: "ई", sign: "ी", iso: "ī", phonetic: "ee", example: { native: "ईख", iso: "īkh", phonetic: "eekh", english: "sugarcane" } },
        { id: "v-u", native: "उ", sign: "ु", iso: "u", phonetic: "u", example: { native: "उल्लू", iso: "ullū", phonetic: "ulloo", english: "owl" } },
        { id: "v-uu", native: "ऊ", sign: "ू", iso: "ū", phonetic: "oo", example: { native: "ऊन", iso: "ūn", phonetic: "oon", english: "wool" } },
        { id: "v-ru", native: "ऋ", sign: "ृ", iso: "r̥", phonetic: "ri", example: { native: "ऋषि", iso: "r̥ṣi", phonetic: "rishi", english: "sage" } },
        { id: "v-e", native: "ए", sign: "े", iso: "e", phonetic: "e", example: { native: "एक", iso: "ek", phonetic: "ek", english: "one" } },
        { id: "v-ai", native: "ऐ", sign: "ै", iso: "ai", phonetic: "ai", example: { native: "ऐनक", iso: "ainak", phonetic: "ainak", english: "spectacles" } },
        { id: "v-o", native: "ओ", sign: "ो", iso: "o", phonetic: "o", example: { native: "ओखली", iso: "okhlī", phonetic: "okhlee", english: "mortar (for grinding)" } },
        { id: "v-au", native: "औ", sign: "ौ", iso: "au", phonetic: "au", example: { native: "औरत", iso: "aurat", phonetic: "aurat", english: "woman" } },
        // आगत स्वर — borrowed "o" as in English "doctor"
        { id: "v-aw", native: "ऑ", sign: "ॉ", iso: "ô", phonetic: "aw", example: { native: "ऑटो", iso: "ôṭo", phonetic: "awto", english: "auto-rickshaw" } },
    ],
    // व्यंजन — consonants
    consonants: [
        { id: "c-ka", native: "क", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "कमल", iso: "kamal", phonetic: "kamal", english: "lotus" } },
        { id: "c-kha", native: "ख", onsetIso: "kh", onsetPhonetic: "kh", group: "Velar", example: { native: "खरगोश", iso: "khargoś", phonetic: "khargosh", english: "rabbit" } },
        { id: "c-ga", native: "ग", onsetIso: "g", onsetPhonetic: "g", group: "Velar", example: { native: "गमला", iso: "gamlā", phonetic: "gamlaa", english: "flowerpot" } },
        { id: "c-gha", native: "घ", onsetIso: "gh", onsetPhonetic: "gh", group: "Velar", example: { native: "घर", iso: "ghar", phonetic: "ghar", english: "house" } },
        { id: "c-nga", native: "ङ", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar", example: { native: "गङ्गा", iso: "gaṅgā", phonetic: "gangaa", english: "the Ganges" } },
        { id: "c-ca", native: "च", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "चम्मच", iso: "cammac", phonetic: "chammach", english: "spoon" } },
        { id: "c-cha", native: "छ", onsetIso: "ch", onsetPhonetic: "chh", group: "Palatal", example: { native: "छतरी", iso: "chatrī", phonetic: "chhatree", english: "umbrella" } },
        { id: "c-ja", native: "ज", onsetIso: "j", onsetPhonetic: "j", group: "Palatal", example: { native: "जल", iso: "jal", phonetic: "jal", english: "water" } },
        { id: "c-jha", native: "झ", onsetIso: "jh", onsetPhonetic: "jh", group: "Palatal", example: { native: "झंडा", iso: "jhaṁḍā", phonetic: "jhandaa", english: "flag" } },
        { id: "c-nya", native: "ञ", onsetIso: "ñ", onsetPhonetic: "ny", group: "Palatal", example: { native: "व्यञ्जन", iso: "vyañjan", phonetic: "vyanjan", english: "consonant" } },
        { id: "c-tta", native: "ट", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "टमाटर", iso: "ṭamāṭar", phonetic: "tamaatar", english: "tomato" } },
        { id: "c-ttha", native: "ठ", onsetIso: "ṭh", onsetPhonetic: "th", group: "Retroflex", example: { native: "ठंडा", iso: "ṭhaṁḍā", phonetic: "thandaa", english: "cold" } },
        { id: "c-dda", native: "ड", onsetIso: "ḍ", onsetPhonetic: "d", group: "Retroflex", example: { native: "डाक", iso: "ḍāk", phonetic: "daak", english: "post (mail)" } },
        { id: "c-ddha", native: "ढ", onsetIso: "ḍh", onsetPhonetic: "dh", group: "Retroflex", example: { native: "ढोल", iso: "ḍhol", phonetic: "dhol", english: "drum" } },
        { id: "c-nna", native: "ण", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "बाण", iso: "bāṇ", phonetic: "baan", english: "arrow" } },
        { id: "c-ta", native: "त", onsetIso: "t", onsetPhonetic: "t", group: "Dental", example: { native: "तारा", iso: "tārā", phonetic: "taaraa", english: "star" } },
        { id: "c-tha", native: "थ", onsetIso: "th", onsetPhonetic: "th", group: "Dental", example: { native: "थाली", iso: "thālī", phonetic: "thaalee", english: "plate" } },
        { id: "c-da", native: "द", onsetIso: "d", onsetPhonetic: "d", group: "Dental", example: { native: "दिल", iso: "dil", phonetic: "dil", english: "heart" } },
        { id: "c-dha", native: "ध", onsetIso: "dh", onsetPhonetic: "dh", group: "Dental", example: { native: "धनुष", iso: "dhanuṣ", phonetic: "dhanush", english: "bow" } },
        { id: "c-na", native: "न", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "नल", iso: "nal", phonetic: "nal", english: "tap" } },
        { id: "c-pa", native: "प", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "पतंग", iso: "pataṁg", phonetic: "patang", english: "kite" } },
        { id: "c-pha", native: "फ", onsetIso: "ph", onsetPhonetic: "ph", group: "Labial", example: { native: "फल", iso: "phal", phonetic: "phal", english: "fruit" } },
        { id: "c-ba", native: "ब", onsetIso: "b", onsetPhonetic: "b", group: "Labial", example: { native: "बतख", iso: "batakh", phonetic: "batakh", english: "duck" } },
        { id: "c-bha", native: "भ", onsetIso: "bh", onsetPhonetic: "bh", group: "Labial", example: { native: "भालू", iso: "bhālū", phonetic: "bhaaloo", english: "bear" } },
        { id: "c-ma", native: "म", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "मछली", iso: "machlī", phonetic: "machhlee", english: "fish" } },
        { id: "c-ya", native: "य", onsetIso: "y", onsetPhonetic: "y", group: "Approximant", example: { native: "यात्रा", iso: "yātrā", phonetic: "yaatraa", english: "journey" } },
        { id: "c-ra", native: "र", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "रथ", iso: "rath", phonetic: "rath", english: "chariot" } },
        { id: "c-la", native: "ल", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "लड़का", iso: "laṛkā", phonetic: "larkaa", english: "boy" } },
        { id: "c-va", native: "व", onsetIso: "v", onsetPhonetic: "v", group: "Approximant", example: { native: "वन", iso: "van", phonetic: "van", english: "forest" } },
        { id: "c-sha", native: "श", onsetIso: "ś", onsetPhonetic: "sh", group: "Sibilant", example: { native: "शेर", iso: "śer", phonetic: "sher", english: "lion" } },
        { id: "c-ssa", native: "ष", onsetIso: "ṣ", onsetPhonetic: "sh", group: "Sibilant", example: { native: "षट्कोण", iso: "ṣaṭkoṇ", phonetic: "shatkon", english: "hexagon" } },
        { id: "c-sa", native: "स", onsetIso: "s", onsetPhonetic: "s", group: "Sibilant", example: { native: "सेब", iso: "seb", phonetic: "seb", english: "apple" } },
        { id: "c-ha", native: "ह", onsetIso: "h", onsetPhonetic: "h", group: "Sibilant", example: { native: "हाथी", iso: "hāthī", phonetic: "haathee", english: "elephant" } },
        // ड़ ढ़ are core Hindi letters (flapped r); the rest are nukta letters for Persian/Arabic/English sounds.
        { id: "c-rda", native: "ड़", onsetIso: "ṛ", onsetPhonetic: "r", group: "Other", example: { native: "पेड़", iso: "peṛ", phonetic: "per", english: "tree" } },
        { id: "c-rdha", native: "ढ़", onsetIso: "ṛh", onsetPhonetic: "rh", group: "Other", example: { native: "सीढ़ी", iso: "sīṛhī", phonetic: "seerhee", english: "stairs / ladder" } },
        { id: "c-qa", native: "क़", onsetIso: "q", onsetPhonetic: "q", group: "Other", example: { native: "क़लम", iso: "qalam", phonetic: "qalam", english: "pen" } },
        { id: "c-khha", native: "ख़", onsetIso: "k͟h", onsetPhonetic: "kh", group: "Other", example: { native: "ख़ुश", iso: "k͟huś", phonetic: "khush", english: "happy" } },
        { id: "c-ghha", native: "ग़", onsetIso: "ġ", onsetPhonetic: "gh", group: "Other", example: { native: "ग़ुब्बारा", iso: "ġubbārā", phonetic: "ghubbaaraa", english: "balloon" } },
        { id: "c-za", native: "ज़", onsetIso: "z", onsetPhonetic: "z", group: "Other", example: { native: "ज़मीन", iso: "zamīn", phonetic: "zameen", english: "ground / land" } },
        { id: "c-fa", native: "फ़", onsetIso: "f", onsetPhonetic: "f", group: "Other", example: { native: "फ़र्श", iso: "farś", phonetic: "farsh", english: "floor" } },
    ],
    modifiers: [
        { id: "mod-anusvara", native: "ं", iso: "ṁ", phonetic: "n", english: "Anusvara (bindu) — nasal 'n'/'m' before a consonant, e.g. अं (an)", example: { native: "अंगूर", iso: "aṁgūr", phonetic: "angoor", english: "grapes" } },
        { id: "mod-candrabindu", native: "ँ", iso: "m̐", phonetic: "n", english: "Candrabindu — nasalizes the vowel (through the nose), e.g. आँ (aan)", example: { native: "चाँद", iso: "cām̐d", phonetic: "chaand", english: "moon" } },
        { id: "mod-visarga", native: "ः", iso: "ḥ", phonetic: "h", english: "Visarga — a breathy 'h', mostly in Sanskrit words, e.g. अः (ah)", example: { native: "दुःख", iso: "duḥkh", phonetic: "dukh", english: "sorrow" } },
        { id: "mod-virama", native: "्", iso: "(halant)", phonetic: "(halant)", english: "Halant (हलंत) / virama — removes the inherent 'a'; joins consonants into conjuncts", example: { native: "जगत्", iso: "jagat", phonetic: "jagat", english: "world" } },
        { id: "mod-nukta", native: "़", iso: "(nukta)", phonetic: "(nukta)", english: "Nukta — dot below that changes the sound: ज → ज़ (z), फ → फ़ (f), ड → ड़ (r)", example: { native: "ज़ुकाम", iso: "zukām", phonetic: "zukaam", english: "a cold" } },
    ],
    // संयुक्ताक्षर — conjuncts
    conjuncts: [
        { id: "conj-ksha", native: "क्ष", iso: "kṣa", phonetic: "ksha", english: "k + ṣ (written as one letter)", example: { native: "परीक्षा", iso: "parīkṣā", phonetic: "pareekshaa", english: "exam" } },
        { id: "conj-tra", native: "त्र", iso: "tra", phonetic: "tra", english: "t + r (written as one letter)", example: { native: "पत्र", iso: "patra", phonetic: "patra", english: "letter" } },
        { id: "conj-jnya", native: "ज्ञ", iso: "jña", phonetic: "gya", english: "j + ñ, pronounced 'gya' in Hindi", example: { native: "ज्ञान", iso: "jñān", phonetic: "gyaan", english: "knowledge" } },
        { id: "conj-shra", native: "श्र", iso: "śra", phonetic: "shra", english: "ś + r (written as one letter)", example: { native: "श्रम", iso: "śram", phonetic: "shram", english: "labour" } },
        { id: "conj-pra", native: "प्र", iso: "pra", phonetic: "pra", english: "p + r cluster", example: { native: "प्रकाश", iso: "prakāś", phonetic: "prakaash", english: "light" } },
        { id: "conj-sta", native: "स्त", iso: "sta", phonetic: "sta", english: "s + t cluster", example: { native: "नमस्ते", iso: "namaste", phonetic: "namaste", english: "greetings" } },
        { id: "conj-cca", native: "च्च", iso: "cca", phonetic: "chcha", english: "double ch", example: { native: "बच्चा", iso: "baccā", phonetic: "bachchaa", english: "child" } },
        { id: "conj-dya", native: "द्य", iso: "dya", phonetic: "dya", english: "d + y cluster", example: { native: "विद्यालय", iso: "vidyālay", phonetic: "vidyaalay", english: "school" } },
        { id: "conj-ddha", native: "द्ध", iso: "ddha", phonetic: "ddha", english: "d + dh (stacked)", example: { native: "युद्ध", iso: "yuddh", phonetic: "yuddh", english: "war" } },
        { id: "conj-rma", native: "र्म", iso: "rma", phonetic: "rma", english: "r + m — r is written as a hook (reph) on top", example: { native: "धर्म", iso: "dharm", phonetic: "dharm", english: "religion / duty" } },
    ],
    comboConsonants: ["c-ka", "c-ga", "c-ca", "c-ja", "c-ta", "c-da", "c-na", "c-pa", "c-ba", "c-ma", "c-ra", "c-la"],
    labels: {
        vowels: "स्वर (Vowels)",
        consonants: "व्यंजन (Consonants)",
        combinations: "बारहखड़ी (Barakhadi)",
        conjuncts: "संयुक्ताक्षर (Conjuncts)",
        matraExample: "क",
    },
};
