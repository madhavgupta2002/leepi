import type { AlphabetData } from "@/lib/alphabet-types";

// Hand-curated Tamil alphabet: 12 உயிர் (vowels), 18 மெய் (consonants), ஆய்தம்,
// plus the Grantha letters ஜ ஷ ஸ ஹ க்ஷ used in loanwords (grouped as "Other").
// Consonants are listed in their உயிர்மெய் "a" form (க = ka) so that consonant +
// vowel sign gives the combination; the pure form (க்) carries the புள்ளி.
// - iso: ISO 15919 (ழ = ḻ, ள = ḷ, ற = ṟ, ன = ṉ, ஃ = ḵ).
// - phonetic: how Tamil sounds — stops are voiced between vowels / after nasals
//   (கடல் = kadal, பந்து = pandhu), த = "th", ச often "s", ழ = "zh".
// Ids follow the shared scheme (v-a, c-ka, mod-virama, conj-kka) — do not rename.
export const ALPHABET: AlphabetData = {
    // உயிர் எழுத்துக்கள் — vowels
    vowels: [
        { id: "v-a", native: "அ", sign: "", iso: "a", phonetic: "a", example: { native: "அம்மா", iso: "ammā", phonetic: "ammaa", english: "mother" } },
        { id: "v-aa", native: "ஆ", sign: "ா", iso: "ā", phonetic: "aa", example: { native: "ஆடு", iso: "āṭu", phonetic: "aadu", english: "goat" } },
        { id: "v-i", native: "இ", sign: "ி", iso: "i", phonetic: "i", example: { native: "இலை", iso: "ilai", phonetic: "ilai", english: "leaf" } },
        { id: "v-ii", native: "ஈ", sign: "ீ", iso: "ī", phonetic: "ee", example: { native: "ஈ", iso: "ī", phonetic: "ee", english: "housefly" } },
        { id: "v-u", native: "உ", sign: "ு", iso: "u", phonetic: "u", example: { native: "உப்பு", iso: "uppu", phonetic: "uppu", english: "salt" } },
        { id: "v-uu", native: "ஊ", sign: "ூ", iso: "ū", phonetic: "oo", example: { native: "ஊஞ்சல்", iso: "ūñcal", phonetic: "oonjal", english: "swing" } },
        { id: "v-e", native: "எ", sign: "ெ", iso: "e", phonetic: "e", example: { native: "எலி", iso: "eli", phonetic: "eli", english: "rat" } },
        { id: "v-ee", native: "ஏ", sign: "ே", iso: "ē", phonetic: "ae", example: { native: "ஏணி", iso: "ēṇi", phonetic: "aeni", english: "ladder" } },
        { id: "v-ai", native: "ஐ", sign: "ை", iso: "ai", phonetic: "ai", example: { native: "ஐந்து", iso: "aintu", phonetic: "aindhu", english: "five" } },
        { id: "v-o", native: "ஒ", sign: "ொ", iso: "o", phonetic: "o", example: { native: "ஒட்டகம்", iso: "oṭṭakam", phonetic: "ottagam", english: "camel" } },
        { id: "v-oo", native: "ஓ", sign: "ோ", iso: "ō", phonetic: "oo", example: { native: "ஓநாய்", iso: "ōnāy", phonetic: "oonaay", english: "wolf" } },
        { id: "v-au", native: "ஔ", sign: "ௌ", iso: "au", phonetic: "au", example: { native: "ஔவை", iso: "auvai", phonetic: "auvai", english: "Auvaiyar (Tamil poet)" } },
    ],
    // மெய் எழுத்துக்கள் — consonants (வல்லினம், மெல்லினம், இடையினம்) + Grantha
    consonants: [
        { id: "c-ka", native: "க", onsetIso: "k", onsetPhonetic: "k", group: "Velar", example: { native: "கடல்", iso: "kaṭal", phonetic: "kadal", english: "sea" } },
        { id: "c-nga", native: "ங", onsetIso: "ṅ", onsetPhonetic: "ng", group: "Velar", example: { native: "சங்கு", iso: "caṅku", phonetic: "sangu", english: "conch" } },
        { id: "c-ca", native: "ச", onsetIso: "c", onsetPhonetic: "ch", group: "Palatal", example: { native: "சட்டை", iso: "caṭṭai", phonetic: "sattai", english: "shirt" } },
        { id: "c-nya", native: "ஞ", onsetIso: "ñ", onsetPhonetic: "ny", group: "Palatal", example: { native: "ஞாயிறு", iso: "ñāyiṟu", phonetic: "nyaayiru", english: "sun / Sunday" } },
        { id: "c-tta", native: "ட", onsetIso: "ṭ", onsetPhonetic: "t", group: "Retroflex", example: { native: "பட்டம்", iso: "paṭṭam", phonetic: "pattam", english: "kite" } },
        { id: "c-nna", native: "ண", onsetIso: "ṇ", onsetPhonetic: "n", group: "Retroflex", example: { native: "கண்", iso: "kaṇ", phonetic: "kan", english: "eye" } },
        { id: "c-ta", native: "த", onsetIso: "t", onsetPhonetic: "th", group: "Dental", example: { native: "தண்ணீர்", iso: "taṇṇīr", phonetic: "thanneer", english: "water" } },
        { id: "c-na", native: "ந", onsetIso: "n", onsetPhonetic: "n", group: "Dental", example: { native: "நண்டு", iso: "naṇṭu", phonetic: "nandu", english: "crab" } },
        { id: "c-pa", native: "ப", onsetIso: "p", onsetPhonetic: "p", group: "Labial", example: { native: "பழம்", iso: "paḻam", phonetic: "pazham", english: "fruit" } },
        { id: "c-ma", native: "ம", onsetIso: "m", onsetPhonetic: "m", group: "Labial", example: { native: "மரம்", iso: "maram", phonetic: "maram", english: "tree" } },
        { id: "c-ya", native: "ய", onsetIso: "y", onsetPhonetic: "y", group: "Approximant", example: { native: "யானை", iso: "yāṉai", phonetic: "yaanai", english: "elephant" } },
        { id: "c-ra", native: "ர", onsetIso: "r", onsetPhonetic: "r", group: "Approximant", example: { native: "இரவு", iso: "iravu", phonetic: "iravu", english: "night" } },
        { id: "c-la", native: "ல", onsetIso: "l", onsetPhonetic: "l", group: "Approximant", example: { native: "பல்", iso: "pal", phonetic: "pal", english: "tooth" } },
        { id: "c-va", native: "வ", onsetIso: "v", onsetPhonetic: "v", group: "Approximant", example: { native: "வண்டி", iso: "vaṇṭi", phonetic: "vandi", english: "cart" } },
        { id: "c-zha", native: "ழ", onsetIso: "ḻ", onsetPhonetic: "zh", group: "Other", example: { native: "மழை", iso: "maḻai", phonetic: "mazhai", english: "rain" } },
        { id: "c-lla", native: "ள", onsetIso: "ḷ", onsetPhonetic: "l", group: "Other", example: { native: "பள்ளி", iso: "paḷḷi", phonetic: "palli", english: "school" } },
        { id: "c-rra", native: "ற", onsetIso: "ṟ", onsetPhonetic: "r", group: "Other", example: { native: "ஆறு", iso: "āṟu", phonetic: "aaru", english: "river" } },
        { id: "c-nnna", native: "ன", onsetIso: "ṉ", onsetPhonetic: "n", group: "Other", example: { native: "மீன்", iso: "mīṉ", phonetic: "meen", english: "fish" } },
        // கிரந்த எழுத்துக்கள் — Grantha letters for Sanskrit / loanwords
        { id: "c-ja", native: "ஜ", onsetIso: "j", onsetPhonetic: "j", group: "Other", example: { native: "ஜன்னல்", iso: "jaṉṉal", phonetic: "jannal", english: "window" } },
        { id: "c-ssa", native: "ஷ", onsetIso: "ṣ", onsetPhonetic: "sh", group: "Other", example: { native: "விஷம்", iso: "viṣam", phonetic: "visham", english: "poison" } },
        { id: "c-sa", native: "ஸ", onsetIso: "s", onsetPhonetic: "s", group: "Other", example: { native: "பஸ்", iso: "pas", phonetic: "bas", english: "bus" } },
        { id: "c-ha", native: "ஹ", onsetIso: "h", onsetPhonetic: "h", group: "Other", example: { native: "மஹான்", iso: "mahāṉ", phonetic: "mahaan", english: "great soul / saint" } },
        { id: "c-ksha", native: "க்ஷ", onsetIso: "kṣ", onsetPhonetic: "ksh", group: "Other", example: { native: "லக்ஷ்மி", iso: "lakṣmi", phonetic: "lakshmi", english: "Lakshmi (goddess)" } },
    ],
    modifiers: [
        { id: "mod-virama", native: "்", iso: "(pulli)", phonetic: "(pulli)", english: "Pulli (புள்ளி) — dot that removes the inherent 'a': க → க் (k)", example: { native: "பால்", iso: "pāl", phonetic: "paal", english: "milk" } },
        { id: "mod-aytham", native: "ஃ", iso: "ḵ", phonetic: "h", english: "Aytham (ஆய்த எழுத்து) — special letter, a soft guttural 'h' before a consonant", example: { native: "எஃகு", iso: "eḵku", phonetic: "ehku", english: "steel" } },
    ],
    // மெய்ம்மயக்கம் — consonant clusters, always written with a visible pulli
    conjuncts: [
        { id: "conj-kka", native: "க்க", iso: "kka", phonetic: "kka", english: "double k", example: { native: "அக்கா", iso: "akkā", phonetic: "akkaa", english: "elder sister" } },
        { id: "conj-nga", native: "ங்க", iso: "ṅka", phonetic: "nga", english: "ṅ + k, sounds 'ng'", example: { native: "தங்கம்", iso: "taṅkam", phonetic: "thangam", english: "gold" } },
        { id: "conj-nja", native: "ஞ்ச", iso: "ñca", phonetic: "nja", english: "ñ + c, sounds 'nj'", example: { native: "மஞ்சள்", iso: "mañcaḷ", phonetic: "manjal", english: "turmeric / yellow" } },
        { id: "conj-tta", native: "ட்ட", iso: "ṭṭa", phonetic: "tta", english: "double ṭ", example: { native: "வட்டம்", iso: "vaṭṭam", phonetic: "vattam", english: "circle" } },
        { id: "conj-nda", native: "ண்ட", iso: "ṇṭa", phonetic: "nda", english: "ṇ + ṭ, sounds 'nd'", example: { native: "வண்டு", iso: "vaṇṭu", phonetic: "vandu", english: "beetle" } },
        { id: "conj-ndha", native: "ந்த", iso: "nta", phonetic: "ndha", english: "n + t, sounds 'ndh'", example: { native: "பந்து", iso: "pantu", phonetic: "pandhu", english: "ball" } },
        { id: "conj-mba", native: "ம்ப", iso: "mpa", phonetic: "mba", english: "m + p, sounds 'mb'", example: { native: "பாம்பு", iso: "pāmpu", phonetic: "paambu", english: "snake" } },
        { id: "conj-rra", native: "ற்ற", iso: "ṟṟa", phonetic: "tra", english: "double ṟ, sounds 'tr'", example: { native: "காற்று", iso: "kāṟṟu", phonetic: "kaatru", english: "wind" } },
        { id: "conj-lla", native: "ல்ல", iso: "lla", phonetic: "lla", english: "double l", example: { native: "நல்ல", iso: "nalla", phonetic: "nalla", english: "good" } },
    ],
    comboConsonants: ["c-ka", "c-ca", "c-tta", "c-ta", "c-na", "c-pa", "c-ma", "c-ya", "c-ra", "c-la", "c-va", "c-zha"],
    labels: {
        vowels: "உயிர் எழுத்துக்கள் (Vowels)",
        consonants: "மெய் எழுத்துக்கள் (Consonants)",
        combinations: "உயிர்மெய் எழுத்துக்கள் (Combinations)",
        conjuncts: "மெய்ம்மயக்கம் (Clusters)",
        matraExample: "க",
    },
};
