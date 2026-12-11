import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Telugu alphabet. Single-letter romanizations are curated (not
// auto-transliterated) because the inherent vowel makes automatic single-letter
// romanization unreliable. Phonetic spellings follow the shared learner rules
// (src/lib/romanize.ts: ā→aa, ī→ee, ū→oo, ē→e, ō→o, c→ch); the ISO column keeps
// the short/long e and o apart. Ids are shared with saved progress — do not rename.
export const ALPHABET: AlphabetData = {
    // అచ్చులు — vowels
    vowels: [
        { id: "v-a", native: "అ", sign: "", iso: "a", phonetic: "a", example: { native: "అమ్మ", iso: "amma", phonetic: "amma", english: "mother" } },
        { id: "v-aa", native: "ఆ", sign: "ా", iso: "ā", phonetic: "aa", example: { native: "ఆవు", iso: "āvu", phonetic: "aavu", english: "cow" } },
        { id: "v-i", native: "ఇ", sign: "ి", iso: "i", phonetic: "i", example: { native: "ఇల్లు", iso: "illu", phonetic: "illu", english: "house" } },
        { id: "v-ii", native: "ఈ", sign: "ీ", iso: "ī", phonetic: "ee", example: { native: "ఈగ", iso: "īga", phonetic: "eega", english: "fly" } },
        { id: "v-u", native: "ఉ", sign: "ు", iso: "u", phonetic: "u", example: { native: "ఉడుత", iso: "uḍuta", phonetic: "uduta", english: "squirrel" } },
        { id: "v-uu", native: "ఊ", sign: "ూ", iso: "ū", phonetic: "oo", example: { native: "ఊరు", iso: "ūru", phonetic: "ooru", english: "town" } },
        { id: "v-ru", native: "ఋ", sign: "ృ", iso: "r̥", phonetic: "ru", example: { native: "ఋషి", iso: "r̥ṣi", phonetic: "rushi", english: "sage" } },
        { id: "v-e", native: "ఎ", sign: "ె", iso: "e", phonetic: "e", example: { native: "ఎలుక", iso: "eluka", phonetic: "eluka", english: "mouse" } },
        { id: "v-ee", native: "ఏ", sign: "ే", iso: "ē", phonetic: "e", example: { native: "ఏనుగు", iso: "ēnugu", phonetic: "enugu", english: "elephant" } },
        { id: "v-ai", native: "ఐ", sign: "ై", iso: "ai", phonetic: "ai", example: { native: "ఐదు", iso: "aidu", phonetic: "aidu", english: "five" } },
        { id: "v-o", native: "ఒ", sign: "ొ", iso: "o", phonetic: "o", example: { native: "ఒంటె", iso: "oṇṭe", phonetic: "onte", english: "camel" } },
        { id: "v-oo", native: "ఓ", sign: "ో", iso: "ō", phonetic: "o", example: { native: "ఓడ", iso: "ōḍa", phonetic: "oda", english: "ship" } },
        { id: "v-au", native: "ఔ", sign: "ౌ", iso: "au", phonetic: "au", example: { native: "ఔషధం", iso: "auṣadhaṁ", phonetic: "aushadham", english: "medicine" } },
    ],
    // హల్లులు — consonants
    consonants: [
        { id: "c-ka", native: "క", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "కలం", iso: "kalaṁ", phonetic: "kalam", english: "pen" } },
        { id: "c-kha", native: "ఖ", onsetIso: "kh", onsetPhonetic: "kh", group: "Velar", example: { native: "ఖర్చు", iso: "kharcu", phonetic: "kharchu", english: "expense" } },
        { id: "c-ga", native: "గ", onsetIso: "g", onsetPhonetic: "g", group: "Velar", example: { native: "గాలి", iso: "gāli", phonetic: "gaali", english: "wind" } },
        { id: "c-gha", native: "ఘ", onsetIso: "gh", onsetPhonetic: "gh", group: "Velar", example: { native: "ఘంట", iso: "ghaṁṭa", phonetic: "ghanta", english: "bell" } },
        { id: "c-nga", native: "ఙ", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar", example: { native: "సఙ్ఘం", iso: "saṅghaṁ", phonetic: "sangham", english: "community" } },
        { id: "c-ca", native: "చ", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "చేప", iso: "cēpa", phonetic: "chepa", english: "fish" } },
        { id: "c-cha", native: "ఛ", onsetIso: "ch", onsetPhonetic: "chh", group: "Palatal", example: { native: "ఛత్రం", iso: "chatraṁ", phonetic: "chhatram", english: "umbrella" } },
        { id: "c-ja", native: "జ", onsetIso: "j", onsetPhonetic: "j", group: "Palatal", example: { native: "జింక", iso: "jiṅka", phonetic: "jinka", english: "deer" } },
        { id: "c-jha", native: "ఝ", onsetIso: "jh", onsetPhonetic: "jh", group: "Palatal", example: { native: "ఝరి", iso: "jhari", phonetic: "jhari", english: "stream" } },
        { id: "c-nya", native: "ఞ", onsetIso: "ñ", onsetPhonetic: "ny", group: "Palatal", example: { native: "జ్ఞానం", iso: "jñānaṁ", phonetic: "gnaanam", english: "knowledge" } },
        { id: "c-tta", native: "ట", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "టమాటా", iso: "ṭamāṭā", phonetic: "tamaataa", english: "tomato" } },
        { id: "c-ttha", native: "ఠ", onsetIso: "ṭh", onsetPhonetic: "th", group: "Retroflex", example: { native: "ఠీవి", iso: "ṭhīvi", phonetic: "theevi", english: "dignity" } },
        { id: "c-dda", native: "డ", onsetIso: "ḍ", onsetPhonetic: "d", group: "Retroflex", example: { native: "డబ్బు", iso: "ḍabbu", phonetic: "dabbu", english: "money" } },
        { id: "c-ddha", native: "ఢ", onsetIso: "ḍh", onsetPhonetic: "dh", group: "Retroflex", example: { native: "ఢంకా", iso: "ḍhaṁkā", phonetic: "dhankaa", english: "drum" } },
        { id: "c-nna", native: "ణ", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "మణి", iso: "maṇi", phonetic: "mani", english: "gem" } },
        { id: "c-ta", native: "త", onsetIso: "t", onsetPhonetic: "t", group: "Dental", example: { native: "తల", iso: "tala", phonetic: "tala", english: "head" } },
        { id: "c-tha", native: "థ", onsetIso: "th", onsetPhonetic: "th", group: "Dental", example: { native: "థాలీ", iso: "thālī", phonetic: "thaalee", english: "plate" } },
        { id: "c-da", native: "ద", onsetIso: "d", onsetPhonetic: "d", group: "Dental", example: { native: "దీపం", iso: "dīpaṁ", phonetic: "deepam", english: "lamp" } },
        { id: "c-dha", native: "ధ", onsetIso: "dh", onsetPhonetic: "dh", group: "Dental", example: { native: "ధనం", iso: "dhanaṁ", phonetic: "dhanam", english: "wealth" } },
        { id: "c-na", native: "న", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "నది", iso: "nadi", phonetic: "nadi", english: "river" } },
        { id: "c-pa", native: "ప", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "పండు", iso: "paṇḍu", phonetic: "pandu", english: "fruit" } },
        { id: "c-pha", native: "ఫ", onsetIso: "ph", onsetPhonetic: "ph", group: "Labial", example: { native: "ఫలం", iso: "phalaṁ", phonetic: "phalam", english: "fruit" } },
        { id: "c-ba", native: "బ", onsetIso: "b", onsetPhonetic: "b", group: "Labial", example: { native: "బడి", iso: "baḍi", phonetic: "badi", english: "school" } },
        { id: "c-bha", native: "భ", onsetIso: "bh", onsetPhonetic: "bh", group: "Labial", example: { native: "భాష", iso: "bhāṣa", phonetic: "bhaasha", english: "language" } },
        { id: "c-ma", native: "మ", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "మామిడి", iso: "māmiḍi", phonetic: "maamidi", english: "mango" } },
        { id: "c-ya", native: "య", onsetIso: "y", onsetPhonetic: "y", group: "Approximant", example: { native: "యంత్రం", iso: "yantraṁ", phonetic: "yantram", english: "machine" } },
        { id: "c-ra", native: "ర", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "రవి", iso: "ravi", phonetic: "ravi", english: "sun" } },
        { id: "c-la", native: "ల", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "లేఖ", iso: "lēkha", phonetic: "lekha", english: "letter" } },
        { id: "c-va", native: "వ", onsetIso: "v", onsetPhonetic: "v", group: "Approximant", example: { native: "వాన", iso: "vāna", phonetic: "vaana", english: "rain" } },
        { id: "c-sha", native: "శ", onsetIso: "ś", onsetPhonetic: "sh", group: "Sibilant", example: { native: "శరీరం", iso: "śarīraṁ", phonetic: "shareeram", english: "body" } },
        { id: "c-ssa", native: "ష", onsetIso: "ṣ", onsetPhonetic: "sh", group: "Sibilant", example: { native: "నష్టం", iso: "naṣṭaṁ", phonetic: "nashtam", english: "loss" } },
        { id: "c-sa", native: "స", onsetIso: "s", onsetPhonetic: "s", group: "Sibilant", example: { native: "సూర్యుడు", iso: "sūryuḍu", phonetic: "sooryudu", english: "sun" } },
        { id: "c-ha", native: "హ", onsetIso: "h", onsetPhonetic: "h", group: "Sibilant", example: { native: "హంస", iso: "haṁsa", phonetic: "hamsa", english: "swan" } },
        { id: "c-lla", native: "ళ", onsetIso: "ḷ", onsetPhonetic: "l", group: "Other", example: { native: "ముళ్ళు", iso: "muḷḷu", phonetic: "mullu", english: "thorns" } },
        { id: "c-ksha", native: "క్ష", onsetIso: "kṣ", onsetPhonetic: "ksh", group: "Other", example: { native: "క్షణం", iso: "kṣaṇaṁ", phonetic: "kshanam", english: "moment" } },
        { id: "c-rra", native: "ఱ", onsetIso: "ṟ", onsetPhonetic: "r", group: "Other", example: { native: "ఱాయి", iso: "ṟāyi", phonetic: "raayi", english: "stone (classical)" } },
    ],
    modifiers: [
        { id: "mod-anusvara", native: "ం", iso: "ṁ", phonetic: "m", english: "Anusvara (sunna) — nasal sound, e.g. అం (am)" },
        { id: "mod-visarga", native: "ః", iso: "ḥ", phonetic: "h", english: "Visarga — aspirated ending, e.g. అః (ah)" },
        { id: "mod-virama", native: "్", iso: "(halant)", phonetic: "(halant)", english: "Virama / pollu — removes the inherent vowel from a consonant" },
    ],
    // ఒత్తులు — conjunct consonants (consonant + virama + consonant)
    conjuncts: [
        { id: "conj-kka", native: "క్క", iso: "kka", phonetic: "kka", english: "double k", example: { native: "అక్క", iso: "akka", phonetic: "akka", english: "elder sister" } },
        { id: "conj-mma", native: "మ్మ", iso: "mma", phonetic: "mma", english: "double m", example: { native: "అమ్మ", iso: "amma", phonetic: "amma", english: "mother" } },
        { id: "conj-lla", native: "ల్ల", iso: "lla", phonetic: "lla", english: "double l", example: { native: "ఇల్లు", iso: "illu", phonetic: "illu", english: "house" } },
        { id: "conj-nna", native: "న్న", iso: "nna", phonetic: "nna", english: "double n", example: { native: "అన్న", iso: "anna", phonetic: "anna", english: "elder brother" } },
        { id: "conj-tta", native: "త్త", iso: "tta", phonetic: "tta", english: "double t", example: { native: "కొత్త", iso: "kotta", phonetic: "kotta", english: "new" } },
        { id: "conj-tra", native: "త్ర", iso: "tra", phonetic: "tra", english: "t + r cluster", example: { native: "మిత్ర", iso: "mitra", phonetic: "mitra", english: "friend" } },
        { id: "conj-pra", native: "ప్ర", iso: "pra", phonetic: "pra", english: "p + r cluster", example: { native: "ప్రేమ", iso: "prēma", phonetic: "prema", english: "love" } },
        { id: "conj-sta", native: "స్త", iso: "sta", phonetic: "sta", english: "s + t cluster", example: { native: "నమస్తే", iso: "namastē", phonetic: "namaste", english: "greetings" } },
    ],
    comboConsonants: ["c-ka", "c-ga", "c-ca", "c-ja", "c-ta", "c-da", "c-na", "c-pa", "c-ba", "c-ma", "c-ra", "c-la"],
    labels: {
        vowels: "అచ్చులు (Vowels)",
        consonants: "హల్లులు (Consonants)",
        combinations: "గుణింతాలు (Gunintalu)",
        conjuncts: "ఒత్తులు (Conjuncts)",
        matraExample: "క",
    },
};
