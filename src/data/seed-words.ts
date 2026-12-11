// Curated beginner word seed (Telugu + English meaning + category).
// Romanizations are generated at build time by scripts/build-data.ts, so they
// stay consistent with the transliteration rules used across the app.
export interface SeedWord {
    native: string;
    english: string;
    category: string;
}

export const SEED_WORDS: SeedWord[] = [
    // People & family
    { native: "అమ్మ", english: "mother", category: "people" },
    { native: "నాన్న", english: "father", category: "people" },
    { native: "అక్క", english: "elder sister", category: "people" },
    { native: "అన్న", english: "elder brother", category: "people" },
    { native: "తమ్ముడు", english: "younger brother", category: "people" },
    { native: "చెల్లి", english: "younger sister", category: "people" },
    { native: "బిడ్డ", english: "child", category: "people" },
    { native: "స్నేహితుడు", english: "friend", category: "people" },
    { native: "మనిషి", english: "person", category: "people" },
    { native: "గురువు", english: "teacher", category: "people" },

    // Nature
    { native: "నీరు", english: "water", category: "nature" },
    { native: "నిప్పు", english: "fire", category: "nature" },
    { native: "గాలి", english: "wind", category: "nature" },
    { native: "ఆకాశం", english: "sky", category: "nature" },
    { native: "సూర్యుడు", english: "sun", category: "nature" },
    { native: "చంద్రుడు", english: "moon", category: "nature" },
    { native: "నక్షత్రం", english: "star", category: "nature" },
    { native: "నది", english: "river", category: "nature" },
    { native: "కొండ", english: "hill", category: "nature" },
    { native: "చెట్టు", english: "tree", category: "nature" },
    { native: "పువ్వు", english: "flower", category: "nature" },
    { native: "వాన", english: "rain", category: "nature" },
    { native: "మేఘం", english: "cloud", category: "nature" },

    // Animals
    { native: "కుక్క", english: "dog", category: "animals" },
    { native: "పిల్లి", english: "cat", category: "animals" },
    { native: "ఆవు", english: "cow", category: "animals" },
    { native: "గుర్రం", english: "horse", category: "animals" },
    { native: "ఏనుగు", english: "elephant", category: "animals" },
    { native: "పులి", english: "tiger", category: "animals" },
    { native: "సింహం", english: "lion", category: "animals" },
    { native: "చేప", english: "fish", category: "animals" },
    { native: "పక్షి", english: "bird", category: "animals" },
    { native: "కోతి", english: "monkey", category: "animals" },

    // Food
    { native: "అన్నం", english: "rice / food", category: "food" },
    { native: "పాలు", english: "milk", category: "food" },
    { native: "పండు", english: "fruit", category: "food" },
    { native: "మామిడి", english: "mango", category: "food" },
    { native: "అరటి", english: "banana", category: "food" },
    { native: "ఉప్పు", english: "salt", category: "food" },
    { native: "చక్కెర", english: "sugar", category: "food" },
    { native: "కూర", english: "curry / vegetable", category: "food" },
    { native: "రొట్టె", english: "bread", category: "food" },
    { native: "నూనె", english: "oil", category: "food" },

    // Home & objects
    { native: "ఇల్లు", english: "house", category: "objects" },
    { native: "తలుపు", english: "door", category: "objects" },
    { native: "కిటికీ", english: "window", category: "objects" },
    { native: "పుస్తకం", english: "book", category: "objects" },
    { native: "కలం", english: "pen", category: "objects" },
    { native: "బల్ల", english: "table", category: "objects" },
    { native: "కుర్చీ", english: "chair", category: "objects" },
    { native: "దీపం", english: "lamp", category: "objects" },
    { native: "బట్ట", english: "cloth", category: "objects" },
    { native: "డబ్బు", english: "money", category: "objects" },
    { native: "బడి", english: "school", category: "objects" },
    { native: "బండి", english: "vehicle / cart", category: "objects" },

    // Body
    { native: "తల", english: "head", category: "body" },
    { native: "కన్ను", english: "eye", category: "body" },
    { native: "చెవి", english: "ear", category: "body" },
    { native: "ముక్కు", english: "nose", category: "body" },
    { native: "నోరు", english: "mouth", category: "body" },
    { native: "చేయి", english: "hand", category: "body" },
    { native: "కాలు", english: "leg / foot", category: "body" },

    // Colors
    { native: "ఎరుపు", english: "red", category: "colors" },
    { native: "నలుపు", english: "black", category: "colors" },
    { native: "తెలుపు", english: "white", category: "colors" },
    { native: "పసుపు", english: "yellow", category: "colors" },
    { native: "పచ్చ", english: "green", category: "colors" },

    // Numbers
    { native: "ఒకటి", english: "one", category: "numbers" },
    { native: "రెండు", english: "two", category: "numbers" },
    { native: "మూడు", english: "three", category: "numbers" },
    { native: "నాలుగు", english: "four", category: "numbers" },
    { native: "ఐదు", english: "five", category: "numbers" },
    { native: "ఆరు", english: "six", category: "numbers" },
    { native: "ఏడు", english: "seven", category: "numbers" },
    { native: "ఎనిమిది", english: "eight", category: "numbers" },
    { native: "తొమ్మిది", english: "nine", category: "numbers" },
    { native: "పది", english: "ten", category: "numbers" },

    // Common verbs (root/infinitive-ish dictionary forms)
    { native: "తినడం", english: "to eat", category: "verbs" },
    { native: "తాగడం", english: "to drink", category: "verbs" },
    { native: "చదవడం", english: "to read", category: "verbs" },
    { native: "రాయడం", english: "to write", category: "verbs" },
    { native: "వెళ్ళడం", english: "to go", category: "verbs" },
    { native: "రావడం", english: "to come", category: "verbs" },
    { native: "చూడడం", english: "to see", category: "verbs" },
    { native: "మాట్లాడడం", english: "to speak", category: "verbs" },

    // Adjectives & common words
    { native: "మంచి", english: "good", category: "adjectives" },
    { native: "చెడు", english: "bad", category: "adjectives" },
    { native: "పెద్ద", english: "big", category: "adjectives" },
    { native: "చిన్న", english: "small", category: "adjectives" },
    { native: "కొత్త", english: "new", category: "adjectives" },
    { native: "పాత", english: "old", category: "adjectives" },
    { native: "వేడి", english: "hot", category: "adjectives" },
    { native: "చల్ల", english: "cold", category: "adjectives" },

    // More people & family
    { native: "తాత", english: "grandfather", category: "people" },
    { native: "అమ్మమ్మ", english: "grandmother (maternal)", category: "people" },
    { native: "నానమ్మ", english: "grandmother (paternal)", category: "people" },
    { native: "మామయ్య", english: "uncle (maternal)", category: "people" },
    { native: "అత్త", english: "aunt", category: "people" },
    { native: "భార్య", english: "wife", category: "people" },
    { native: "భర్త", english: "husband", category: "people" },
    { native: "కుమారుడు", english: "son", category: "people" },
    { native: "కుమార్తె", english: "daughter", category: "people" },
    { native: "వైద్యుడు", english: "doctor", category: "people" },
    { native: "రైతు", english: "farmer", category: "people" },

    // More nature
    { native: "భూమి", english: "earth / land", category: "nature" },
    { native: "సముద్రం", english: "sea", category: "nature" },
    { native: "అడవి", english: "forest", category: "nature" },
    { native: "ఆకు", english: "leaf", category: "nature" },
    { native: "విత్తనం", english: "seed", category: "nature" },
    { native: "మంచు", english: "snow / dew", category: "nature" },
    { native: "రాయి", english: "stone", category: "nature" },
    { native: "ఇసుక", english: "sand", category: "nature" },
    { native: "మట్టి", english: "soil", category: "nature" },

    // More animals
    { native: "మేక", english: "goat", category: "animals" },
    { native: "గొర్రె", english: "sheep", category: "animals" },
    { native: "ఎలుగుబంటి", english: "bear", category: "animals" },
    { native: "నక్క", english: "fox", category: "animals" },
    { native: "పాము", english: "snake", category: "animals" },
    { native: "కప్ప", english: "frog", category: "animals" },
    { native: "తాబేలు", english: "tortoise", category: "animals" },
    { native: "సీతాకోకచిలుక", english: "butterfly", category: "animals" },
    { native: "చీమ", english: "ant", category: "animals" },

    // More food
    { native: "నీళ్ళు", english: "water (plural)", category: "food" },
    { native: "పెరుగు", english: "curd / yogurt", category: "food" },
    { native: "నెయ్యి", english: "ghee", category: "food" },
    { native: "కూరగాయలు", english: "vegetables", category: "food" },
    { native: "ఉల్లిపాయ", english: "onion", category: "food" },
    { native: "బంగాళాదుంప", english: "potato", category: "food" },
    { native: "మిరపకాయ", english: "chilli", category: "food" },
    { native: "కాఫీ", english: "coffee", category: "food" },
    { native: "టీ", english: "tea", category: "food" },
    { native: "గుడ్డు", english: "egg", category: "food" },

    // More objects
    { native: "గడియారం", english: "clock", category: "objects" },
    { native: "తాళం", english: "lock / key", category: "objects" },
    { native: "బుట్ట", english: "basket", category: "objects" },
    { native: "గొడుగు", english: "umbrella", category: "objects" },
    { native: "చీపురు", english: "broom", category: "objects" },
    { native: "అద్దం", english: "mirror", category: "objects" },
    { native: "సంచి", english: "bag", category: "objects" },
    { native: "కత్తి", english: "knife", category: "objects" },
    { native: "ఫోన్", english: "phone", category: "objects" },

    // Body
    { native: "పన్ను", english: "tooth", category: "body" },
    { native: "నాలుక", english: "tongue", category: "body" },
    { native: "వేలు", english: "finger", category: "body" },
    { native: "గుండె", english: "heart", category: "body" },
    { native: "జుట్టు", english: "hair", category: "body" },

    // More colors
    { native: "నీలం", english: "blue", category: "colors" },
    { native: "గోధుమ", english: "brown", category: "colors" },
    { native: "నారింజ", english: "orange", category: "colors" },

    // Time & days
    { native: "రోజు", english: "day", category: "time" },
    { native: "రాత్రి", english: "night", category: "time" },
    { native: "ఉదయం", english: "morning", category: "time" },
    { native: "సాయంత్రం", english: "evening", category: "time" },
    { native: "నేడు", english: "today", category: "time" },
    { native: "రేపు", english: "tomorrow", category: "time" },
    { native: "నిన్న", english: "yesterday", category: "time" },
    { native: "వారం", english: "week", category: "time" },
    { native: "నెల", english: "month", category: "time" },
    { native: "సంవత్సరం", english: "year", category: "time" },

    // More numbers
    { native: "పదకొండు", english: "eleven", category: "numbers" },
    { native: "ఇరవై", english: "twenty", category: "numbers" },
    { native: "వంద", english: "hundred", category: "numbers" },
    { native: "వెయ్యి", english: "thousand", category: "numbers" },

    // More verbs
    { native: "నడవడం", english: "to walk", category: "verbs" },
    { native: "పరుగెత్తడం", english: "to run", category: "verbs" },
    { native: "నిద్రపోవడం", english: "to sleep", category: "verbs" },
    { native: "ఆడడం", english: "to play", category: "verbs" },
    { native: "పాడడం", english: "to sing", category: "verbs" },
    { native: "వినడం", english: "to listen", category: "verbs" },
    { native: "నేర్చుకోవడం", english: "to learn", category: "verbs" },
    { native: "ఇవ్వడం", english: "to give", category: "verbs" },
    { native: "తీసుకోవడం", english: "to take", category: "verbs" },
    { native: "కొనడం", english: "to buy", category: "verbs" },

    // More adjectives
    { native: "పొడవు", english: "long / tall", category: "adjectives" },
    { native: "పొట్టి", english: "short", category: "adjectives" },
    { native: "అందమైన", english: "beautiful", category: "adjectives" },
    { native: "వేగంగా", english: "fast", category: "adjectives" },
    { native: "నెమ్మదిగా", english: "slow", category: "adjectives" },
    { native: "సులభం", english: "easy", category: "adjectives" },
    { native: "కష్టం", english: "difficult", category: "adjectives" },

    // Common / function words
    { native: "అవును", english: "yes", category: "common" },
    { native: "కాదు", english: "no / not", category: "common" },
    { native: "ఇక్కడ", english: "here", category: "common" },
    { native: "అక్కడ", english: "there", category: "common" },
    { native: "ఇప్పుడు", english: "now", category: "common" },
    { native: "ఎక్కడ", english: "where", category: "common" },
    { native: "ఎప్పుడు", english: "when", category: "common" },
    { native: "ఎందుకు", english: "why", category: "common" },
    { native: "ఎవరు", english: "who", category: "common" },
    { native: "ఏమిటి", english: "what", category: "common" },
];
