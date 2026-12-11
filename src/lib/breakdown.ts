import type { AlphabetData } from "@/lib/alphabet-types";
import { isIndoAryan, type LanguageConfig } from "@/lib/languages";
import { JNA } from "@/lib/romanize-rules";

// ---------------------------------------------------------------------------
// Word / akshara breakdown for any of the supported Indic scripts.
//
// The Unicode blocks of the Brahmi-derived scripts are laid out in parallel
// (inherited from ISCII): the same offset from the block start is the same
// letter in every script (0x15 = ka, 0x3F = vowel sign i, 0x4D = virama, …).
// The curated alphabet data of the language is consulted first; the offset
// tables below are the fallback, so letters missing from the data still get a
// sensible name and romanization. The inherent vowel comes from the language's
// alphabet (the vowel with no sign): "a" in most scripts, phonetic "o" in Bengali.
// ---------------------------------------------------------------------------

export type SegmentKind =
    | "vowel"
    | "consonant"
    | "matra"
    | "halant"
    | "anusvara"
    | "visarga"
    | "candrabindu"
    | "nukta"
    | "chillu"
    | "special"
    | "punctuation"
    | "digit"
    | "joiner"
    | "other";

export interface Segment {
    /** The native-script character (one code point). */
    char: string;
    /** Romanization tokens (empty string for silent marks like the virama). */
    iso: string;
    phonetic: string;
    /** Human description of what this character is/does. */
    description: string;
    /** True for marks that carry no sound of their own (e.g. virama). */
    silent?: boolean;
    kind: SegmentKind;
}

/** An akshara (orthographic syllable): a consonant cluster + vowel sign + marks. */
export interface Akshara {
    text: string;
    segments: Segment[];
    iso: string;
    phonetic: string;
}

// --- Offset tables (relative to the block start) ----------------------------

interface Sound {
    iso: string;
    phonetic: string;
}

const s = (iso: string, phonetic: string = iso): Sound => ({ iso, phonetic });

const VOWEL_AT: Record<number, Sound> = {
    0x04: s("a"), // Devanagari short a (rare)
    0x05: s("a"),
    0x06: s("ā", "aa"),
    0x07: s("i"),
    0x08: s("ī", "ee"),
    0x09: s("u"),
    0x0a: s("ū", "oo"),
    0x0b: s("r̥", "ru"), // "ri" in Indo-Aryan, see adjustVowel
    0x0c: s("l̥", "lu"),
    0x0d: s("ê", "e"), // candra e
    0x0e: s("e"),
    0x0f: s("ē", "e"),
    0x10: s("ai"),
    0x11: s("ô", "o"), // candra o
    0x12: s("o"),
    0x13: s("ō", "o"),
    0x14: s("au"),
    0x60: s("r̥̄", "ru"),
    0x61: s("l̥̄", "lu"),
};

// Dependent vowel signs share the vowel's sound; key = sign offset, value = vowel offset.
const MATRA_TO_VOWEL: Record<number, number> = {
    0x3e: 0x06,
    0x3f: 0x07,
    0x40: 0x08,
    0x41: 0x09,
    0x42: 0x0a,
    0x43: 0x0b,
    0x44: 0x60,
    0x45: 0x0d,
    0x46: 0x0e,
    0x47: 0x0f,
    0x48: 0x10,
    0x49: 0x11,
    0x4a: 0x12,
    0x4b: 0x13,
    0x4c: 0x14,
    0x62: 0x0c,
    0x63: 0x61,
};

