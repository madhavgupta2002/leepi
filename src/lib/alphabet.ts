// Pure helpers that turn a language's AlphabetData into cards. Client-safe:
// this module imports no data, so client components only ever receive the
// current language's alphabet (via props / LanguageProvider).
import type { AlphabetData, ConsonantDef, VowelDef } from "@/lib/alphabet-types";
import type { Card, Roman } from "@/lib/types";

export function vowelCards(a: AlphabetData): Card[] {
    return a.vowels.map((v) => ({
        id: v.id,
        section: "alphabet",
        native: v.native,
        roman: { iso: v.iso, phonetic: v.phonetic },
        category: "vowel",
        example: v.example
            ? { native: v.example.native, roman: { iso: v.example.iso, phonetic: v.example.phonetic }, english: v.example.english }
            : undefined,
    }));
}

/**
 * The language's inherent vowel (the vowel with no sign, first in the table): "a" in most
 * scripts, but phonetic "o" in Bengali (ক = ko).
 */
export function inherentVowel(a: AlphabetData): Roman {
    const v = a.vowels.find((x) => x.sign === "") ?? a.vowels[0];
    return { iso: v?.iso || "a", phonetic: v?.phonetic || "a" };
}

/** A consonant's name with its inherent vowel, e.g. ka / ko, in both schemes. */
export function consonantRoman(a: AlphabetData, c: ConsonantDef): Roman {
    const v = inherentVowel(a);
    return { iso: `${c.onsetIso}${v.iso}`, phonetic: `${c.onsetPhonetic}${v.phonetic}` };
}

export function consonantCards(a: AlphabetData): Card[] {
    return a.consonants.map((c) => ({
        id: c.id,
        section: "alphabet",
        native: c.native,
        roman: consonantRoman(a, c),
        category: "consonant",
        example: c.example
            ? { native: c.example.native, roman: { iso: c.example.iso, phonetic: c.example.phonetic }, english: c.example.english }
            : undefined,
    }));
}

function specialCards(list: AlphabetData["modifiers"], category: string): Card[] {
    return list.map((m) => ({
        id: m.id,
        section: "alphabet",
        native: m.native,
        roman: { iso: m.iso, phonetic: m.phonetic },
        english: m.english,
        category,
        example: m.example
            ? { native: m.example.native, roman: { iso: m.example.iso, phonetic: m.example.phonetic }, english: m.example.english }
            : undefined,
    }));
}

export function modifierCards(a: AlphabetData): Card[] {
    return specialCards(a.modifiers, "modifier");
}

export function conjunctCards(a: AlphabetData): Card[] {
    return specialCards(a.conjuncts, "conjunct");
}

/**
 * All alphabet cards that count towards alphabet mastery: letters, modifiers,
 * conjuncts, and the default combination set (`defaultCombinationCards`: the
 * comboConsonants with every standard vowel sign), so practising combinations
 * (ids `g-<consonant>-<vowel>`) moves the Alphabet progress too. Combinations of
 * other consonants are still recorded but are not part of the mastery total.
 */
export function alphabetCards(a: AlphabetData): Card[] {
    return [...vowelCards(a), ...consonantCards(a), ...modifierCards(a), ...conjunctCards(a), ...defaultCombinationCards(a)];
}

function comboCard(c: ConsonantDef, v: VowelDef): Card {
    const roman: Roman = { iso: `${c.onsetIso}${v.iso}`, phonetic: `${c.onsetPhonetic}${v.phonetic}` };
    return {
        id: `g-${c.id}-${v.id}`,
        section: "alphabet",
        native: c.native + v.sign,
        roman,
        category: "combination",
    };
}

/** Offset of a code point inside its Indic script block (ISCII layout), or -1. */
function blockOffset(ch: string): number {
    const cp = ch.codePointAt(0) ?? 0;
    return cp >= 0x0900 && cp <= 0x0dff ? (cp - 0x0900) % 0x80 : -1;
}

/**
 * A nukta letter (ख़ ज़ फ़ ड़ ढ़, ড় ঢ় য়, ਸ਼ ਖ਼ ਗ਼ ਜ਼ ਫ਼ ਲ਼, …): a base consonant plus the
 * nukta dot (U+..3C). Precomposed forms decompose to base + nukta, so NFD is enough.
 */
