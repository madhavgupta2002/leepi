// Learner romanization shared by the data scripts (scripts/import-vachana.ts,
// and scripts/build-data.ts via src/lib/translit.ts). Per language it gives:
//   - `iso`: ISO 15919 from Sanscript, with fixes for Sanscript's gaps (nukta
//     letters, Gurmukhi addak, Bengali khanda ta, Malayalam chillus, Tamil) and
//     word-final schwa deletion for the Indo-Aryan languages;
//   - `phonetic`: plain-ASCII learner spelling built from the ISO (ā->aa,
//     ī->ee, ū->oo, ē->e, ō->o, c->ch, ch->chh, anusvara -> m / n by the next
//     consonant, ...). See scripts/IMPORT-VACHANA.md for the full rules.
// Build-time only: it imports Sanscript, so keep it out of client components.
// Imports are relative (no "@/") so tsx can run the scripts directly.
import Sanscript from "@indic-transliteration/sanscript";
import type { LangCode } from "./languages";
import { JNA } from "./romanize-rules";

/** What the romanizer needs to know about a language. */
export interface RomanLang {
    code: LangCode;
    /** Sanscript scheme name. */
    scheme: string;
    /** First code point of the Unicode block. */
    base: number;
    indoAryan: boolean;
}

export const ROMAN_LANGS: Record<LangCode, RomanLang> = {
    te: { code: "te", scheme: "telugu", base: 0x0c00, indoAryan: false },
    hi: { code: "hi", scheme: "devanagari", base: 0x0900, indoAryan: true },
    mr: { code: "mr", scheme: "devanagari", base: 0x0900, indoAryan: true },
    gu: { code: "gu", scheme: "gujarati", base: 0x0a80, indoAryan: true },
    bn: { code: "bn", scheme: "bengali", base: 0x0980, indoAryan: true },
    pa: { code: "pa", scheme: "gurmukhi", base: 0x0a00, indoAryan: true },
    ta: { code: "ta", scheme: "tamil", base: 0x0b80, indoAryan: false },
    kn: { code: "kn", scheme: "kannada", base: 0x0c80, indoAryan: false },
    ml: { code: "ml", scheme: "malayalam", base: 0x0d00, indoAryan: false },
};

export const ZERO_WIDTH = /[\u200B-\u200D\u2060\uFEFF\u00AD]/g;

/** Brahmic code point classes by offset within the block (ISCII layout). */
type Cls = "mod" | "vowel" | "cons" | "nukta" | "matra" | "virama" | "other";
function classify(cp: number, base: number): Cls {
    const o = cp - base;
    if (o < 0 || o >= 0x80) return "other";
    if (o >= 0x01 && o <= 0x03) return "mod";
    if (base === 0x0a00 && o === 0x70) return "mod"; // Gurmukhi tippi
    if ((o >= 0x04 && o <= 0x14) || o === 0x60 || o === 0x61 || o === 0x72 || o === 0x73) return "vowel";
    if ((o >= 0x15 && o <= 0x39) || (o >= 0x58 && o <= 0x5f)) return "cons";
    if (o === 0x3c) return "nukta";
    if ((o >= 0x3e && o <= 0x4c) || o === 0x62 || o === 0x63 || (o >= 0x55 && o <= 0x57)) return "matra";
    if (o === 0x4d) return "virama";
    return "other";
}

interface Syllable {
    onset: number; // number of consonants
    lastCons: number; // code point of the last onset consonant
    vowel: "a" | "V" | "none";
    mod: boolean;
    insertAt: number; // index (in code-point array) after the last consonant (+ nukta)
}