const CONSONANT_AT: Record<number, Sound & { desc: string }> = {
    0x15: { ...s("k"), desc: "Unvoiced velar plosive (like 'k' in skip)." },
    0x16: { ...s("kh"), desc: "Aspirated velar plosive." },
    0x17: { ...s("g"), desc: "Voiced velar plosive (like 'g' in go)." },
    0x18: { ...s("gh"), desc: "Voiced aspirated velar plosive." },
    0x19: { ...s("ṅ", "ng"), desc: "Velar nasal (like 'ng' in sing)." },
    0x1a: { ...s("c", "ch"), desc: "Unvoiced palatal affricate (like 'ch' in chip)." },
    0x1b: { ...s("ch", "chh"), desc: "Aspirated palatal affricate." },
    0x1c: { ...s("j"), desc: "Voiced palatal affricate (like 'j' in jam)." },
    0x1d: { ...s("jh"), desc: "Voiced aspirated palatal affricate." },
    0x1e: { ...s("ñ", "ny"), desc: "Palatal nasal (like 'ny' in canyon)." },
    0x1f: { ...s("ṭ", "t"), desc: "Unvoiced retroflex plosive (tongue curled back)." },
    0x20: { ...s("ṭh", "th"), desc: "Aspirated retroflex plosive." },
    0x21: { ...s("ḍ", "d"), desc: "Voiced retroflex plosive." },
    0x22: { ...s("ḍh", "dh"), desc: "Voiced aspirated retroflex plosive." },
    0x23: { ...s("ṇ", "n"), desc: "Retroflex nasal." },
    0x24: { ...s("t"), desc: "Unvoiced dental plosive (tongue on the teeth, softer than English 't')." },
    0x25: { ...s("th"), desc: "Aspirated dental plosive." },
    0x26: { ...s("d"), desc: "Voiced dental plosive (like 'th' in this)." },
    0x27: { ...s("dh"), desc: "Voiced aspirated dental plosive." },
    0x28: { ...s("n"), desc: "Dental nasal (like 'n' in net)." },
    0x29: { ...s("ṉ", "n"), desc: "Alveolar nasal." },
    0x2a: { ...s("p"), desc: "Unvoiced bilabial plosive (like 'p' in spin)." },
    0x2b: { ...s("ph"), desc: "Aspirated bilabial plosive." },
    0x2c: { ...s("b"), desc: "Voiced bilabial plosive (like 'b' in bat)." },
    0x2d: { ...s("bh"), desc: "Voiced aspirated bilabial plosive." },
    0x2e: { ...s("m"), desc: "Bilabial nasal (like 'm' in man)." },
    0x2f: { ...s("y"), desc: "Palatal approximant (like 'y' in yes)." },
    0x30: { ...s("r"), desc: "Tap / trill (rolled 'r')." },
    0x31: { ...s("ṟ", "r"), desc: "Alveolar trill (a harder 'r')." },
    0x32: { ...s("l"), desc: "Alveolar lateral (like 'l' in let)." },
    0x33: { ...s("ḷ", "l"), desc: "Retroflex lateral (an 'l' with the tongue curled back)." },
    0x34: { ...s("ḻ", "zh"), desc: "Retroflex approximant (between 'r' and 'l')." },
    0x35: { ...s("v"), desc: "Labiodental approximant (like 'v' / 'w')." },
    0x36: { ...s("ś", "sh"), desc: "Palatal sibilant (like 'sh' in ship)." },
    0x37: { ...s("ṣ", "sh"), desc: "Retroflex sibilant (a 'sh' with the tongue curled back)." },
    0x38: { ...s("s"), desc: "Alveolar sibilant (like 's' in sun)." },
    0x39: { ...s("h"), desc: "Glottal fricative (like 'h' in hat)." },
    // Precomposed nukta letters (Devanagari / Bengali / Gurmukhi).
    0x58: { ...s("q"), desc: "Consonant with nukta: uvular 'q' (loanwords)." },
    0x59: { ...s("ḵh", "kh"), desc: "Consonant with nukta: guttural 'kh' as in Bach (loanwords)." },
    0x5a: { ...s("ġ", "gh"), desc: "Consonant with nukta: guttural 'gh' (loanwords)." },
    0x5b: { ...s("z"), desc: "Consonant with nukta: 'z' (loanwords)." },
    0x5c: { ...s("ṛ", "r"), desc: "Consonant with nukta: retroflex flap 'ṛ'." },
    0x5d: { ...s("ṛh", "rh"), desc: "Consonant with nukta: aspirated retroflex flap." },
    0x5e: { ...s("f"), desc: "Consonant with nukta: 'f' (loanwords)." },
    0x5f: { ...s("ẏ", "y"), desc: "Consonant with nukta: 'y'." },
};

// Base consonant offset -> precomposed nukta letter offset (for base + U+..3C).
const NUKTA_OF: Record<number, number> = { 0x15: 0x58, 0x16: 0x59, 0x17: 0x5a, 0x1c: 0x5b, 0x21: 0x5c, 0x22: 0x5d, 0x2b: 0x5e, 0x2f: 0x5f };

