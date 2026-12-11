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

/** All alphabet cards that count towards alphabet mastery (letters, modifiers, conjuncts). */
export function alphabetCards(a: AlphabetData): Card[] {
    return [...vowelCards(a), ...consonantCards(a), ...modifierCards(a), ...conjunctCards(a)];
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

/**
 * The full set of consonant + vowel-sign combinations (gunintam / barakhadi)
 * for one consonant, in vowel-table order.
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