function syllabify(cps: number[], base: number): Syllable[] {
    const syl: Syllable[] = [];
    let cur: Syllable | null = null;
    let afterVirama = false;
    const close = () => {
        if (cur && cur.onset > 0 && cur.vowel === "none" && !afterVirama) cur.vowel = "a";
    };
    for (let i = 0; i < cps.length; i++) {
        const c = classify(cps[i], base);
        if (c === "cons") {
            if (cur && afterVirama) {
                cur.onset++;
            } else {
                close();
                cur = { onset: 1, lastCons: 0, vowel: "none", mod: false, insertAt: 0 };
                syl.push(cur);
            }
            cur.lastCons = cps[i];
            cur.insertAt = i + 1;
            afterVirama = false;
        } else if (c === "nukta") {
            if (cur) cur.insertAt = i + 1;
        } else if (c === "virama") {
            afterVirama = true;
        } else if (c === "matra") {
            if (cur) cur.vowel = "V";
            afterVirama = false;
        } else if (c === "vowel") {
            close();
            cur = { onset: 0, lastCons: 0, vowel: "V", mod: false, insertAt: i };
            syl.push(cur);
            afterVirama = false;
        } else if (c === "mod") {
            if (cur) {
                if (cur.vowel === "none" && cur.onset > 0 && !afterVirama) cur.vowel = "a";
                cur.mod = true;
            }
        }
    }
    close();
    return syl;
}

/**
 * Schwa deletion for Indo-Aryan words: returns the word with a virama inserted
 * where the inherent "a" is silent, so Sanscript then omits it.
 * - word-final: "घर" ghara -> ghar (kept in one-syllable words, after a
 *   modifier, and after a conjunct: always in mr/bn, when the cluster ends in
 *   r/y/v in hi/gu/pa, e.g. "मित्र" mitra but "धर्म" dharm);
 * - word-medial (only for the phonetic spelling, hi/mr/gu/pa): Ohala's rule
 *   a -> 0 / VC_CV, applied left to right ("मछली" machlee, "उड़ना" udnaa,
 *   "ਅਰਜੁਨ" arjun). Some Sanskrit loans come out too short (अनुमति -> anumti).
 */
function schwaDelete(word: string, code: LangCode, base: number, medial: boolean): string {
    const cps = [...word].map((c) => c.codePointAt(0)!);
    const syl = syllabify(cps, base);
    const nuclei = syl.filter((s) => s.vowel !== "none").length;
    const del = new Set<number>();
    const last = syl.length - 1;
    if (last >= 0 && nuclei >= 2) {
        const s = syl[last];
        if (s.vowel === "a" && s.onset >= 1 && !s.mod) {
            let keep = false;
            if (s.onset >= 2) {
                const o = s.lastCons - base;
                keep = code === "mr" || code === "bn" || o === 0x30 || o === 0x2f || o === 0x35; // ra ya va
            }
            if (!keep) del.add(last);
        }
    }
    if (medial) {
        for (let i = 1; i < last; i++) {
            const s = syl[i];
            const prev = syl[i - 1];
            const next = syl[i + 1];
            if (s.vowel !== "a" || s.onset !== 1 || s.mod) continue;
            if (prev.vowel === "none" || del.has(i - 1) || prev.mod) continue;
            if (next.onset !== 1 || next.vowel === "none" || del.has(i + 1)) continue;
            del.add(i);
        }
    }
    if (del.size === 0) return word;
    const virama = base + 0x4d;
    const inserts = new Set([...del].map((i) => syl[i].insertAt));
    const out: number[] = [];
    cps.forEach((cp, i) => {
        if (inserts.has(i)) out.push(virama);
        out.push(cp);
    });
    if (inserts.has(cps.length)) out.push(virama);
    return String.fromCodePoint(...out);
}