// Pre-base vowel signs (written before the consonant but read after it).
const PRE_BASE: Record<string, number[]> = {
    devanagari: [0x3f],
    bengali: [0x3f, 0x47, 0x48],
    gurmukhi: [0x3f],
    gujarati: [0x3f],
    tamil: [0x46, 0x47, 0x48],
    malayalam: [0x46, 0x47, 0x48],
};
// Two-part vowel signs (parts on both sides of the consonant).
const SPLIT: Record<string, number[]> = {
    bengali: [0x4b, 0x4c],
    tamil: [0x4a, 0x4b, 0x4c],
    malayalam: [0x4a, 0x4b, 0x4c],
};

// Traditional Telugu names for the vowel signs, keyed by offset.
const TELUGU_MATRA_NAMES: Record<number, string> = {
    0x3e: "deergham (kaaru)",
    0x3f: "gudi",
    0x40: "gudi deergham",
    0x41: "kommu",
    0x42: "kommu deergham",
    0x43: "ṛtvam",
    0x46: "etvam",
    0x47: "etvam deergham",
    0x48: "aitvam",
    0x4a: "otvam",
    0x4b: "otvam deergham",
    0x4c: "autvam",
};

// Malayalam chillu letters (pure consonants with no vowel).
const CHILLU: Record<number, Sound> = {
    0x54: s("m"),
    0x55: s("y"),
    0x56: s("ḻ", "zh"),
    0x7a: s("ṇ", "n"),
    0x7b: s("n"),
    0x7c: s("r"),
    0x7d: s("l"),
    0x7e: s("ḷ", "l"),
    0x7f: s("k"),
};

const ZWJ = 0x200d;
const ZWNJ = 0x200c;
const DANDA = 0x0964;
const DOUBLE_DANDA = 0x0965;

// --- Classifier --------------------------------------------------------------

interface Lookup {
    lang: LanguageConfig;
    /** The inherent vowel every bare consonant carries (a; phonetic o in Bengali). */
    inherent: Sound;
    consonantByChar: Map<string, { iso: string; phonetic: string; group: string }>;
    vowelByChar: Map<string, Sound>;
    matraBySign: Map<string, Sound>;
    /** Curated nukta letters (base + nukta sign, NFC) -> onset sound, e.g. "ख़" -> k͟h. */
    nuktaOnset: Map<string, Sound>;
}

const lookupCache = new WeakMap<AlphabetData, Map<string, Lookup>>();

function buildLookup(lang: LanguageConfig, alphabet: AlphabetData): Lookup {
    let perLang = lookupCache.get(alphabet);
    if (!perLang) {
        perLang = new Map();
        lookupCache.set(alphabet, perLang);
    }
    const cached = perLang.get(lang.code);
    if (cached) return cached;
    const single = (t: string) => [...t].length === 1;
    const inherentDef = alphabet.vowels.find((v) => v.sign === "") ?? alphabet.vowels[0];
    const lookup: Lookup = {
        lang,
        inherent: s(inherentDef?.iso || "a", inherentDef?.phonetic || "a"),
        consonantByChar: new Map(
            alphabet.consonants
                .filter((c) => single(c.native))
                .map((c) => [c.native, { iso: c.onsetIso, phonetic: c.onsetPhonetic, group: c.group }]),
        ),
        vowelByChar: new Map(alphabet.vowels.filter((v) => single(v.native)).map((v) => [v.native, { iso: v.iso, phonetic: v.phonetic }])),
        matraBySign: new Map(
            alphabet.vowels.filter((v) => v.sign && single(v.sign)).map((v) => [v.sign, { iso: v.iso, phonetic: v.phonetic }]),
        ),
        nuktaOnset: new Map(
            alphabet.consonants
                .map((c) => ({ c, chars: [...c.native.normalize("NFC")] }))
                .filter(({ chars }) => chars.length === 2 && chars[1].codePointAt(0) === lang.unicodeBase + 0x3c)
                .map(({ c, chars }) => [chars.join(""), s(c.onsetIso, c.onsetPhonetic)]),
        ),
    };
    perLang.set(lang.code, lookup);
    return lookup;
}

/** Indo-Aryan scripts have one e / o (romanized plainly as e / o) and say vocalic r / l as "ri" / "li". */
function adjustVowel(sound: Sound, offset: number, lang: LanguageConfig): Sound {
    if (!isIndoAryan(lang)) return sound;
    if (offset === 0x0f) return s("e");
    if (offset === 0x13) return s("o");
    if (offset === 0x0b || offset === 0x60) return s(sound.iso, "ri");
    if (offset === 0x0c || offset === 0x61) return s(sound.iso, "li");
    return sound;
}

