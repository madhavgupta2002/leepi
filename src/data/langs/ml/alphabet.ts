import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Malayalam alphabet: 13 സ്വരങ്ങൾ, 36 വ്യഞ്ജനങ്ങൾ (ending with ള ഴ റ),
// the five ചില്ലക്ഷരങ്ങൾ (atomic chillu code points U+0D7A–U+0D7E, as used in
// modern text) and the usual marks. The "au" vowel sign uses the modern
// (reformed-script) form ൗ U+0D57 alone, e.g. കൗ, as in current text.
// Single-letter romanizations are curated, not auto-transliterated. Word-final
// ് (samvruthokaram) is a short "u" sound: പാമ്പ് = paambu.
// Ids follow the shared scheme (v-a, c-ka, mod-anusvara, conj-kka) — do not rename.
export const ALPHABET: AlphabetData = {
    // സ്വരാക്ഷരങ്ങൾ — vowels
    vowels: [
        { id: "v-a", native: "അ", sign: "", iso: "a", phonetic: "a", example: { native: "അമ്മ", iso: "amma", phonetic: "amma", english: "mother" } },
        { id: "v-aa", native: "ആ", sign: "ാ", iso: "ā", phonetic: "aa", example: { native: "ആന", iso: "āna", phonetic: "aana", english: "elephant" } },
        { id: "v-i", native: "ഇ", sign: "ി", iso: "i", phonetic: "i", example: { native: "ഇല", iso: "ila", phonetic: "ila", english: "leaf" } },
        { id: "v-ii", native: "ഈ", sign: "ീ", iso: "ī", phonetic: "ee", example: { native: "ഈച്ച", iso: "īcca", phonetic: "eechcha", english: "housefly" } },
        { id: "v-u", native: "ഉ", sign: "ു", iso: "u", phonetic: "u", example: { native: "ഉറുമ്പ്", iso: "uṟump", phonetic: "urumbu", english: "ant" } },
        { id: "v-uu", native: "ഊ", sign: "ൂ", iso: "ū", phonetic: "oo", example: { native: "ഊഞ്ഞാൽ", iso: "ūññāl", phonetic: "oonjaal", english: "swing" } },
        { id: "v-ru", native: "ഋ", sign: "ൃ", iso: "r̥", phonetic: "ru", example: { native: "ഋഷി", iso: "r̥ṣi", phonetic: "rushi", english: "sage" } },
        { id: "v-e", native: "എ", sign: "െ", iso: "e", phonetic: "e", example: { native: "എലി", iso: "eli", phonetic: "eli", english: "rat" } },
        { id: "v-ee", native: "ഏ", sign: "േ", iso: "ē", phonetic: "e", example: { native: "ഏണി", iso: "ēṇi", phonetic: "eni", english: "ladder" } },
        { id: "v-ai", native: "ഐ", sign: "ൈ", iso: "ai", phonetic: "ai", example: { native: "ഐക്യം", iso: "aikyaṁ", phonetic: "aikyam", english: "unity" } },
        { id: "v-o", native: "ഒ", sign: "ൊ", iso: "o", phonetic: "o", example: { native: "ഒട്ടകം", iso: "oṭṭakaṁ", phonetic: "ottakam", english: "camel" } },
        { id: "v-oo", native: "ഓ", sign: "ോ", iso: "ō", phonetic: "o", example: { native: "ഓടം", iso: "ōṭaṁ", phonetic: "odam", english: "boat" } },
        { id: "v-au", native: "ഔ", sign: "ൗ", iso: "au", phonetic: "au", example: { native: "ഔഷധം", iso: "auṣadhaṁ", phonetic: "aushadham", english: "medicine" } },
    ],
    // വ്യഞ്ജനാക്ഷരങ്ങൾ — consonants
    consonants: [
        { id: "c-ka", native: "ക", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "കടൽ", iso: "kaṭal", phonetic: "kadal", english: "sea" } },
        { id: "c-kha", native: "ഖ", onsetIso: "kh", onsetPhonetic: "kh", group: "Velar", example: { native: "ഖനി", iso: "khani", phonetic: "khani", english: "mine (quarry)" } },
        { id: "c-ga", native: "ഗ", onsetIso: "g", onsetPhonetic: "g", group: "Velar", example: { native: "ഗദ", iso: "gada", phonetic: "gada", english: "mace" } },
        { id: "c-gha", native: "ഘ", onsetIso: "gh", onsetPhonetic: "gh", group: "Velar", example: { native: "ഘടികാരം", iso: "ghaṭikāraṁ", phonetic: "ghadikaaram", english: "clock" } },
        { id: "c-nga", native: "ങ", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar", example: { native: "മാങ്ങ", iso: "māṅṅa", phonetic: "maanga", english: "mango" } },
        { id: "c-ca", native: "ച", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "ചക്ക", iso: "cakka", phonetic: "chakka", english: "jackfruit" } },
        { id: "c-cha", native: "ഛ", onsetIso: "ch", onsetPhonetic: "chh", group: "Palatal", example: { native: "ഛായ", iso: "chāya", phonetic: "chhaaya", english: "shade / likeness" } },
        { id: "c-ja", native: "ജ", onsetIso: "j", onsetPhonetic: "j", group: "Palatal", example: { native: "ജനൽ", iso: "janal", phonetic: "janal", english: "window" } },
        { id: "c-jha", native: "ഝ", onsetIso: "jh", onsetPhonetic: "jh", group: "Palatal" },
        { id: "c-nya", native: "ഞ", onsetIso: "ñ", onsetPhonetic: "nj", group: "Palatal", example: { native: "ഞണ്ട്", iso: "ñaṇṭ", phonetic: "njandu", english: "crab" } },
        { id: "c-tta", native: "ട", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "പട്ടം", iso: "paṭṭaṁ", phonetic: "pattam", english: "kite" } },
        { id: "c-ttha", native: "ഠ", onsetIso: "ṭh", onsetPhonetic: "th", group: "Retroflex", example: { native: "മഠം", iso: "maṭhaṁ", phonetic: "matham", english: "monastery" } },
        { id: "c-dda", native: "ഡ", onsetIso: "ḍ", onsetPhonetic: "d", group: "Retroflex", example: { native: "ഡപ്പി", iso: "ḍappi", phonetic: "dappi", english: "small box" } },
        { id: "c-ddha", native: "ഢ", onsetIso: "ḍh", onsetPhonetic: "dh", group: "Retroflex", example: { native: "ഗൂഢം", iso: "gūḍhaṁ", phonetic: "goodham", english: "secret, hidden" } },
        { id: "c-nna", native: "ണ", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "കണ്ണ്", iso: "kaṇṇ", phonetic: "kannu", english: "eye" } },
        { id: "c-ta", native: "ത", onsetIso: "t", onsetPhonetic: "t", group: "Dental", example: { native: "തത്ത", iso: "tatta", phonetic: "tatta", english: "parrot" } },
        { id: "c-tha", native: "ഥ", onsetIso: "th", onsetPhonetic: "th", group: "Dental", example: { native: "രഥം", iso: "rathaṁ", phonetic: "ratham", english: "chariot" } },
        { id: "c-da", native: "ദ", onsetIso: "d", onsetPhonetic: "d", group: "Dental", example: { native: "ദീപം", iso: "dīpaṁ", phonetic: "deepam", english: "lamp" } },
        { id: "c-dha", native: "ധ", onsetIso: "dh", onsetPhonetic: "dh", group: "Dental", example: { native: "ധനം", iso: "dhanaṁ", phonetic: "dhanam", english: "wealth" } },
        { id: "c-na", native: "ന", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "നദി", iso: "nadi", phonetic: "nadi", english: "river" } },
        { id: "c-pa", native: "പ", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "പൂവ്", iso: "pūv", phonetic: "poovu", english: "flower" } },
        { id: "c-pha", native: "ഫ", onsetIso: "ph", onsetPhonetic: "ph", group: "Labial", example: { native: "ഫലം", iso: "phalaṁ", phonetic: "phalam", english: "fruit" } },
        { id: "c-ba", native: "ബ", onsetIso: "b", onsetPhonetic: "b", group: "Labial", example: { native: "ബലൂൺ", iso: "balūṇ", phonetic: "baloon", english: "balloon" } },
        { id: "c-bha", native: "ഭ", onsetIso: "bh", onsetPhonetic: "bh", group: "Labial", example: { native: "ഭൂമി", iso: "bhūmi", phonetic: "bhoomi", english: "earth" } },
        { id: "c-ma", native: "മ", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "മരം", iso: "maraṁ", phonetic: "maram", english: "tree" } },
        { id: "c-ya", native: "യ", onsetIso: "y", onsetPhonetic: "y", group: "Approximant", example: { native: "യന്ത്രം", iso: "yantraṁ", phonetic: "yantram", english: "machine" } },
        { id: "c-ra", native: "ര", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "രാജാവ്", iso: "rājāv", phonetic: "raajaavu", english: "king" } },
        { id: "c-la", native: "ല", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "ലോകം", iso: "lōkaṁ", phonetic: "lokam", english: "world" } },
        { id: "c-va", native: "വ", onsetIso: "v", onsetPhonetic: "v", group: "Approximant", example: { native: "വള", iso: "vaḷa", phonetic: "vala", english: "bangle" } },
        { id: "c-sha", native: "ശ", onsetIso: "ś", onsetPhonetic: "sh", group: "Sibilant", example: { native: "ശംഖ്", iso: "śaṁkh", phonetic: "shankhu", english: "conch" } },
        { id: "c-ssa", native: "ഷ", onsetIso: "ṣ", onsetPhonetic: "sh", group: "Sibilant", example: { native: "ഭാഷ", iso: "bhāṣa", phonetic: "bhaasha", english: "language" } },
        { id: "c-sa", native: "സ", onsetIso: "s", onsetPhonetic: "s", group: "Sibilant", example: { native: "സൂര്യൻ", iso: "sūryan", phonetic: "sooryan", english: "sun" } },
        { id: "c-ha", native: "ഹ", onsetIso: "h", onsetPhonetic: "h", group: "Sibilant", example: { native: "ഹൃദയം", iso: "hr̥dayaṁ", phonetic: "hrudayam", english: "heart" } },
        { id: "c-lla", native: "ള", onsetIso: "ḷ", onsetPhonetic: "l", group: "Other", example: { native: "വെള്ളം", iso: "veḷḷaṁ", phonetic: "vellam", english: "water" } },
        { id: "c-zha", native: "ഴ", onsetIso: "ḻ", onsetPhonetic: "zh", group: "Other", example: { native: "മഴ", iso: "maḻa", phonetic: "mazha", english: "rain" } },
        { id: "c-rra", native: "റ", onsetIso: "ṟ", onsetPhonetic: "r", group: "Other", example: { native: "ആറ്", iso: "āṟ", phonetic: "aaru", english: "river" } },
    ],
    modifiers: [
        { id: "mod-anusvara", native: "ം", iso: "ṁ", phonetic: "m", english: "Anusvaram (അനുസ്വാരം) — 'm' sound, very common at word end, e.g. അം (am)", example: { native: "പണം", iso: "paṇaṁ", phonetic: "panam", english: "money" } },
        { id: "mod-visarga", native: "ഃ", iso: "ḥ", phonetic: "h", english: "Visargam (വിസർഗം) — a breathy 'h', e.g. അഃ (ah)", example: { native: "ദുഃഖം", iso: "duḥkhaṁ", phonetic: "dukham", english: "sorrow" } },
        { id: "mod-virama", native: "്", iso: "(chandrakkala)", phonetic: "(chandrakkala)", english: "Chandrakkala (ചന്ദ്രക്കല) — removes the inherent 'a'; at word end it is a short 'u' sound", example: { native: "പാമ്പ്", iso: "pāmp", phonetic: "paambu", english: "snake" } },
        // ചില്ലക്ഷരങ്ങൾ — chillu letters: pure consonants with no vowel
        { id: "mod-chillu-nn", native: "ൺ", iso: "ṇ", phonetic: "n", english: "Chillu ṇ — pure ണ with no vowel", example: { native: "കൂൺ", iso: "kūṇ", phonetic: "koon", english: "mushroom" } },
        { id: "mod-chillu-n", native: "ൻ", iso: "n", phonetic: "n", english: "Chillu n — pure ന with no vowel", example: { native: "അവൻ", iso: "avan", phonetic: "avan", english: "he" } },
        { id: "mod-chillu-r", native: "ർ", iso: "r", phonetic: "r", english: "Chillu r — pure ര with no vowel", example: { native: "അവർ", iso: "avar", phonetic: "avar", english: "they" } },
        { id: "mod-chillu-l", native: "ൽ", iso: "l", phonetic: "l", english: "Chillu l — pure ല with no vowel", example: { native: "പാൽ", iso: "pāl", phonetic: "paal", english: "milk" } },
        { id: "mod-chillu-ll", native: "ൾ", iso: "ḷ", phonetic: "l", english: "Chillu ḷ — pure ള with no vowel", example: { native: "അവൾ", iso: "avaḷ", phonetic: "aval", english: "she" } },
    ],
    // കൂട്ടക്ഷരങ്ങൾ — conjuncts
    conjuncts: [
        { id: "conj-kka", native: "ക്ക", iso: "kka", phonetic: "kka", english: "double k", example: { native: "മക്കൾ", iso: "makkaḷ", phonetic: "makkal", english: "children" } },
        { id: "conj-nga", native: "ങ്ങ", iso: "ṅṅa", phonetic: "nga", english: "double ṅ, sounds 'ng'", example: { native: "തേങ്ങ", iso: "tēṅṅa", phonetic: "tenga", english: "coconut" } },
        { id: "conj-nja", native: "ഞ്ഞ", iso: "ñña", phonetic: "nja", english: "double ñ, sounds 'nj'", example: { native: "മഞ്ഞ", iso: "mañña", phonetic: "manja", english: "yellow" } },
        { id: "conj-nna", native: "ണ്ണ", iso: "ṇṇa", phonetic: "nna", english: "double ṇ", example: { native: "എണ്ണ", iso: "eṇṇa", phonetic: "enna", english: "oil" } },
        { id: "conj-tta", native: "ട്ട", iso: "ṭṭa", phonetic: "tta", english: "double ṭ", example: { native: "കുട്ടി", iso: "kuṭṭi", phonetic: "kutti", english: "child" } },
        { id: "conj-nta", native: "ന്ത", iso: "nta", phonetic: "nta", english: "n + t cluster", example: { native: "ചന്ത", iso: "canta", phonetic: "chanta", english: "market" } },
        { id: "conj-mba", native: "മ്പ", iso: "mpa", phonetic: "mba", english: "m + p, sounds 'mb'", example: { native: "അമ്പ്", iso: "amp", phonetic: "ambu", english: "arrow" } },
        { id: "conj-ksha", native: "ക്ഷ", iso: "kṣa", phonetic: "ksha", english: "k + ṣ cluster", example: { native: "പക്ഷി", iso: "pakṣi", phonetic: "pakshi", english: "bird" } },
        { id: "conj-tra", native: "ത്ര", iso: "tra", phonetic: "tra", english: "t + r cluster", example: { native: "ചിത്രം", iso: "citraṁ", phonetic: "chitram", english: "picture" } },
    ],
    comboConsonants: ["c-ka", "c-ga", "c-ca", "c-ja", "c-ta", "c-da", "c-na", "c-pa", "c-ba", "c-ma", "c-ra", "c-la"],
    labels: {
        vowels: "സ്വരാക്ഷരങ്ങൾ (Vowels)",
        consonants: "വ്യഞ്ജനാക്ഷരങ്ങൾ (Consonants)",
        // സ്വരചിഹ്നം ചേർന്ന അക്ഷരങ്ങൾ = letters with a vowel sign joined: ക കാ കി കീ … (സ്വരചിഹ്നങ്ങൾ alone means the vowel signs themselves).
        combinations: "സ്വരചിഹ്നം ചേർന്ന അക്ഷരങ്ങൾ (Combinations)",
        conjuncts: "കൂട്ടക്ഷരങ്ങൾ (Conjuncts)",
        matraExample: "ക",
    },
};