// Precomposed nukta consonants Sanscript understands (NFC decomposes them).
const DEVANAGARI_NUKTA: Record<string, string> = {
    "क़": "क़", "ख़": "ख़", "ग़": "ग़", "ज़": "ज़",
    "ड़": "ड़", "फ़": "फ़", "य़": "य़",
    "ढ़": "ड़्ह", // ṛh: Sanscript lacks U+095D, spell it ड़्ह
};
const GURMUKHI_NUKTA: Record<string, string> = {
    "ਸ਼": "ਸ਼", "ਲ਼": "ਲ਼", "ਖ਼": "ਖ਼", "ਗ਼": "ਗ਼", "ਜ਼": "ਜ਼", "ਫ਼": "ਫ਼",
};
const BENGALI_NUKTA: Record<string, string> = {
    "ড়": "ড়", "ঢ়": "ঢ়", "য়": "য়",
};
const GURMUKHI_DEASPIRATE: Record<string, string> = {
    "ਖ": "ਕ", "ਘ": "ਗ", "ਛ": "ਚ", "ਝ": "ਜ", "ਠ": "ਟ", "ਢ": "ਡ", "ਥ": "ਤ", "ਧ": "ਦ", "ਫ": "ਪ", "ਭ": "ਬ",
};

function replaceMap(s: string, map: Record<string, string>): string {
    let out = s;
    for (const [from, to] of Object.entries(map)) out = out.split(from).join(to);
    return out;
}

/** Gujarati is ISCII-parallel to Devanagari; Sanscript's devanagari table also covers ઍ/ઑ/ૅ/ૉ. */
function gujaratiToDevanagari(s: string): string {
    return [...s]
        .map((ch) => {
            const cp = ch.codePointAt(0)!;
            return cp >= 0x0a80 && cp <= 0x0aff ? String.fromCodePoint(cp - 0x180) : ch;
        })
        .join("");
}

// --- Tamil: Sanscript's tamil->iso maps க to "gh" etc., so use our own table. ---
const TA_CONS: Record<string, string> = {
    "க": "k", "ங": "ṅ", "ச": "c", "ஞ": "ñ", "ட": "ṭ", "ண": "ṇ", "த": "t", "ந": "n", "ப": "p", "ம": "m",
    "ய": "y", "ர": "r", "ல": "l", "வ": "v", "ழ": "ḻ", "ள": "ḷ", "ற": "ṟ", "ன": "ṉ",
    "ஜ": "j", "ஷ": "ṣ", "ஸ": "s", "ஹ": "h", "ஶ": "ś",
};
const TA_VOWEL: Record<string, string> = {
    "அ": "a", "ஆ": "ā", "இ": "i", "ஈ": "ī", "உ": "u", "ஊ": "ū", "எ": "e", "ஏ": "ē", "ஐ": "ai", "ஒ": "o", "ஓ": "ō", "ஔ": "au",
};
const TA_SIGN: Record<string, string> = {
    "ா": "ā", "ி": "i", "ீ": "ī", "ு": "u", "ூ": "ū", "ெ": "e", "ே": "ē", "ை": "ai", "ொ": "o", "ோ": "ō", "ௌ": "au",
};
interface TaTok {
    kind: "C" | "V" | "X";
    v: string;
}
/** Tamil word -> tokens: each consonant (with or without a following vowel token). */
function tamilTokens(word: string): TaTok[] {
    const chars = [...word];
    const toks: TaTok[] = [];
    for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (TA_CONS[ch]) {
            toks.push({ kind: "C", v: TA_CONS[ch] });
            const nx = chars[i + 1];
            if (nx === "்") i++;
            else if (nx && TA_SIGN[nx]) {
                toks.push({ kind: "V", v: TA_SIGN[nx] });
                i++;
            } else toks.push({ kind: "V", v: "a" });
        } else if (TA_VOWEL[ch]) toks.push({ kind: "V", v: TA_VOWEL[ch] });
        else if (ch === "ஃ") toks.push({ kind: "C", v: "ḵ" });
        else if (ch === "ஂ") toks.push({ kind: "C", v: "ṁ" });
        else if (ch === "ௗ") toks.push({ kind: "V", v: "" });
        else toks.push({ kind: "X", v: ch });
    }
    return toks;
}

function tamilIso(word: string): string {
    return tamilTokens(word)
        .map((t) => t.v)
        .join("");
}