function matraDescription(lk: Lookup, off: number, sound: Sound): string {
    const { lang } = lk;
    const base = `Vowel sign '${sound.phonetic}' (${sound.iso}) — replaces the consonant's inherent '${lk.inherent.phonetic}'.`;
    const named = lang.script === "telugu" && TELUGU_MATRA_NAMES[off] ? `${TELUGU_MATRA_NAMES[off]} — ` : "";
    let where = "";
    if (PRE_BASE[lang.script]?.includes(off)) where = " Written before the consonant but read after it.";
    else if (SPLIT[lang.script]?.includes(off)) where = " Written in two parts, on both sides of the consonant.";
    return `${named}${base}${where}`;
}

function classify(ch: string, lk: Lookup): Segment | null {
    if (/\s/.test(ch)) return null; // skip spaces between words
    const { lang, inherent } = lk;
    const cp = ch.codePointAt(0)!;
    const off = cp - lang.unicodeBase;
    const inBlock = off >= 0 && off < 0x80;
    const withInherent = (onset: Sound): Sound => s(onset.iso + inherent.iso, onset.phonetic + inherent.phonetic);

    if (cp === ZWJ || cp === ZWNJ) {
        return {
            char: ch,
            iso: "",
            phonetic: "",
            silent: true,
            kind: "joiner",
            description:
                cp === ZWJ
                    ? "Zero-width joiner — invisible; asks for a joined / half form."
                    : "Zero-width non-joiner — invisible; keeps letters from joining into a conjunct.",
        };
    }
    if (cp === DANDA || cp === DOUBLE_DANDA) {
        return {
            char: ch,
            iso: cp === DANDA ? "." : "..",
            phonetic: cp === DANDA ? "." : "..",
            silent: true,
            kind: "punctuation",
            description: cp === DANDA ? "Danda — full stop at the end of a sentence." : "Double danda — ends a verse or paragraph.",
        };
    }

    // Curated alphabet data first.
    const cons = lk.consonantByChar.get(ch);
    if (cons) {
        const fallback = inBlock ? CONSONANT_AT[off]?.desc : undefined;
        return {
            char: ch,
            ...withInherent(cons),
            kind: "consonant",
            description: fallback ?? `${cons.group} consonant.`,
        };
    }
    const vowel = lk.vowelByChar.get(ch);
    if (vowel) {
        return { char: ch, iso: vowel.iso, phonetic: vowel.phonetic, kind: "vowel", description: `Independent vowel '${vowel.phonetic}' — used at the start of a word or syllable.` };
    }
    const matra = lk.matraBySign.get(ch);
    if (matra) {
        return { char: ch, iso: matra.iso, phonetic: matra.phonetic, kind: "matra", description: matraDescription(lk, off, matra) };
    }

    // Anything outside the language's script block (Latin letters, ASCII digits,
    // punctuation, other scripts) is not part of what is being read: skip it
    // rather than describing "R + e + a + d" as letters.
    if (!inBlock) return null;

    // Script-specific marks that share offsets with other marks.
    if (lang.script === "tamil" && off === 0x03) {
        return { char: ch, iso: "ḵ", phonetic: "h", kind: "special", description: "Aytham (ஃ) — a rare guttural sound; also used with ப / ஜ to write 'f' / 'z' in loanwords." };
    }
    if (lang.script === "gurmukhi") {
        if (off === 0x70) return { char: ch, iso: "ṁ", phonetic: "n", kind: "anusvara", description: "Tippi — nasalizes the vowel (used with short vowels)." };
        if (off === 0x71) return { char: ch, iso: "", phonetic: "", silent: true, kind: "special", description: "Addak — doubles (geminates) the following consonant." };
        if (off === 0x72 || off === 0x73) return { char: ch, iso: "", phonetic: "", silent: true, kind: "special", description: off === 0x72 ? "Iri — vowel bearer for i / e sounds." : "Ura — vowel bearer for u / o sounds." };
        if (off === 0x75) return { char: ch, iso: "y", phonetic: "y", kind: "special", description: "Yakash — subscript 'y'." };
    }
    if (lang.script === "bengali" && off === 0x4e) {
        return { char: ch, iso: "t", phonetic: "t", kind: "chillu", description: "Khanda ta (ৎ) — a 't' with no vowel, used at the end of a syllable." };
    }
    if (lang.script === "malayalam") {
        if (CHILLU[off]) {
            const c = CHILLU[off];
            return { char: ch, iso: c.iso, phonetic: c.phonetic, kind: "chillu", description: `Chillu ${c.phonetic} — a pure consonant with no vowel, used at the end of a syllable.` };
        }
        if (off === 0x4e) return { char: ch, iso: "r", phonetic: "r", kind: "special", description: "Dot reph — an 'r' written above the following consonant." };
        if (off === 0x3b || off === 0x3c) return { char: ch, iso: "", phonetic: "", silent: true, kind: "halant", description: `Virama variant — removes the inherent '${inherent.phonetic}'.` };
    }
    if ((lang.script === "telugu" || lang.script === "kannada" || lang.script === "malayalam" || lang.script === "bengali" || lang.script === "tamil") && off === 0x57) {
        return { char: ch, iso: "", phonetic: "", silent: true, kind: "matra", description: "Length mark — the second part of a two-part vowel sign." };
    }
    if (lang.script === "telugu" && (off === 0x55 || off === 0x56)) {
        return { char: ch, iso: "", phonetic: "", silent: true, kind: "matra", description: "Length mark — part of a vowel sign." };
    }

    // Generic, ISCII-parallel marks.
    switch (off) {
        case 0x4d:
            return {
                char: ch,
                iso: "",
                phonetic: "",
                silent: true,
                kind: "halant",
                description:
                    lang.script === "telugu"
                        ? "Virama / pollu — removes the inherent 'a' vowel from a consonant, making it pure or forming a conjunct."
                        : lang.script === "tamil"
                          ? "Pulli (virama) — removes the inherent 'a', leaving a pure consonant."
                          : lang.script === "malayalam"
                            ? "Chandrakkala (virama) — removes the inherent 'a'; at the end of a word it leaves a short 'u'-like sound."
                            : lang.script === "bengali"
                              ? `Hasanta (virama) — removes the inherent '${inherent.phonetic}' vowel from a consonant, making it pure or forming a conjunct.`
                              : `Virama / halant — removes the inherent '${inherent.phonetic}' vowel from a consonant, making it pure or forming a conjunct.`,
            };
        case 0x02:
            return lang.script === "bengali"
                ? { char: ch, iso: "ṁ", phonetic: "ng", kind: "anusvara", description: "Anusvara (ং) — an 'ng' sound after the vowel." }
                : { char: ch, iso: "ṁ", phonetic: "m", kind: "anusvara", description: "Anusvara — nasalizes the preceding vowel ('m' / 'n' / 'ng' depending on the next consonant)." };
        case 0x03:
            return { char: ch, iso: "ḥ", phonetic: "h", kind: "visarga", description: "Visarga — a soft aspirated 'h' ending." };
        case 0x01:
            return { char: ch, iso: "m̐", phonetic: "n", kind: "candrabindu", description: "Candrabindu — nasalizes the vowel (sound through the nose)." };
        case 0x3c:
            return { char: ch, iso: "", phonetic: "", silent: true, kind: "nukta", description: "Nukta — a dot that changes the preceding consonant's sound (e.g. j → z, ph → f)." };
        case 0x3d:
            return { char: ch, iso: "'", phonetic: "'", silent: true, kind: "special", description: "Avagraha — marks an elided 'a' or a lengthened vowel." };
    }

    const vOff = VOWEL_AT[off];
    if (vOff) {
        const v = adjustVowel(vOff, off, lang);
        return { char: ch, iso: v.iso, phonetic: v.phonetic, kind: "vowel", description: `Independent vowel '${v.phonetic}' — used at the start of a word or syllable.` };
    }
    const mVowel = MATRA_TO_VOWEL[off];
    if (mVowel !== undefined) {
        const v = adjustVowel(VOWEL_AT[mVowel], mVowel, lang);
        return { char: ch, iso: v.iso, phonetic: v.phonetic, kind: "matra", description: matraDescription(lk, off, v) };
    }
    const c = CONSONANT_AT[off];
    if (c) {
        return { char: ch, ...withInherent(c), kind: "consonant", description: c.desc };
    }
    if (off >= 0x66 && off <= 0x6f) {
        const d = String(off - 0x66);
        return { char: ch, iso: d, phonetic: d, kind: "digit", description: `Digit ${d}.` };
    }
    return { char: ch, iso: ch, phonetic: ch, kind: "other", description: "Other sign." };
}