export function isNuktaLetter(c: ConsonantDef): boolean {
    return [...c.native.normalize("NFD")].some((ch) => blockOffset(ch) === 0x3c);
}

/** The borrowed English vowels written with candra signs (ॅ ॉ, ૅ ૉ), e.g. ऑ in ऑटो. */
export function isLoanVowel(v: VowelDef): boolean {
    return [...v.sign].some((ch) => blockOffset(ch) === 0x45 || blockOffset(ch) === 0x49);
}

/**
 * Whether consonant + vowel sign is a combination worth drilling by default.
 * Nukta letters and the borrowed ॅ / ॉ vowels give mostly nonsense syllables
 * (ड़ृ, ढ़ॉ), so they are left out of generated grids unless asked for.
 */
export function isStandardCombo(c: ConsonantDef, v: VowelDef): boolean {
    return !isNuktaLetter(c) && !isLoanVowel(v);
}

/** Vowels used for default combination practice (no borrowed ॅ / ॉ). */
export function standardComboVowels(a: AlphabetData): VowelDef[] {
    return a.vowels.filter((v) => !isLoanVowel(v));
}

/** Consonants used for default combination practice (no nukta letters). */
export function standardComboConsonants(a: AlphabetData): ConsonantDef[] {
    return a.consonants.filter((c) => !isNuktaLetter(c));
}

/**
 * Combination cards for the chosen consonants x vowels, consonant by consonant
 * in table order. Non-standard pairs (see `isStandardCombo`) are dropped unless
 * `includeNonStandard` is set (e.g. when the learner explicitly picked a nukta
 * letter or ॉ for practice).
 */
export function combinationCards(
    a: AlphabetData,
    consonantIds: Iterable<string>,
    vowelIds: Iterable<string>,
    opts: { includeNonStandard?: boolean } = {},
): Card[] {
    const cs = new Set(consonantIds);
    const vs = new Set(vowelIds);
    const out: Card[] = [];
    for (const c of a.consonants) {
        if (!cs.has(c.id)) continue;
        for (const v of a.vowels) {
            if (!vs.has(v.id)) continue;
            if (!opts.includeNonStandard && !isStandardCombo(c, v)) continue;
            out.push(comboCard(c, v));
        }
    }
    return out;
}

/** The default combination practice set: `comboConsonants` x the standard vowel signs. */
export function defaultCombinationCards(a: AlphabetData): Card[] {
    return combinationCards(
        a,
        a.comboConsonants,
        a.vowels.map((v) => v.id),
    );
}

/**
 * The full set of consonant + vowel-sign combinations (gunintam / barakhadi)
 * for one consonant, in vowel-table order (one card per vowel, so callers can
 * index it in parallel with `a.vowels`; filter with `isStandardCombo` if needed).
 */
export function gunintamFor(a: AlphabetData, consonantId: string): Card[] {
    const c = a.consonants.find((x) => x.id === consonantId);
    if (!c) return [];
    return a.vowels.map((v) => comboCard(c, v));
}

export interface MatraRow {
    id: string;
    /** The vowel sign, or "" for the inherent vowel. */
    sign: string;
    iso: string;
    phonetic: string;
    baseVowel: string;
}

export function matraRows(a: AlphabetData): MatraRow[] {
    return a.vowels.map((v) => ({ id: `m-${v.id}`, sign: v.sign, iso: v.iso, phonetic: v.phonetic, baseVowel: v.native }));
}

/** The consonant used to demonstrate vowel signs (labels.matraExample), falling back to the first consonant. */
export function matraExampleConsonant(a: AlphabetData): ConsonantDef | undefined {
    return a.consonants.find((c) => c.native === a.labels.matraExample) ?? a.consonants[0];
}

/** Consonants grouped by articulation group, preserving table order. */
export function consonantGroups(a: AlphabetData): { group: string; items: ConsonantDef[] }[] {
    const groups: { group: string; items: ConsonantDef[] }[] = [];
    for (const c of a.consonants) {
        let g = groups.find((x) => x.group === c.group);
        if (!g) {
            g = { group: c.group, items: [] };
            groups.push(g);
        }
        g.items.push(c);
    }
    return groups;
}

/** Strip any parenthesised English gloss from a label, e.g. "अक्षर (Letters)" -> "अक्षर". */
export function nativePartOf(label: string): string {
    return label.replace(/\s*\([^)]*\)\s*$/, "").trim();
}