/** Tamil learner phonetic with the regular voicing allophony (k->g, c->s/j, ṭ->d, t->d, p->b). */
function tamilPhonetic(word: string): string {
    const toks = tamilTokens(word);
    const STOP: Record<string, [string, string, string]> = {
        // [voiceless, voiced (after nasal), intervocalic/after sonorant]
        k: ["k", "g", "g"],
        c: ["ch", "j", "s"],
        ṭ: ["t", "d", "d"],
        t: ["t", "d", "d"],
        p: ["p", "b", "b"],
    };
    const NASAL = new Set(["ṅ", "ñ", "ṇ", "n", "m", "ṉ"]);
    let out = "";
    for (let i = 0; i < toks.length; i++) {
        const t = toks[i];
        const prev = toks[i - 1];
        const next = toks[i + 1];
        if (t.kind !== "C") {
            out += t.v;
            continue;
        }
        const v = t.v;
        if (STOP[v]) {
            const [vl, vd, iv] = STOP[v];
            const geminate = (prev?.kind === "C" && prev.v === v) || (next?.kind === "C" && next.v === v);
            if (!prev || prev.kind === "X") out += v === "c" ? "s" : vl;
            else if (geminate) out += v === "c" ? (prev.kind === "C" && prev.v === "c" ? "ch" : "c") : vl;
            else if (prev.kind === "C" && NASAL.has(prev.v)) out += vd;
            else if (prev.kind === "V" || ["y", "r", "l", "ḻ", "ḷ", "v"].includes(prev.v)) out += iv;
            else out += vl;
            continue;
        }
        if (v === "ṟ") {
            if (next?.kind === "C" && next.v === "ṟ") {
                out += "t";
                i++;
                out += "r";
            } else if (prev?.kind === "C" && prev.v === "ṉ") out += "dr";
            else out += "r";
            continue;
        }
        if (v === "ṅ") {
            out += next?.kind === "C" && next.v === "k" ? "n" : "ng";
            continue;
        }
        if (v === "ñ") {
            if (!prev || prev.kind === "X") out += "gn";
            else if (next?.kind === "C" && (next.v === "c" || next.v === "ñ")) out += "n";
            else out += prev.kind === "C" && prev.v === "ñ" ? "j" : "nj";
            continue;
        }
        const MAP: Record<string, string> = { ṇ: "n", ṉ: "n", ḻ: "zh", ḷ: "l", ṣ: "sh", ś: "sh", ḵ: "h", ṁ: "m" };
        out += MAP[v] ?? v;
    }
    return out.replace(/ā/g, "aa").replace(/ī/g, "ee").replace(/ū/g, "oo").replace(/ē/g, "e").replace(/ō/g, "o");
}

// --- Malayalam pre-processing ---
const ML_CHILLU: Record<string, string> = {
    "ൺ": "ണ്", "ൻ": "ന്", "ർ": "ര്", "ൽ": "ല്", "ൾ": "ള്", "ൿ": "ക്", "ൔ": "മ്", "ൕ": "യ്", "ൖ": "ഴ്",
};