// --- Akshara grouping -------------------------------------------------------

function isAddak(seg: Segment, lang: LanguageConfig): boolean {
    // Gurmukhi addak (U+0A71) is written over the akshara before the doubled consonant.
    return lang.script === "gurmukhi" && seg.char.codePointAt(0) === lang.unicodeBase + 0x71;
}

/** Kinds that attach to the akshara they follow. */
const ATTACHING: ReadonlySet<SegmentKind> = new Set(["matra", "halant", "anusvara", "visarga", "candrabindu", "nukta", "joiner"]);

/** A consonant segment's romanization without its inherent vowel. */
function onsetOf(val: string, inherent: string): string {
    return inherent && val.endsWith(inherent) ? val.slice(0, val.length - inherent.length) : val;
}

/** The first half of a doubled consonant is unaspirated: ਮੱਖੀ = makkhī, ਮੱਛੀ = macchī (phonetic macchhee). */
function geminatePrefix(onset: string, scheme: "iso" | "phonetic"): string {
    if (scheme === "phonetic" && (onset === "ch" || onset === "chh")) return "c";
    if (onset.length > 1 && onset.endsWith("h") && !/^(sh|zh)$/.test(onset)) return onset.slice(0, -1).replace(/[\u0300-\u036f]+$/, ""); // k͟h -> k
    return onset;
}

