import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Punjabi (Gurmukhi) alphabet. Consonants follow the traditional
// ਪੈਂਤੀ (35-letter) order — ਸ ਹ first, ੜ last — followed by the six dotted
// letters (ਪੈਰ ਬਿੰਦੀ) for Persian/Arabic/English sounds, stored in NFC form
// (base letter + ਼ U+0A3C), as in real text. Single-letter romanizations are
// curated; example-word romanizations follow pronunciation (final "a" dropped,
// ੱ addak doubles the next consonant: ਸੱਪ = sapp).
// Ids follow the shared scheme (v-a, c-ka, mod-tippi, conj-pra) — do not rename.
export const ALPHABET: AlphabetData = {
    // ਸਵਰ — vowels (written with the carriers ੳ ਅ ੲ)
    vowels: [
        { id: "v-a", native: "ਅ", sign: "", iso: "a", phonetic: "a", example: { native: "ਅਨਾਰ", iso: "anār", phonetic: "anaar", english: "pomegranate" } },
        { id: "v-aa", native: "ਆ", sign: "ਾ", iso: "ā", phonetic: "aa", example: { native: "ਆਲੂ", iso: "ālū", phonetic: "aaloo", english: "potato" } },
        { id: "v-i", native: "ਇ", sign: "ਿ", iso: "i", phonetic: "i", example: { native: "ਇੱਕ", iso: "ikk", phonetic: "ikk", english: "one" } },
        { id: "v-ii", native: "ਈ", sign: "ੀ", iso: "ī", phonetic: "ee", example: { native: "ਈਦ", iso: "īd", phonetic: "eed", english: "Eid (festival)" } },
        { id: "v-u", native: "ਉ", sign: "ੁ", iso: "u", phonetic: "u", example: { native: "ਉੱਲੂ", iso: "ullū", phonetic: "ulloo", english: "owl" } },
        { id: "v-uu", native: "ਊ", sign: "ੂ", iso: "ū", phonetic: "oo", example: { native: "ਊਠ", iso: "ūṭh", phonetic: "ooth", english: "camel" } },
        { id: "v-e", native: "ਏ", sign: "ੇ", iso: "e", phonetic: "e", example: { native: "ਏਕਤਾ", iso: "ektā", phonetic: "ektaa", english: "unity" } },
        { id: "v-ai", native: "ਐ", sign: "ੈ", iso: "ai", phonetic: "ai", example: { native: "ਐਨਕ", iso: "ainak", phonetic: "ainak", english: "spectacles" } },
        { id: "v-o", native: "ਓ", sign: "ੋ", iso: "o", phonetic: "o", example: { native: "ਓਖਲੀ", iso: "okhlī", phonetic: "okhlee", english: "mortar (for grinding)" } },
        { id: "v-au", native: "ਔ", sign: "ੌ", iso: "au", phonetic: "au", example: { native: "ਔਰਤ", iso: "aurat", phonetic: "aurat", english: "woman" } },
    ],
    // ਵਿਅੰਜਨ — consonants
    consonants: [
        { id: "c-sa", native: "ਸ", onsetIso: "s", onsetPhonetic: "s", group: "Sibilant", example: { native: "ਸੱਪ", iso: "sapp", phonetic: "sapp", english: "snake" } },
        { id: "c-ha", native: "ਹ", onsetIso: "h", onsetPhonetic: "h", group: "Sibilant", example: { native: "ਹਾਥੀ", iso: "hāthī", phonetic: "haathee", english: "elephant" } },
        { id: "c-ka", native: "ਕ", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "ਕਬੂਤਰ", iso: "kabūtar", phonetic: "kabootar", english: "pigeon" } },
        { id: "c-kha", native: "ਖ", onsetIso: "kh", onsetPhonetic: "kh", group: "Velar", example: { native: "ਖਰਗੋਸ਼", iso: "khargoś", phonetic: "khargosh", english: "rabbit" } },
        { id: "c-ga", native: "ਗ", onsetIso: "g", onsetPhonetic: "g", group: "Velar", example: { native: "ਗਾਂ", iso: "gāṁ", phonetic: "gaan", english: "cow" } },
        { id: "c-gha", native: "ਘ", onsetIso: "gh", onsetPhonetic: "gh", group: "Velar", example: { native: "ਘਰ", iso: "ghar", phonetic: "ghar", english: "house" } },
        { id: "c-nga", native: "ਙ", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar" },
        { id: "c-ca", native: "ਚ", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "ਚਮਚਾ", iso: "camcā", phonetic: "chamchaa", english: "spoon" } },
        { id: "c-cha", native: "ਛ", onsetIso: "ch", onsetPhonetic: "chh", group: "Palatal", example: { native: "ਛਤਰੀ", iso: "chatrī", phonetic: "chhatree", english: "umbrella" } },
        { id: "c-ja", native: "ਜ", onsetIso: "j", onsetPhonetic: "j", group: "Palatal", example: { native: "ਜਹਾਜ਼", iso: "jahāz", phonetic: "jahaaz", english: "ship" } },
        { id: "c-jha", native: "ਝ", onsetIso: "jh", onsetPhonetic: "jh", group: "Palatal", example: { native: "ਝੰਡਾ", iso: "jhaṁḍā", phonetic: "jhandaa", english: "flag" } },
        { id: "c-nya", native: "ਞ", onsetIso: "ñ", onsetPhonetic: "ny", group: "Palatal" },
        { id: "c-tta", native: "ਟ", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "ਟਮਾਟਰ", iso: "ṭamāṭar", phonetic: "tamaatar", english: "tomato" } },
        { id: "c-ttha", native: "ਠ", onsetIso: "ṭh", onsetPhonetic: "th", group: "Retroflex", example: { native: "ਠੰਡ", iso: "ṭhaṁḍ", phonetic: "thand", english: "cold (weather)" } },
        { id: "c-dda", native: "ਡ", onsetIso: "ḍ", onsetPhonetic: "d", group: "Retroflex", example: { native: "ਡੱਬਾ", iso: "ḍabbā", phonetic: "dabbaa", english: "box" } },
        { id: "c-ddha", native: "ਢ", onsetIso: "ḍh", onsetPhonetic: "dh", group: "Retroflex", example: { native: "ਢੋਲ", iso: "ḍhol", phonetic: "dhol", english: "drum" } },
        { id: "c-nna", native: "ਣ", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "ਪਾਣੀ", iso: "pāṇī", phonetic: "paanee", english: "water" } },
        { id: "c-ta", native: "ਤ", onsetIso: "t", onsetPhonetic: "t", group: "Dental", example: { native: "ਤਾਰਾ", iso: "tārā", phonetic: "taaraa", english: "star" } },
        { id: "c-tha", native: "ਥ", onsetIso: "th", onsetPhonetic: "th", group: "Dental", example: { native: "ਥਾਲੀ", iso: "thālī", phonetic: "thaalee", english: "plate" } },
        { id: "c-da", native: "ਦ", onsetIso: "d", onsetPhonetic: "d", group: "Dental", example: { native: "ਦੁੱਧ", iso: "duddh", phonetic: "duddh", english: "milk" } },
        { id: "c-dha", native: "ਧ", onsetIso: "dh", onsetPhonetic: "dh", group: "Dental", example: { native: "ਧੁੱਪ", iso: "dhupp", phonetic: "dhupp", english: "sunshine" } },
        { id: "c-na", native: "ਨ", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "ਨੱਕ", iso: "nakk", phonetic: "nakk", english: "nose" } },
        { id: "c-pa", native: "ਪ", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "ਪਤੰਗ", iso: "pataṁg", phonetic: "patang", english: "kite" } },
        { id: "c-pha", native: "ਫ", onsetIso: "ph", onsetPhonetic: "ph", group: "Labial", example: { native: "ਫਲ", iso: "phal", phonetic: "phal", english: "fruit" } },
        { id: "c-ba", native: "ਬ", onsetIso: "b", onsetPhonetic: "b", group: "Labial", example: { native: "ਬੱਕਰੀ", iso: "bakkrī", phonetic: "bakkree", english: "goat" } },
        { id: "c-bha", native: "ਭ", onsetIso: "bh", onsetPhonetic: "bh", group: "Labial", example: { native: "ਭਾਲੂ", iso: "bhālū", phonetic: "bhaaloo", english: "bear" } },
        { id: "c-ma", native: "ਮ", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "ਮੱਛੀ", iso: "macchī", phonetic: "machhee", english: "fish" } },
        { id: "c-ya", native: "ਯ", onsetIso: "y", onsetPhonetic: "y", group: "Approximant", example: { native: "ਯਾਰ", iso: "yār", phonetic: "yaar", english: "friend" } },
        { id: "c-ra", native: "ਰ", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "ਰੋਟੀ", iso: "roṭī", phonetic: "rotee", english: "bread (roti)" } },
        { id: "c-la", native: "ਲ", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "ਲੱਤ", iso: "latt", phonetic: "latt", english: "leg" } },
        { id: "c-va", native: "ਵ", onsetIso: "v", onsetPhonetic: "v", group: "Approximant", example: { native: "ਵਾਲ", iso: "vāl", phonetic: "vaal", english: "hair" } },
        { id: "c-rda", native: "ੜ", onsetIso: "ṛ", onsetPhonetic: "r", group: "Other", example: { native: "ਕੁੜੀ", iso: "kuṛī", phonetic: "kuree", english: "girl" } },
        // ਪੈਰ ਬਿੰਦੀ letters (dot below)
        { id: "c-sha", native: "ਸ਼", onsetIso: "ś", onsetPhonetic: "sh", group: "Other", example: { native: "ਸ਼ੇਰ", iso: "śer", phonetic: "sher", english: "lion" } },
        { id: "c-khha", native: "ਖ਼", onsetIso: "k͟h", onsetPhonetic: "kh", group: "Other", example: { native: "ਖ਼ੁਸ਼", iso: "k͟huś", phonetic: "khush", english: "happy" } },
        { id: "c-ghha", native: "ਗ਼", onsetIso: "ġ", onsetPhonetic: "gh", group: "Other", example: { native: "ਗ਼ਰੀਬ", iso: "ġarīb", phonetic: "ghareeb", english: "poor" } },
        { id: "c-za", native: "ਜ਼", onsetIso: "z", onsetPhonetic: "z", group: "Other", example: { native: "ਜ਼ਮੀਨ", iso: "zamīn", phonetic: "zameen", english: "land" } },
        { id: "c-fa", native: "ਫ਼", onsetIso: "f", onsetPhonetic: "f", group: "Other", example: { native: "ਫ਼ਰਸ਼", iso: "farś", phonetic: "farsh", english: "floor" } },
        { id: "c-lla", native: "ਲ਼", onsetIso: "ḷ", onsetPhonetic: "l", group: "Other", example: { native: "ਕਾਲ਼ਾ", iso: "kāḷā", phonetic: "kaalaa", english: "black" } },
    ],
    modifiers: [
        { id: "mod-tippi", native: "ੰ", iso: "ṁ", phonetic: "n", english: "Tippi (ਟਿੱਪੀ) — nasal 'n'/'m', used with short vowels and ਮੁਕਤਾ", example: { native: "ਪੰਜ", iso: "paṁj", phonetic: "panj", english: "five" } },
        { id: "mod-bindi", native: "ਂ", iso: "ṁ", phonetic: "n", english: "Bindi (ਬਿੰਦੀ) — nasalizes long vowels, e.g. ਮਾਂ (maan)", example: { native: "ਮਾਂ", iso: "māṁ", phonetic: "maan", english: "mother" } },
        { id: "mod-addak", native: "ੱ", iso: "(addak)", phonetic: "(addak)", english: "Addak (ਅੱਧਕ) — doubles the following consonant", example: { native: "ਬੱਚਾ", iso: "baccā", phonetic: "bachchaa", english: "child" } },
        { id: "mod-nukta", native: "਼", iso: "(nukta)", phonetic: "(nukta)", english: "Pair bindi (ਪੈਰ ਬਿੰਦੀ) / nukta — dot below that changes the sound: ਸ → ਸ਼ (sh), ਜ → ਜ਼ (z), ਫ → ਫ਼ (f)", example: { native: "ਸ਼ਹਿਰ", iso: "śahir", phonetic: "shahir", english: "city" } },
        { id: "mod-virama", native: "੍", iso: "(halant)", phonetic: "(halant)", english: "Halant (ਹਲੰਤ) / virama — forms the subjoined (ਪੈਰ) letters ੍ਰ ੍ਹ ੍ਵ", example: { native: "ਪ੍ਰਧਾਨ", iso: "pradhān", phonetic: "pradhaan", english: "president" } },
    ],
    // ਦੁੱਤ ਅੱਖਰ — conjuncts (subjoined ੍ਰ ੍ਹ ੍ਵ written in the foot of the letter)
    conjuncts: [
        { id: "conj-pra", native: "ਪ੍ਰ", iso: "pra", phonetic: "pra", english: "p + subjoined r", example: { native: "ਪ੍ਰੇਮ", iso: "prem", phonetic: "prem", english: "love" } },
        { id: "conj-tra", native: "ਤ੍ਰ", iso: "tra", phonetic: "tra", english: "t + subjoined r", example: { native: "ਤ੍ਰੇਲ", iso: "trel", phonetic: "trel", english: "dew" } },
        { id: "conj-gra", native: "ਗ੍ਰ", iso: "gra", phonetic: "gra", english: "g + subjoined r", example: { native: "ਗ੍ਰੰਥ", iso: "graṁth", phonetic: "granth", english: "holy book" } },
        { id: "conj-kra", native: "ਕ੍ਰ", iso: "kra", phonetic: "kra", english: "k + subjoined r", example: { native: "ਕ੍ਰਿਪਾ", iso: "kripā", phonetic: "kripaa", english: "kindness / grace" } },
        { id: "conj-sra", native: "ਸ੍ਰ", iso: "sra", phonetic: "sra", english: "s + subjoined r", example: { native: "ਸ੍ਰੀ", iso: "srī", phonetic: "sree", english: "Sri (honorific)" } },
        { id: "conj-rrha", native: "ੜ੍ਹ", iso: "ṛha", phonetic: "rha", english: "ṛ + subjoined h (adds a tone)", example: { native: "ਪੜ੍ਹਨਾ", iso: "paṛhnā", phonetic: "parhnaa", english: "to read" } },
        { id: "conj-nha", native: "ਨ੍ਹ", iso: "nha", phonetic: "nha", english: "n + subjoined h (adds a tone)", example: { native: "ਨ੍ਹਾਉਣਾ", iso: "nhāuṇā", phonetic: "nhaaunaa", english: "to bathe" } },
        { id: "conj-sva", native: "ਸ੍ਵ", iso: "sva", phonetic: "sva", english: "s + subjoined v (formal / older spelling)", example: { native: "ਸ੍ਵਰ", iso: "svar", phonetic: "svar", english: "vowel / musical note" } },
    ],
    comboConsonants: ["c-ka", "c-ga", "c-ca", "c-ja", "c-ta", "c-da", "c-na", "c-pa", "c-ba", "c-ma", "c-ra", "c-la"],
    labels: {
        vowels: "ਸਵਰ (Vowels)",
        consonants: "ਵਿਅੰਜਨ (Consonants)",
        combinations: "ਮੁਹਾਰਨੀ (Muharni)",
        conjuncts: "ਦੁੱਤ ਅੱਖਰ (Conjuncts)",
        matraExample: "ਕ",
    },
};