function preprocessWord(word: string, lang: RomanLang, medial: boolean): { text: string; scheme: string; suffix: string } {
    let w = word;
    let scheme = lang.scheme;
    let suffix = "";
    switch (lang.code) {
        case "hi":
        case "mr":
            w = w.replace(/ॲ/g, "ऍ"); // Marathi ॲ -> ऍ
            w = schwaDelete(w, lang.code, 0x0900, medial);
            w = replaceMap(w, DEVANAGARI_NUKTA).replace(/़/g, "");
            break;
        case "gu":
            w = gujaratiToDevanagari(w);
            w = schwaDelete(w, "gu", 0x0900, medial);
            w = replaceMap(w, DEVANAGARI_NUKTA).replace(/़/g, "");
            scheme = "devanagari";
            break;
        case "pa":
            // addak (gemination mark) + C -> C(unaspirated) + virama + C
            w = w.replace(/ੱ([ਕ-ਹ])/g, (_m, c: string) => `${GURMUKHI_DEASPIRATE[c] ?? c}੍${c}`).replace(/ੱ/g, "");
            w = schwaDelete(w, "pa", 0x0a00, medial);
            w = replaceMap(w, GURMUKHI_NUKTA).replace(/਼/g, "");
            break;
        case "bn":
            w = w.replace(/ৎ/g, "ত্"); // khanda ta -> ta + hasanta
            w = schwaDelete(w, "bn", 0x0980, false);
            w = replaceMap(w, BENGALI_NUKTA).replace(/়/g, "");
            break;
        case "ml":
            w = w.replace(/ൻ്റ/g, "ന്റ"); // ൻ്റ -> ന്റ
            if (/്$/.test(w)) suffix = "ŭ"; // samvruthokaram (word-final virama)
            w = replaceMap(w, ML_CHILLU).replace(/\u0D4E/g, "\u0D30\u0D4D").replace(/\u0D57/g, "\u0D4C"); // dot reph; au length mark
            break;
        case "kn":
            w = w.replace(/಼/g, "");
            break;
        default:
            break;
    }
    return { text: w, scheme, suffix };
}

function isoWord(word: string, lang: RomanLang, medial: boolean): string {
    if (lang.code === "ta") return tamilIso(word);
    const p = preprocessWord(word, lang, medial);
    let iso = Sanscript.t(p.text, p.scheme, "iso") + p.suffix;
    if (lang.code === "bn") iso = iso.replace(/v/g, "b"); // Bengali ব is b
    return iso;
}

/**
 * Native text -> ISO 15919 (with the Sanscript gap fixes and word-final schwa
 * deletion described above). `medial` adds word-medial schwa deletion (used to
 * derive the phonetic spelling).
 */
export function toIso(native: string, lang: RomanLang, medial = false): string {
    return native
        .split(/([ -])/)
        .map((tok) => (tok === " " || tok === "-" || tok === "" ? tok : isoWord(tok, lang, medial)))
        .join("")
        .replace(ZERO_WIDTH, "")
        .normalize("NFC");
}

/** Languages whose phonetic spelling also drops word-medial schwas. */
export const MEDIAL_SCHWA: ReadonlySet<LangCode> = new Set<LangCode>(["hi", "mr", "gu", "pa"]);


