// Helpers that make lesson text readable without Tamil script.
//
// Lesson free text embeds Tamil as `தமிழ் (roman)`, `தமிழ் = meaning` or bare
// Tamil words. With the "Show Tamil script" toggle off we rewrite
// `TamilRun (roman)` -> `roman` and replace every other Tamil run with its romanization (taken from the
// lesson's own vocabulary where known, otherwise a rough transliteration).

const T = "[A-Za-z_]*[\\u0B80-\\u0BFF\\u200C\\u200D]+"; // Tamil word, incl. a glued Latin prefix (classக்கு, ___ல)
const TAMIL_ONLY = /[\u0B80-\u0BFF\u200C\u200D]+/gu;
// One Tamil phrase: Tamil words separated by spaces and light punctuation.
const PHRASE = `${T}(?:(?:[ \\t]*[\\/,+][ \\t]*|[ \\t]+)${T})*`;

const RE_WITH_ROMAN = new RegExp(`(?<![A-Za-z0-9])-?${PHRASE}([?!]?)[ \\t]*\\(([^()\\u0B80-\\u0BFF]*)\\)`, "gu");
const RE_PHRASE = new RegExp(`(?<![A-Za-z0-9])(-?)(${PHRASE})`, "gu");
const RE_ANY_TAMIL = /[஀-௿]/;

export type Lexicon = Map<string, string>;

export function hasTamil(s: string): boolean {
    return RE_ANY_TAMIL.test(s);
}

function norm(s: string): string {
    return s.replace(/[\s‌‍]+/g, " ").trim();
}

/** native -> roman pairs taken from a lesson's own vocabulary, options and prompts. */
export function buildLexicon(lesson: {
    sections: { vocab: { native: string; roman: string }[] }[];
    questions: { promptNative?: string | null; promptRoman?: string | null; options: { text: string; roman?: string }[] }[];
}): Lexicon {
    const lex: Lexicon = new Map();
    const add = (n?: string | null, r?: string | null) => {
        if (n && r && hasTamil(n) && !hasTamil(r)) lex.set(norm(n), r.trim());
    };
    for (const s of lesson.sections) for (const v of s.vocab) add(v.native, v.roman);
    for (const q of lesson.questions) {
        add(q.promptNative, q.promptRoman);
        for (const o of q.options) add(o.text, o.roman);
    }
    return lex;
}

function romanize(phrase: string, lex?: Lexicon): string {
    const whole = lex?.get(norm(phrase));
    if (whole) return whole;
    // Keep the original separators; look each word up, else transliterate it.
    return phrase.replace(TAMIL_ONLY, (w) => lex?.get(w) ?? transliterate(w));
}

const VOWELS: Record<string, string> = {
    "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ee", "உ": "u", "ஊ": "oo", "எ": "e", "ஏ": "e", "ஐ": "ai", "ஒ": "o", "ஓ": "o", "ஔ": "au",
};
const SIGNS: Record<string, string> = {
    "ா": "aa", "ி": "i", "ீ": "ee", "ு": "u", "ூ": "oo", "ெ": "e", "ே": "e", "ை": "ai", "ொ": "o", "ோ": "o", "ௌ": "au", "ௗ": "au",
};
const CONSONANTS: Record<string, string> = {
    "க": "k", "ங": "ng", "ச": "s", "ஞ": "ny", "ட": "t", "ண": "n", "த": "th", "ந": "n", "ப": "p", "ம": "m", "ய": "y", "ர": "r",
    "ல": "l", "வ": "v", "ழ": "zh", "ள": "l", "ற": "r", "ன": "n", "ஜ": "j", "ஷ": "sh", "ஸ": "s", "ஹ": "h",
};

/** Rough learner-style romanization, used only for Tamil with no known roman. */
export function transliterate(word: string): string {
    const chars = [...word.replace(/[‌‍]/g, "")];
    let out = "";
    for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        const base = CONSONANTS[c];
        if (base !== undefined) {
            const next = chars[i + 1];
            if (next === "்") {
                out += c === "ச" && chars[i + 2] === "ச" ? "ch" : base;
                i++;
            } else if (next && SIGNS[next] !== undefined) {
                out += base + SIGNS[next];
                i++;
            } else {
                out += base + "a";
            }
        } else if (VOWELS[c] !== undefined) out += VOWELS[c];
        else if (c === "ஃ") out += "h";
        else if (c === "்" || SIGNS[c] !== undefined) continue;
        else out += "";
    }
    return out;
}

