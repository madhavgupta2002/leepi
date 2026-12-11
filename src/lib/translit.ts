// Transliteration helpers for the build-time data scripts. Romanizations for the
// bundled corpus are precomputed at build time so the browser bundle does not
// need the transliteration library. The learner phonetic spelling uses the same
// rules as the vachana import (src/lib/romanize.ts), so every word list in the
// app follows one convention. Imports are relative so tsx can run the scripts.
import Sanscript from "@indic-transliteration/sanscript";
import type { LangCode, ScriptName } from "./languages";
import { ROMAN_LANGS, phoneticWord, romanizeWord } from "./romanize";

/**
 * Convert native-script text to ISO 15919 romanization.
 * Note: this is a letter-by-letter transliteration; it does not apply
 * Hindi-family schwa deletion (e.g. Hindi "कमल" comes out as "kamala").
 */
export function nativeToIso(text: string, script: ScriptName = "telugu"): string {
    try {
        return Sanscript.t(text, script, "iso");
    } catch {
        return text;
    }
}

// Words are runs of letters / combining marks (plus the avagraha apostrophe and
// zero-width joiners); everything between them (spaces, punctuation, digits) is
// kept as it is.
const NON_WORD = /([^\p{L}\p{M}'’‌‍]+)/u;

function mapWords(text: string, fn: (word: string) => string): string {
    return text
        .normalize("NFC")
        .split(NON_WORD)
        .map((tok, i) => (i % 2 === 1 || tok === "" ? tok : fn(tok)))
        .join("");
}

/**
 * Learner-friendly plain-ASCII spelling from an ISO 15919 string, using the
 * shared learner rules of `lang` (ā→aa, ī→ee, ū→oo, ē→e, ō→o, c→ch, anusvara
 * → m / n by the next consonant, …). Punctuation and spacing are preserved, so
 * it works on whole sentences. Not for Tamil, whose spelling depends on the
 * native text (use `nativeToPhonetic`).
 */
export function isoToPhonetic(iso: string, lang: LangCode = "te"): string {
    const def = ROMAN_LANGS[lang];
    return mapWords(iso, (w) => phoneticWord(w, def));
}

/** Native script directly to the learner phonetic spelling (handles every language, incl. Tamil and schwa deletion). */
export function nativeToPhonetic(text: string, lang: LangCode = "te"): string {
    const def = ROMAN_LANGS[lang];
    return mapWords(text, (w) => romanizeWord(w, def).phonetic);
}
