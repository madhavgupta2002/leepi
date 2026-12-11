// Shared shape of a language's alphabet data (src/data/langs/<code>/alphabet.ts).
// Ids follow the original Telugu scheme (v-a, v-aa, c-ka, mod-anusvara, conj-kka) so saved progress survives.

export interface AlphabetExample {
    native: string;
    iso: string;
    phonetic: string;
    english: string;
}

export interface VowelDef {
    id: string;
    native: string;
    /** Dependent vowel sign (matra). Empty string for the inherent "a". */
    sign: string;
    iso: string;
    phonetic: string;
    example?: AlphabetExample;
}

export interface ConsonantDef {
    id: string;
    native: string;
    /** Onset romanization without the inherent vowel, e.g. "k". */
    onsetIso: string;
    onsetPhonetic: string;
    /** Velar, Palatal, Retroflex, Dental, Labial, Approximant, Sibilant, Other */
    group: string;
    example?: AlphabetExample;
}

/** Modifiers (anusvara, visarga, virama, nukta, …) and conjuncts. */
export interface SpecialDef {
    id: string;
    native: string;
    iso: string;
    phonetic: string;
    english: string;
    example?: AlphabetExample;
}

export interface AlphabetData {
    vowels: VowelDef[];
    consonants: ConsonantDef[];
    modifiers: SpecialDef[];
    /** 6-10 common, real conjuncts, each with a real example word. */
    conjuncts: SpecialDef[];
    /** Consonant ids used for the default combination (gunintam / barakhadi) practice. */
    comboConsonants: string[];
    labels: {
        vowels: string;
        consonants: string;
        combinations: string;
        conjuncts: string;
        /** Consonant used to demonstrate vowel signs, e.g. "క" or "क". */
        matraExample: string;
    };
}