/** Rewrite text so that no Tamil script remains. */
export function stripTamil(text: string, lex?: Lexicon): string {
    if (!text || !RE_ANY_TAMIL.test(text)) return text;
    let s = text.replace(RE_WITH_ROMAN, (_m, punct: string, roman: string) => {
        const r = roman.trim();
        return punct && !/[?!]$/.test(r) ? r + punct : r;
    });
    if (RE_ANY_TAMIL.test(s)) {
        s = s.replace(RE_PHRASE, (_m, dash: string, phrase: string) => dash + romanize(phrase, lex));
    }
    return tidy(s);
}

function tidy(s: string): string {
    return s
        .replace(/\(\s*[\/,;=+-]*\s*\)/g, "") // empty brackets
        .replace(/\(\s*[\/,;=]+\s*/g, "(") // "( / x)" -> "(x)"
        .replace(/\s*[\/,;=]+\s*\)/g, ")") // "(x / )" -> "(x)"
        .replace(/(["“'‘])\s*(["”'’])/g, (m, a: string, b: string) => (a === b || (a === "“" && b === "”") || (a === "‘" && b === "’") ? "" : m))
        .replace(/\s*(?:\/|,)\s*(?=[\/,;.:)\]?!]|$)/g, "") // dangling separators
        .replace(/(?:^|\s)[\/,;]+\s+(?=[\/,;])/g, " ")
        .replace(/([=→—–:])\s*(?=[.;,)!?]|$)/g, "") // dangling operator at the end of a clause
        .replace(/\s+([,.;:?!)\]])/g, "$1")
        .replace(/([(\[])\s+/g, "$1")
        .replace(/\s{2,}/g, " ")
        .replace(/^[\s,;:\/—–-]+/, "")
        .replace(/\s+$/, "");
}

export interface RecapRow {
    /** Left and right cell (original text, Tamil script intact), or a single full-width cell. */
    left: string;
    right: string | null;
    kind: "eq" | "dash" | "colon" | null;
}

/** Indexes of every top-level (outside brackets) occurrence of `sep`. */
function topLevelIndexes(s: string, sep: string): number[] {
    const out: number[] = [];
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c === "(" || c === "[") depth++;
        else if (c === ")" || c === "]") depth = Math.max(0, depth - 1);
        else if (depth === 0 && s.startsWith(sep, i)) out.push(i);
    }
    return out;
}

function splitOnce(s: string): RecapRow {
    const eq = topLevelIndexes(s, " = ");
    if (eq.length === 1 && eq[0] <= 90) return { left: s.slice(0, eq[0]).trim(), right: s.slice(eq[0] + 3).trim(), kind: "eq" };
    if (eq.length === 0) {
        for (const [sep, kind] of [[" — ", "dash"], [" – ", "dash"]] as const) {
            const at = topLevelIndexes(s, sep);
            if (at.length >= 1 && at[0] <= 60) return { left: s.slice(0, at[0]).trim(), right: s.slice(at[0] + sep.length).trim(), kind };
        }
        const colon = topLevelIndexes(s, ": ");
        if (colon.length >= 1 && colon[0] <= 45 && !/[.!?]\s/.test(s.slice(0, colon[0]))) {
            return { left: s.slice(0, colon[0]).trim(), right: s.slice(colon[0] + 2).trim(), kind: "colon" };
        }
    }
    return { left: s, right: null, kind: null };
}

/**
 * Split recap bullets into table rows. `X = Y`, `X — Y` and `Label: text` become
 * two columns; a bullet made of several `X = Y; X2 = Y2` pairs becomes several
 * rows; anything else spans both columns.
 */
export function recapRows(bullets: string[]): { rows: RecapRow[]; headers: [string, string] | null } {
    const rows: RecapRow[] = [];
    for (const b of bullets) {
        const segs: string[] = [];
        let from = 0;
        for (const i of topLevelIndexes(b, "; ")) {
            segs.push(b.slice(from, i));
            from = i + 2;
        }
        segs.push(b.slice(from));
        const eachPair = segs.length > 1 && segs.every((x) => topLevelIndexes(x, " = ").length === 1);
        if (eachPair) {
            for (const x of segs) rows.push(splitOnce(x.replace(/[.;]\s*$/, "")));
        } else {
            rows.push(splitOnce(b));
        }
    }
    const split = rows.filter((r) => r.right !== null);
    if (split.length === 0) return { rows, headers: null };
    const tamilLeft = split.filter((r) => hasTamil(r.left)).length;
    const spoken = tamilLeft * 2 >= split.length;
    const eq = split.filter((r) => r.kind === "eq").length;
    const headers: [string, string] = spoken ? ["Spoken Tamil", "Meaning"] : eq * 2 >= split.length ? ["Term", "Meaning"] : ["Point", "Detail"];
    return { rows, headers };
}