interface Spoken {
    iso: string;
    phonetic: string;
}

function romanizeAkshara(segments: Segment[], spoken: Spoken[], scheme: "iso" | "phonetic", inherent: Sound): string {
    const inh = scheme === "iso" ? inherent.iso : inherent.phonetic;
    let out = "";
    let pendingInherent = false; // consonant waiting to learn its vowel
    let onsetStart = -1; // where the last consonant's onset starts in `out`
    segments.forEach((seg, i) => {
        const val = spoken[i][scheme];
        if (seg.kind === "consonant") {
            if (pendingInherent) out += inh;
            onsetStart = out.length;
            out += onsetOf(val, inh);
            pendingInherent = true;
        } else if (seg.kind === "nukta" && val && onsetStart >= 0) {
            // the nukta changes the consonant before it: ढ (ḍh) + ़ = ढ़ (ṛh)
            out = out.slice(0, onsetStart) + onsetOf(val, inh);
        } else if (seg.kind === "matra") {
            out += val;
            pendingInherent = false;
        } else if (seg.kind === "halant") {
            out += val; // silent, except a Malayalam word-final chandrakkala (ŭ)
            pendingInherent = false;
        } else if (seg.kind === "nukta" || seg.kind === "joiner") {
            // no sound of its own
        } else {
            if (pendingInherent) out += inh;
            pendingInherent = false;
            out += val;
        }
    });
    if (pendingInherent) out += inh;
    return out;
}

/**
 * Sounds that depend on the neighbouring letters, following the same learner
 * rules as the word lists (src/lib/romanize.ts):
 * - anusvara: m before p/b/m/v, n before other consonants; at the end of a
 *   word m in the Dravidian languages, n in the Indo-Aryan ones (always m in
 *   Malayalam, always ng in Bengali); Dravidian also m before y/r/l/sibilants/h;
 * - conjunct spellings (phonetic only): ñ before c/j and ṅ before k/g → n;
 *   ññ → nj, ṅṅ → ng; cc → cch; jñ → gn / gy / dny / jn by language;
 *   Malayalam ṟṟ → tt, nṟ → nt; Tamil ṟṟ → tr, ṉṟ → ndr;
 * - Malayalam word-final chandrakkala: a short ŭ (samvruthokaram).
 * Updates the anusvara / chandrakkala segments in place (their sound here) and
 * returns per-segment values for the akshara romanization.
 */