/** ISO romanization of one word -> plain-ASCII learner spelling for `lang`. */
export function phoneticWord(isoIn: string, lang: RomanLang): string {
    const code = lang.code;
    const dravidian = !lang.indoAryan;
    let s = isoIn.normalize("NFC");

    if (code === "bn") {
        // Bengali-specific learner spelling: inherent a -> o, ā -> a; স -> sh
        // except in s+stop/nasal/l clusters; য -> j; য-phala doubles the consonant.
        s = s.replace(/s(?![tnpkml])/g, "ś");
        s = s.replace(/^y/, "j").replace(/([aāiīuūeēoō])y/g, "$1j");
        s = s.replace(/^((?:[kgcjṭḍtdpb]h?|[ṅñṇnmrlśṣshḷẏ]))y/, "$1"); // initial C+phala
        s = s.replace(/((?:[kgcjṭḍtdpb]h?|[ṅñṇnmlśṣsḷ]))y/g, (_m, c: string) => (c.length === 2 ? c[0] + c : c + c));
        s = s.replace(/a/g, "o").replace(/ā/g, "a");
        s = s.replace(/ṁ/g, "ng");
    }

    s = s.replace(/r̥̄|r̥/g, dravidian ? "ru" : "ri").replace(/l̥/g, dravidian ? "lu" : "li");
    s = s.replace(/kṣ/g, "ksh").replace(/jñ/g, JNA[code]);
    s = s.replace(/ṅ(?=[kg])/g, "n").replace(/ṅṅ/g, "ng").replace(/ṅ/g, "ng");
    s = s.replace(/ñ(?=[cj])/g, "n").replace(/ññ/g, "nj").replace(/ñ/g, dravidian ? "nj" : "ny");

    // anusvara: m before labials, n before other consonants; word-final m in
    // Dravidian languages, n (nasalisation) in Indo-Aryan; always m in Malayalam.
    if (code === "ml") s = s.replace(/ṁ/g, "m");
    else {
        s = s.replace(/ṁ(?=[pbmv])/g, "m");
        if (dravidian) s = s.replace(/ṁ(?=[yrlśṣsh])/g, "m");
        s = s.replace(/ṁ$/g, dravidian ? "m" : "n").replace(/ṁ/g, "n");
    }
    s = s.replace(/m̐/g, "n");

    if (code === "ml") s = s.replace(/([kgcjṭḍtdpbsśṣ])ṟṟ/g, "$1t"); // സ്റ്റ st, പ്റ്റ pt
    if (code === "ml" || code === "ta") {
        s = s.replace(/nṟ/g, code === "ml" ? "nt" : "ndr").replace(/ṟṟ/g, code === "ml" ? "tt" : "tr");
    }

    // c -> ch, ch -> chh, cc -> cch, cch -> cchh
    s = s.replace(/ch/g, "\u0001").replace(/c\u0001/g, "\u0002").replace(/cc/g, "\u0003").replace(/c/g, "ch");
    s = s.replace(/\u0003/g, "cch").replace(/\u0002/g, "cchh").replace(/\u0001/g, "chh");
    const MAP: [RegExp, string][] = [
        [/ā/g, "aa"], [/ī/g, "ee"], [/ū/g, "oo"], [/ē/g, "e"], [/ō/g, "o"], [/ê/g, "e"], [/ô/g, "o"], [/ŭ/g, "u"],
        [/k͟h/g, "kh"], [/ġ/g, "gh"], [/ẏ/g, "y"],
        [/ṭ/g, "t"], [/ḍ/g, "d"], [/ṇ/g, "n"], [/ṉ/g, "n"], [/ḷ/g, "l"], [/ṛ/g, "r"], [/ṟ/g, "r"],
        [/ḻ/g, dravidian ? "zh" : "l"], [/ś/g, "sh"], [/ṣ/g, "sh"], [/ḥ/g, "h"], [/ḵ/g, "h"],
    ];
    for (const [re, to] of MAP) s = s.replace(re, to);
    return s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/['\u2019:]/g, "")
        .replace(/[^a-z0-9 -]/g, "")
        .replace(/([aeiou])\1\1+/g, "$1$1"); // Gurmukhi vowel carriers: ਰਾਅ -> raa
}

/**
 * Learner phonetic spelling of a word / phrase (tokens split on spaces and
 * hyphens). `iso` is the romanization to spell from (for hi/mr/gu/pa pass the
 * `medial` ISO); Tamil is spelled from the native text.
 */
export function toPhonetic(native: string, iso: string, lang: RomanLang): string {
    if (lang.code === "ta") {
        return native
            .split(/([ -])/)
            .map((tok) => (tok === " " || tok === "-" || tok === "" ? tok : tamilPhonetic(tok)))
            .join("")
            .replace(/[^a-z0-9 -]/g, "");
    }
    return iso
        .split(/([ -])/)
        .map((tok) => (tok === " " || tok === "-" || tok === "" ? tok : phoneticWord(tok, lang)))
        .join("");
}

/** Both romanizations of a word / phrase, as the vachana import writes them (before its Tamil cross-check). */
export function romanizeWord(native: string, lang: RomanLang): { iso: string; phonetic: string } {
    const iso = toIso(native, lang);
    const spoken = MEDIAL_SCHWA.has(lang.code) ? toIso(native, lang, true) : iso;
    return { iso, phonetic: toPhonetic(native, spoken, lang).replace(/\s+/g, " ").trim() };
}
