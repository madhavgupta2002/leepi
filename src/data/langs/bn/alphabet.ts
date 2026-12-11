import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Bengali (Bangla) alphabet. Single-letter romanizations are
// curated, not auto-transliterated.
// - iso: ISO 15919 letter-by-letter (অ = a, ব = b, য = y, য় = ẏ), with the
//   unpronounced final inherent vowel dropped (কলম = kalam).
// - phonetic: how Bengali actually sounds — the inherent vowel অ is "o"
//   (কলম = kolom), ঐ = "oi", ঔ = "ou", য = "j".
//   ও / ো is also phonetic "o" (ভালো = bhalo), so ক and কো are both "ko" in
//   phonetic. This is deliberate: it is how Bengali is commonly romanized and
//   it matches the word list (ঘর = ghor, দোলা = dola); an ASCII-only spelling
//   that splits them ("aw", "oh") would read worse in every word. The ISO
//   scheme keeps them apart (ka / ko), and the quiz never offers two options
//   that share either romanization (src/lib/quiz.ts).
// Dotted letters ড় ঢ় য় are stored in NFC form (base + ় U+09BC), as in real text.
// Ids follow the shared scheme (v-a, c-ka, mod-anusvara, conj-tra) — do not rename.
export const ALPHABET: AlphabetData = {
    // স্বরবর্ণ — vowels
    vowels: [
        { id: "v-a", native: "অ", sign: "", iso: "a", phonetic: "o", example: { native: "অজগর", iso: "ajagar", phonetic: "ojogor", english: "python" } },
        { id: "v-aa", native: "আ", sign: "া", iso: "ā", phonetic: "aa", example: { native: "আম", iso: "ām", phonetic: "aam", english: "mango" } },
        { id: "v-i", native: "ই", sign: "ি", iso: "i", phonetic: "i", example: { native: "ইঁদুর", iso: "im̐dur", phonetic: "indur", english: "mouse" } },
        { id: "v-ii", native: "ঈ", sign: "ী", iso: "ī", phonetic: "ee", example: { native: "ঈগল", iso: "īgal", phonetic: "eegol", english: "eagle" } },
        { id: "v-u", native: "উ", sign: "ু", iso: "u", phonetic: "u", example: { native: "উট", iso: "uṭ", phonetic: "ut", english: "camel" } },
        { id: "v-uu", native: "ঊ", sign: "ূ", iso: "ū", phonetic: "oo", example: { native: "ঊষা", iso: "ūṣā", phonetic: "oosha", english: "dawn" } },
        { id: "v-ru", native: "ঋ", sign: "ৃ", iso: "r̥", phonetic: "ri", example: { native: "ঋষি", iso: "r̥ṣi", phonetic: "rishi", english: "sage" } },
        { id: "v-e", native: "এ", sign: "ে", iso: "e", phonetic: "e", example: { native: "এক", iso: "ek", phonetic: "ek", english: "one" } },
        { id: "v-ai", native: "ঐ", sign: "ৈ", iso: "ai", phonetic: "oi", example: { native: "ঐরাবত", iso: "airābat", phonetic: "oiraabot", english: "Airavata (Indra's elephant)" } },
        { id: "v-o", native: "ও", sign: "ো", iso: "o", phonetic: "o", example: { native: "ওজন", iso: "ojan", phonetic: "ojon", english: "weight" } },
        { id: "v-au", native: "ঔ", sign: "ৌ", iso: "au", phonetic: "ou", example: { native: "ঔষধ", iso: "auṣadh", phonetic: "oushodh", english: "medicine" } },
    ],
    // ব্যঞ্জনবর্ণ — consonants
    consonants: [
        { id: "c-ka", native: "ক", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "কলম", iso: "kalam", phonetic: "kolom", english: "pen" } },
        { id: "c-kha", native: "খ", onsetIso: "kh", onsetPhonetic: "kh", group: "Velar", example: { native: "খরগোশ", iso: "khargoś", phonetic: "khorgosh", english: "rabbit" } },
        { id: "c-ga", native: "গ", onsetIso: "g", onsetPhonetic: "g", group: "Velar", example: { native: "গরু", iso: "garu", phonetic: "goru", english: "cow" } },
        { id: "c-gha", native: "ঘ", onsetIso: "gh", onsetPhonetic: "gh", group: "Velar", example: { native: "ঘর", iso: "ghar", phonetic: "ghor", english: "room / house" } },
        { id: "c-nga", native: "ঙ", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar", example: { native: "ব্যাঙ", iso: "byāṅ", phonetic: "byang", english: "frog" } },
        { id: "c-ca", native: "চ", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "চশমা", iso: "caśmā", phonetic: "choshmaa", english: "spectacles" } },
        { id: "c-cha", native: "ছ", onsetIso: "ch", onsetPhonetic: "chh", group: "Palatal", example: { native: "ছাতা", iso: "chātā", phonetic: "chhaataa", english: "umbrella" } },
        { id: "c-ja", native: "জ", onsetIso: "j", onsetPhonetic: "j", group: "Palatal", example: { native: "জল", iso: "jal", phonetic: "jol", english: "water" } },
        { id: "c-jha", native: "ঝ", onsetIso: "jh", onsetPhonetic: "jh", group: "Palatal", example: { native: "ঝড়", iso: "jhaṛ", phonetic: "jhor", english: "storm" } },
        { id: "c-nya", native: "ঞ", onsetIso: "ñ", onsetPhonetic: "ny", group: "Palatal", example: { native: "চঞ্চল", iso: "cañcal", phonetic: "chonchol", english: "restless" } },
        { id: "c-tta", native: "ট", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "টমেটো", iso: "ṭameṭo", phonetic: "tometo", english: "tomato" } },
        { id: "c-ttha", native: "ঠ", onsetIso: "ṭh", onsetPhonetic: "th", group: "Retroflex", example: { native: "ঠোঁট", iso: "ṭhom̐ṭ", phonetic: "thont", english: "lips" } },
        { id: "c-dda", native: "ড", onsetIso: "ḍ", onsetPhonetic: "d", group: "Retroflex", example: { native: "ডাল", iso: "ḍāl", phonetic: "daal", english: "lentils" } },
        { id: "c-ddha", native: "ঢ", onsetIso: "ḍh", onsetPhonetic: "dh", group: "Retroflex", example: { native: "ঢাক", iso: "ḍhāk", phonetic: "dhaak", english: "big drum (dhak)" } },
        { id: "c-nna", native: "ণ", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "হরিণ", iso: "hariṇ", phonetic: "horin", english: "deer" } },
        { id: "c-ta", native: "ত", onsetIso: "t", onsetPhonetic: "t", group: "Dental", example: { native: "তবলা", iso: "tablā", phonetic: "toblaa", english: "tabla (drums)" } },
        { id: "c-tha", native: "থ", onsetIso: "th", onsetPhonetic: "th", group: "Dental", example: { native: "থালা", iso: "thālā", phonetic: "thaalaa", english: "plate" } },
        { id: "c-da", native: "দ", onsetIso: "d", onsetPhonetic: "d", group: "Dental", example: { native: "দাঁত", iso: "dām̐t", phonetic: "daant", english: "tooth" } },
        { id: "c-dha", native: "ধ", onsetIso: "dh", onsetPhonetic: "dh", group: "Dental", example: { native: "ধান", iso: "dhān", phonetic: "dhaan", english: "paddy (rice plant)" } },
        { id: "c-na", native: "ন", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "নদী", iso: "nadī", phonetic: "nodee", english: "river" } },
        { id: "c-pa", native: "প", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "পাখি", iso: "pākhi", phonetic: "paakhi", english: "bird" } },
        { id: "c-pha", native: "ফ", onsetIso: "ph", onsetPhonetic: "ph", group: "Labial", example: { native: "ফুল", iso: "phul", phonetic: "phul", english: "flower" } },
        { id: "c-ba", native: "ব", onsetIso: "b", onsetPhonetic: "b", group: "Labial", example: { native: "বাঘ", iso: "bāgh", phonetic: "baagh", english: "tiger" } },
        { id: "c-bha", native: "ভ", onsetIso: "bh", onsetPhonetic: "bh", group: "Labial", example: { native: "ভালুক", iso: "bhāluk", phonetic: "bhaaluk", english: "bear" } },
        { id: "c-ma", native: "ম", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "মাছ", iso: "māch", phonetic: "maachh", english: "fish" } },
        { id: "c-ya", native: "য", onsetIso: "y", onsetPhonetic: "j", group: "Approximant", example: { native: "যাত্রা", iso: "yātrā", phonetic: "jaatraa", english: "journey" } },
        { id: "c-ra", native: "র", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "রথ", iso: "rath", phonetic: "roth", english: "chariot" } },
        { id: "c-la", native: "ল", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "লেবু", iso: "lebu", phonetic: "lebu", english: "lemon" } },
        { id: "c-sha", native: "শ", onsetIso: "ś", onsetPhonetic: "sh", group: "Sibilant", example: { native: "শসা", iso: "śasā", phonetic: "shoshaa", english: "cucumber" } },
        { id: "c-ssa", native: "ষ", onsetIso: "ṣ", onsetPhonetic: "sh", group: "Sibilant", example: { native: "ষোলো", iso: "ṣolo", phonetic: "sholo", english: "sixteen" } },
        { id: "c-sa", native: "স", onsetIso: "s", onsetPhonetic: "s", group: "Sibilant", example: { native: "সাপ", iso: "sāp", phonetic: "shaap", english: "snake" } },
        { id: "c-ha", native: "হ", onsetIso: "h", onsetPhonetic: "h", group: "Sibilant", example: { native: "হাতি", iso: "hāti", phonetic: "haati", english: "elephant" } },
        { id: "c-rda", native: "ড়", onsetIso: "ṛ", onsetPhonetic: "r", group: "Other", example: { native: "পাহাড়", iso: "pāhāṛ", phonetic: "paahaar", english: "hill / mountain" } },
        { id: "c-rdha", native: "ঢ়", onsetIso: "ṛh", onsetPhonetic: "rh", group: "Other", example: { native: "আষাঢ়", iso: "āṣāṛh", phonetic: "aashaarh", english: "Asharh (monsoon month)" } },
        { id: "c-ya-dot", native: "য়", onsetIso: "ẏ", onsetPhonetic: "y", group: "Other", example: { native: "ময়ূর", iso: "maẏūr", phonetic: "moyoor", english: "peacock" } },
    ],
    modifiers: [
        { id: "mod-anusvara", native: "ং", iso: "ṁ", phonetic: "ng", english: "Anusvara (অনুস্বার) — nasal 'ng' sound, e.g. অং (ong)", example: { native: "বাংলা", iso: "bāṁlā", phonetic: "baanglaa", english: "Bengali (language)" } },
        { id: "mod-visarga", native: "ঃ", iso: "ḥ", phonetic: "h", english: "Visarga (বিসর্গ) — doubles the next consonant or adds a breathy 'h'", example: { native: "দুঃখ", iso: "duḥkh", phonetic: "dukkho", english: "sorrow" } },
        { id: "mod-candrabindu", native: "ঁ", iso: "m̐", phonetic: "n", english: "Candrabindu (চন্দ্রবিন্দু) — nasalizes the vowel, e.g. আঁ (aan)", example: { native: "চাঁদ", iso: "cām̐d", phonetic: "chaand", english: "moon" } },
        { id: "mod-virama", native: "্", iso: "(hasanta)", phonetic: "(hasanta)", english: "Hasanta (হসন্ত) — removes the inherent vowel; joins consonants into যুক্তবর্ণ", example: { native: "ধন্যবাদ", iso: "dhanyabād", phonetic: "dhonnobaad", english: "thank you" } },
        { id: "mod-khanda-ta", native: "ৎ", iso: "t", phonetic: "t", english: "Khanda ta (খণ্ড ত) — a final 't' with no vowel after it", example: { native: "হঠাৎ", iso: "haṭhāt", phonetic: "hothaat", english: "suddenly" } },
    ],
    // যুক্তবর্ণ — conjuncts
    conjuncts: [
        { id: "conj-ksha", native: "ক্ষ", iso: "kṣa", phonetic: "kkho", english: "k + ṣ, pronounced 'kh' (doubled in the middle of a word)", example: { native: "ক্ষমা", iso: "kṣamā", phonetic: "khomaa", english: "forgiveness" } },
        { id: "conj-kta", native: "ক্ত", iso: "kta", phonetic: "kto", english: "k + t cluster", example: { native: "রক্ত", iso: "rakta", phonetic: "rokto", english: "blood" } },
        { id: "conj-nta", native: "ন্ত", iso: "nta", phonetic: "nto", english: "n + t cluster", example: { native: "শান্ত", iso: "śānta", phonetic: "shaanto", english: "calm" } },
        { id: "conj-nda", native: "ন্দ", iso: "nda", phonetic: "ndo", english: "n + d cluster", example: { native: "সুন্দর", iso: "sundar", phonetic: "shundor", english: "beautiful" } },
        { id: "conj-sta", native: "স্ত", iso: "sta", phonetic: "sto", english: "s + t cluster", example: { native: "রাস্তা", iso: "rāstā", phonetic: "raastaa", english: "road" } },
        { id: "conj-mba", native: "ম্ব", iso: "mba", phonetic: "mbo", english: "m + b cluster", example: { native: "লম্বা", iso: "lambā", phonetic: "lombaa", english: "tall / long" } },
        { id: "conj-nga", native: "ঙ্গ", iso: "ṅga", phonetic: "ngo", english: "ṅ + g cluster", example: { native: "সঙ্গে", iso: "saṅge", phonetic: "shonge", english: "with" } },
        { id: "conj-tra", native: "ত্র", iso: "tra", phonetic: "tro", english: "t + r (r-phala below)", example: { native: "ছাত্র", iso: "chātra", phonetic: "chhaatro", english: "student" } },
        { id: "conj-pra", native: "প্র", iso: "pra", phonetic: "pro", english: "p + r (r-phala below)", example: { native: "প্রথম", iso: "pratham", phonetic: "prothom", english: "first" } },
        { id: "conj-jnya", native: "জ্ঞ", iso: "jña", phonetic: "gyo", english: "j + ñ, pronounced 'gy' at the start of a word", example: { native: "জ্ঞান", iso: "jñān", phonetic: "gyaan", english: "knowledge" } },
    ],
    comboConsonants: ["c-ka", "c-ga", "c-ca", "c-ja", "c-ta", "c-da", "c-na", "c-pa", "c-ba", "c-ma", "c-ra", "c-la"],
    labels: {
        vowels: "স্বরবর্ণ (Vowels)",
        consonants: "ব্যঞ্জনবর্ণ (Consonants)",
        // কার-যুক্ত বর্ণ = letters joined with a কার (vowel sign): ক কা কি কী … (no single standard primer term; কার / কারচিহ্ন alone means the vowel signs themselves).
        combinations: "কার-যুক্ত বর্ণ (Combinations)",
        conjuncts: "যুক্তবর্ণ (Conjuncts)",
        matraExample: "ক",
    },
};