function contextualize(segments: Segment[], lk: Lookup): Spoken[] {
    const { lang, inherent } = lk;
    const dravidian = !isIndoAryan(lang);
    const spoken: Spoken[] = segments.map((x) => ({ iso: x.iso, phonetic: x.phonetic }));
    const isLetter = (x: Segment | undefined) => !!x && x.kind !== "punctuation" && x.kind !== "digit" && x.kind !== "other";
    const onset = (i: number) => (segments[i].kind === "chillu" ? segments[i].iso : onsetOf(effectiveIso(segments, i), inherent.iso));
    const setPh = (i: number, ph: string) => {
        // consonants keep their inherent vowel (stripped / re-added by romanizeAkshara)
        spoken[i] = { iso: spoken[i].iso, phonetic: segments[i].kind === "consonant" ? ph + inherent.phonetic : ph };
    };
    /** First consonant `i` + virama + consonant `j`. */
    const clusterPair = (i: number, j: number) => {
        const a = onset(i);
        const b = onset(j);
        const prevCons = segments[i - 1]?.kind === "halant" && segments[i - 2]?.kind === "consonant" ? onset(i - 2) : "";
        if (a === "j" && b === "ñ") {
            const jna = JNA[lang.code]; // "gn" -> g + n, "dny" -> d + ny
            setPh(i, jna.slice(0, 1));
            setPh(j, jna.slice(1));
        } else if ((a === "ñ" && b === "ñ") || (a === "ṅ" && b === "ṅ")) {
            setPh(i, "");
            setPh(j, a === "ñ" ? "nj" : "ng");
        } else if ((a === "ñ" && /^[cj]/.test(b)) || (a === "ṅ" && /^[kg]/.test(b))) {
            setPh(i, "n");
        } else if (a === "c" && /^c/.test(b)) {
            setPh(i, "c"); // cc -> cch, c + ch -> cchh
        } else if (lang.script === "malayalam" && a === "ṟ" && b === "ṟ") {
            if (/^[kgcjṭḍtdpbsśṣ]/.test(prevCons)) {
                setPh(i, "t"); // സ്റ്റ st, പ്റ്റ pt
                setPh(j, "");
            } else {
                setPh(i, "t");
                setPh(j, "t");
            }
        } else if (lang.script === "malayalam" && (a === "n" || a === "ṉ") && b === "ṟ") {
            setPh(j, "t"); // ന്റ / ൻ്റ nt
        } else if (lang.script === "tamil" && a === "ṟ" && b === "ṟ") {
            setPh(i, "t");
            setPh(j, "r");
        } else if (lang.script === "tamil" && a === "ṉ" && b === "ṟ") {
            setPh(j, "dr");
        }
    };
    segments.forEach((seg, i) => {
        const next = segments[i + 1];
        if (seg.kind === "anusvara" && lang.script !== "bengali") {
            let ph: string;
            if (lang.script === "malayalam") ph = "m";
            else if (next?.kind === "consonant") {
                const o = effectiveIso(segments, i + 1).charAt(0);
                ph = /[pbmv]/.test(o) || (dravidian && /[yrlśṣsh]/.test(o)) ? "m" : "n";
            } else ph = isLetter(next) ? "n" : dravidian ? "m" : "n";
            segments[i] = { ...seg, phonetic: ph };
            spoken[i] = { iso: seg.iso, phonetic: ph };
        } else if (seg.kind === "halant" && lang.script === "malayalam" && !isLetter(next) && seg.char.codePointAt(0) === lang.unicodeBase + 0x4d) {
            segments[i] = {
                ...seg,
                iso: "ŭ",
                phonetic: "u",
                silent: false,
                description: "Chandrakkala at the end of a word — removes the inherent 'a' but leaves a short 'ŭ' sound (samvruthokaram).",
            };
            spoken[i] = { iso: "ŭ", phonetic: "u" };
        } else if ((seg.kind === "consonant" || seg.kind === "chillu") && next?.kind === "halant") {
            const after = segments[i + 2];
            if (after?.kind !== "consonant") return;
            clusterPair(i, i + 2);
        }
    });
    return spoken;
}

function groupAksharas(segments: Segment[], lk: Lookup): Akshara[] {
    const { lang, inherent } = lk;
    const spoken = contextualize(segments, lk);
    const groups: number[][] = [];
    let current: number[] | null = null;
    // Tamil writes the pulli visibly instead of forming conjuncts (except க்ஷ).
    const joinsAfterVirama = lang.script !== "tamil";
    segments.forEach((seg, i) => {
        const prev = current ? segments[current[current.length - 1]] : undefined;
        const afterVirama = prev?.kind === "halant";
        const afterZwj = prev?.kind === "joiner" && prev.char.codePointAt(0) === ZWJ;
        const attach =
            current !== null &&
            (ATTACHING.has(seg.kind) ||
                (seg.kind === "consonant" && (afterZwj || (afterVirama && joinsAfterVirama))) ||
                (seg.kind === "special" && isAddak(seg, lang)));
        if (attach && current) current.push(i);
        else {
            current = [i];
            groups.push(current);
        }
    });
    const aksharas = groups.map((g) => {
        const segs = g.map((i) => segments[i]);
        const sp = g.map((i) => spoken[i]);
        return {
            text: segs.map((x) => x.char).join(""),
            segments: segs,
            iso: romanizeAkshara(segs, sp, "iso", inherent),
            phonetic: romanizeAkshara(segs, sp, "phonetic", inherent),
        };
    });
    // Gurmukhi addak doubles the next consonant (unaspirated): ਪੱਕਾ = pak + kaa, ਮੱਖੀ = mak + khee.
    aksharas.forEach((a, i) => {
        const nextSegs = aksharas[i + 1]?.segments;
        if (nextSegs?.[0]?.kind === "consonant" && a.segments.some((x) => isAddak(x, lang))) {
            a.iso += geminatePrefix(onsetOf(effectiveIso(nextSegs, 0), inherent.iso), "iso");
            a.phonetic += geminatePrefix(onsetOf(effectivePhonetic(nextSegs, 0), inherent.phonetic), "phonetic");
        }
    });
    return aksharas;
}

/** A consonant's sound as spoken: a following nukta that changes it wins (ड + ़ = ṛa). */
function effectiveIso(segments: Segment[], i: number): string {
    const n = segments[i + 1];
    return segments[i].kind === "consonant" && n?.kind === "nukta" && n.iso ? n.iso : segments[i].iso;
}
function effectivePhonetic(segments: Segment[], i: number): string {
    const n = segments[i + 1];
    return segments[i].kind === "consonant" && n?.kind === "nukta" && n.phonetic ? n.phonetic : segments[i].phonetic;
}

function classifyAll(text: string, lk: Lookup): Segment[] {
    const { lang, inherent } = lk;
    const out: Segment[] = [];
    for (const ch of text.normalize("NFC")) {
        const seg = classify(ch, lk);
        if (!seg) continue;
        // NFC splits nukta letters (ज़, ড়, ਫ਼ …) into base + nukta. The base keeps
        // its own name (ढ = ḍha); the nukta segment carries the changed sound
        // (ढ + ़ → ढ़ = ṛha), which the akshara romanization then uses.
        const prev = out[out.length - 1];
        if (seg.kind === "nukta" && prev?.kind === "consonant") {
            const curated = lk.nuktaOnset.get(prev.char + ch);
            const target = NUKTA_OF[prev.char.codePointAt(0)! - lang.unicodeBase];
            const fallback = target !== undefined ? CONSONANT_AT[target] : undefined;
            const onset = curated ?? fallback;
            if (onset) {
                const iso = onset.iso + inherent.iso;
                const phonetic = onset.phonetic + inherent.phonetic;
                const what = fallback ? `: ${fallback.desc.replace(/^Consonant with nukta: /, "").replace(/\.$/, "")}` : "";
                out.push({
                    ...seg,
                    iso,
                    phonetic,
                    silent: false,
                    // phonetic names, or ISO where the phonetic spelling does not change (ख kha → ख़ k͟ha)
                    description:
                        phonetic === prev.phonetic
                            ? `Nukta — turns ${prev.char} (${prev.iso}) into ${prev.char}${ch} (${iso})${what}.`
                            : `Nukta — turns ${prev.char} (${prev.phonetic}) into ${prev.char}${ch} (${phonetic})${what}.`,
                });
                continue;
            }
        }
        out.push(seg);
    }
    return out;
}

/** Split a native-script string into described character segments. */
export function breakdownWord(text: string, lang: LanguageConfig, alphabet: AlphabetData): Segment[] {
    const lk = buildLookup(lang, alphabet);
    const segments = classifyAll(text, lk);
    contextualize(segments, lk);
    return segments;
}

export interface WordGroup {
    /** The original word text. */
    word: string;
    segments: Segment[];
    aksharas: Akshara[];
}

const EDGE_PUNCT = /^[\s.,!?;:'"«»“”‘’()\-–—…।॥]+|[\s.,!?;:'"«»“”‘’()\-–—…।॥]+$/g;

/**
 * Split a (possibly multi-word) string into per-word groups, each with its own
 * described character segments and akshara grouping. Punctuation is trimmed
 * from word boundaries so the displayed word stays clean.
 */
export function breakdownByWords(text: string, lang: LanguageConfig, alphabet: AlphabetData): WordGroup[] {
    return text
        .split(/\s+/)
        .map((w) => w.replace(EDGE_PUNCT, ""))
        .filter((w) => w.length > 0)
        .map((raw) => {
            const lk = buildLookup(lang, alphabet);
            const segments = classifyAll(raw, lk);
            // Show only what was broken down (foreign letters / punctuation are skipped).
            const word = segments.map((x) => x.char).join("");
            return { word, segments, aksharas: groupAksharas(segments, lk) };
        })
        .filter((g) => g.segments.length > 0);
}
