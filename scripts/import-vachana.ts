/*
 * Import the vachana word lists into leepi's per-language word files.
 *
 *   npx tsx scripts/import-vachana.ts            # import + validate
 *   npx tsx scripts/import-vachana.ts --check    # validate the existing output only
 *   npx tsx scripts/import-vachana.ts --report /tmp/report.json   # also dump every drop
 *
 * Source: ../vachana/src/data/languages/<lang>.ts (override with VACHANA_DIR).
 * The vachana files are treated as untrusted data: they are parsed with a regex,
 * never imported or executed.
 *
 * Output (WordRow = { id, native, iso, phonetic, english, category, level }):
 *   src/data/langs/{hi,mr,gu,bn,pa,ta,kn,ml}/words.json   id = w-<vachanaId>
 *   src/data/langs/te/words-vachana.json                  id = w-<1000 + vachanaId>
 *     (only Telugu words leepi does not already have)
 *
 * See scripts/IMPORT-VACHANA.md for what is cleaned and dropped.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { ROMAN_LANGS, ZERO_WIDTH, romanizeWord, type RomanLang } from "../src/lib/romanize";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VACHANA_DIR = process.env.VACHANA_DIR ?? join(ROOT, "..", "vachana", "src", "data", "languages");
const LANGS_DIR = join(ROOT, "src", "data", "langs");
const TELUGU_ID_OFFSET = 1000;

// ---------------------------------------------------------------------------
// Types and language table
// ---------------------------------------------------------------------------

type Code = "te" | "hi" | "mr" | "gu" | "bn" | "pa" | "ta" | "kn" | "ml";

interface WordRow {
    id: string;
    native: string;
    iso: string;
    phonetic: string;
    english: string;
    category: string;
    level: number;
}

interface RawEntry {
    id: number;
    native: string;
    romanized: string;
    translation: string;
}

/** Romanization settings (src/lib/romanize.ts) + the vachana source file name. */
interface LangDef extends RomanLang {
    file: string;
}

const VACHANA_FILE: Record<Code, string> = {
    te: "telugu",
    hi: "hindi",
    mr: "marathi",
    gu: "gujarati",
    bn: "bengali",
    pa: "punjabi",
    ta: "tamil",
    kn: "kannada",
    ml: "malayalam",
};

const LANGS: LangDef[] = (Object.keys(VACHANA_FILE) as Code[]).map((code) => ({ ...ROMAN_LANGS[code], file: VACHANA_FILE[code] }));

// ---------------------------------------------------------------------------
// Parsing (regex only; the source is untrusted)
// ---------------------------------------------------------------------------

const QSTR = String.raw`('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")`;
const ENTRY_RE = new RegExp(
    String.raw`\{\s*'id':\s*(\d{1,5}),\s*'native':\s*${QSTR},\s*'romanized':\s*${QSTR},\s*'translation':\s*${QSTR}\s*\}`,
    "g",
);

function unquote(s: string): string {
    return s
        .slice(1, -1)
        .replace(/\\u([0-9a-fA-F]{4})|\\(.)/g, (_m, hex: string | undefined, ch: string | undefined) =>
            hex ? String.fromCharCode(parseInt(hex, 16)) : (ch ?? ""),
        );
}

function parseVachana(file: string): RawEntry[] {
    const path = join(VACHANA_DIR, `${file}.ts`);
    const text = readFileSync(path, "utf8");
    const out: RawEntry[] = [];
    for (const m of text.matchAll(ENTRY_RE)) {
        const e = { id: Number(m[1]), native: unquote(m[2]), romanized: unquote(m[3]), translation: unquote(m[4]) };
        if (e.native.length > 200 || e.translation.length > 200) continue; // implausible; ignore
        out.push(e);
    }
    const declared = (text.match(/'id':\s*\d+/g) ?? []).length;
    if (declared !== out.length) {
        throw new Error(`${file}: parsed ${out.length} entries but saw ${declared} ids; source format changed?`);
    }
    return out;
}

// ---------------------------------------------------------------------------
// Primer structure: exclusions, categories, English fixes
// ---------------------------------------------------------------------------

/** Culture-heavy, low-value sections that are not imported. */
function excludedSection(id: number): string | null {
    if (id >= 521 && id <= 580) return "year-names";
    if (id >= 581 && id <= 610) return "lunar-days";
    if (id >= 630 && id <= 641) return "zodiac";
    if (id >= 662 && id <= 688) return "lunar-stars";
    if (id >= 689 && id <= 695) return "sages";
    return null;
}

/** Theme category by vachana id (ids are the same concept in every language). */
function categoryFor(id: number): string {
    if (id <= 493) return "general"; // letter-ordered primer words: mixed topics
    if (id <= 520) return "time";
    if (id >= 611 && id <= 629) return "time";
    if (id >= 642 && id <= 649) return "directions";
    if (id >= 650 && id <= 661) return "colors"; // leepi's existing spelling
    if (id >= 696 && id <= 704) return "culture";
    if (id >= 705 && id <= 713) return "objects";
    if (id >= 714 && id <= 722) return "food";
    if (id >= 723 && id <= 737) return "emotions";
    if (id >= 738 && id <= 759) return "body";
    if (id >= 760 && id <= 803) return "people";
    if (id >= 804 && id <= 840) return "food";
    if (id >= 841 && id <= 860) return "nature";
    if (id >= 861 && id <= 884) return "animals";
    if (id >= 885 && id <= 906) return "home";
    if (id >= 907 && id <= 914) return "objects";
    if (id >= 915 && id <= 934) return "food";
    if (id >= 935 && id <= 954) return "objects";
    if (id >= 955 && id <= 962) return "adjectives";
    if (id >= 963 && id <= 972) return "home";
    return "general";
}

const isThemeSection = (id: number) => id >= 494;

/** Telugu primer levels (the primer is ordered by difficulty only in Telugu). */
function teluguPrimerLevel(id: number): number | null {
    if (id <= 51) return 1;
    if (id <= 365) return 2;
    if (id <= 493) return 3;
    return null;
}

/** Same rule as leepi's existing Telugu words (scripts/build-data.ts): code-point length. */
function lengthLevel(native: string): number {
    const n = [...native].length;
    if (n <= 3) return 1;
    if (n <= 6) return 2;
    return 3;
}

/**
 * English fixes by id: typos, casing of proper nouns, non-ASCII, vague or wrong
 * glosses. Everything else is trimmed and lowercased.
 */
const EN_FIX: Record<number, string> = {
    4: "fly (insect)",
    100: "to fly",
    127: "to bear (endure)",
    159: "date (fruit)",
    182: "champak flower",
    77: "Lord Shiva",
    80: "chisel",
    84: "horse gram",
    87: "spring (water source)",
    88: "aerial roots",
    156: "donkey",
    174: "Goddess Saraswati",
    185: "Shivaji",
    219: "dozen",
    271: "Arjuna",
    275: "accommodation",
    285: "to bear (endure)",
    297: "river Yamuna",
    306: "highway",
    328: "Saturn",
    337: "six-faced lord (Kartikeya)",
    371: "Lord Brahma",
    372: "cobbler",
    381: "Cupid",
    390: "Tipu Sultan",
    396: "hollow",
    412: "Lord Buddha",
    427: "supreme spirit",
    429: "Lord Krishna",
    431: "Lord Vishnu",
    432: "third eye",
    436: "Buddhism",
    439: "bear (animal)",
    440: "sun",
    445: "Lord Indra",
    450: "one of the Vedas",
    453: "Karna",
    457: "Lord Vishnu",
    466: "Indra's weapon",
    472: "Lord Vishnu",
    481: "Himalayan mountain",
    490: "Red Sea",
    492: "centipede",
    508: "six-month period",
    510: "twelve-year period",
    511: "Krita Yuga",
    512: "Treta Yuga",
    513: "Dwapara Yuga",
    514: "Kali Yuga",
    515: "spring (season)",
    518: "autumn", // sharad; vachana had "begining of winter"
    519: "early winter", // hemanta
    520: "late winter", // shishira; vachana had "autumn"
    611: "January",
    612: "February",
    613: "March",
    614: "April",
    615: "May",
    616: "June",
    617: "July",
    618: "August",
    619: "September",
    620: "October",
    621: "November",
    622: "December",
    623: "Sunday",
    624: "Monday",
    625: "Tuesday",
    626: "Wednesday",
    627: "Thursday",
    628: "Friday",
    629: "Saturday",
    696: "Sun",
    697: "Moon",
    698: "Mars",
    699: "Mercury",
    700: "Jupiter",
    701: "Venus",
    702: "Saturn",
    703: "Rahu (dragon's head)",
    704: "Ketu (dragon's tail)",
    715: "horse gram",
    716: "green gram",
    717: "black gram",
    719: "kidney beans (rajma)",
    720: "red gram",
    721: "Bengal gram (chickpea)",
    722: "sesame",
    762: "grandmother (maternal)",
    780: "granddaughter",
    788: "blacksmith",
    792: "oil presser",
    818: "colocasia (taro root)",
    828: "jamun (black plum)",
    835: "date (fruit)",
    837: "jujube (ber)",
    841: "peepal tree",
    843: "Indian beech tree (pongamia)",
    851: "ashoka tree",
    858: "pandanus (screw pine)",
    860: "marjoram",
    889: "grater",
    919: "cumin seeds",
    921: "asafoetida",
    924: "cardamom",
    928: "chilli powder",
    931: "red gram dal",
    932: "black gram dal",
    933: "Bengal gram dal",
    934: "green gram dal",
    940: "earrings (tops)",
    945: "head locket",
    947: "ear studs",
    952: "nose stud",
    968: "wardrobe (almirah)",
};

/** Per-language English fixes where that language's word means something else. */
const EN_LANG_FIX: Partial<Record<Code, Record<number, string>>> = {
    ml: { 779: "grandchild" }, // പേരക്കുട്ടി is used for both 779 and 780
};

function englishFor(code: Code, id: number, raw: string): string {
    const fixed = EN_LANG_FIX[code]?.[id] ?? EN_FIX[id];
    if (fixed) return fixed;
    return raw.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
}

/** Native-text typo fixes. */
const NATIVE_FIX: Partial<Record<Code, Record<number, [string, string]>>> = {
    te: { 894: ["ముళ్ళచెంఛా", "ముళ్ళచెంచా"] }, // "fork" (the audit said 895; it is 894)
};

/**
 * When the same native word appears under several ids, these ids win their group
 * (hand-picked where the default rule would keep a wrong or obscure gloss).
 */
const PREFER: Partial<Record<Code, number[]>> = {
    te: [856], // గులాబి: rose, not pink
    hi: [150], // घड़ा: pot, not flagon
    mr: [241, 926], // मंथन churning (not churner); चिंच tamarind (not tamarind tree)
    gu: [241, 33], // મંથન churning; માળા garland
    bn: [3, 241, 373, 823], // ঘর house; মন্থন churning; পাউডার powder; লাউ bottle gourd
    pa: [882], // ਸ਼ੇਰ lion
    ta: [238, 258, 354, 772, 856, 891], // கதை story; நடை walk; கணம் moment; அண்ணன் elder brother; ரோஜா rose; பாத்திரம் vessel
    kn: [354, 856, 891, 901], // ಕ್ಷಣ moment; ಗುಲಾಬಿ rose; ಪಾತ್ರೆ vessel; ಒನಕೆ pestle (pounder)
    ml: [772, 783, 891], // ചേട്ടൻ elder brother; മരുമകൻ nephew; പാത്രം vessel
};

// ---------------------------------------------------------------------------
// Native-text cleaning
// ---------------------------------------------------------------------------

const HAS_ZERO_WIDTH = /[\u200B-\u200D\u2060\uFEFF\u00AD]/;

function cleanNative(s: string): string {
    return s
        .normalize("NFC")
        .replace(ZERO_WIDTH, "")
        .replace(/['\u2018\u2019]/g, "") // pa 432 "ਮੱਥੇ 'ਤੇ": elision apostrophe
        .replace(/\s+/g, " ")
        .trim();
}

/**
 * Code points outside the language's block (other than space and hyphen),
 * including ASCII digits: a reading primer should not mix "12" into native text.
 */
function foreignChars(s: string, base: number): string[] {
    const bad: string[] = [];
    for (const ch of s) {
        const cp = ch.codePointAt(0)!;
        if (cp >= base && cp < base + 0x80) continue;
        if (ch === " " || ch === "-") continue;
        bad.push(ch);
    }
    return bad;
}

// ---------------------------------------------------------------------------
// Romanization lives in src/lib/romanize.ts (shared with build-data.ts). What
// stays here is the cross-check against vachana's own Tamil romanization.
// ---------------------------------------------------------------------------

/** ASCII-fold vachana's own Tamil romanization the same way (used when it agrees with ours). */
function foldVachanaTamil(rom: string): string | null {
    let s = rom.normalize("NFC").trim().toLowerCase();
    if (!/^[a-zāīūēōṭḍṇṉḷḻṟñṅśṣ' -]+$/.test(s)) return null;
    s = s.replace(/ṉṟ/g, "ndr").replace(/ṟṟ/g, "tr").replace(/ñc/g, "nj").replace(/ñ/g, "nj").replace(/ṅ/g, "n");
    s = s.replace(/ch/g, "\u0001").replace(/cc/g, "\u0003").replace(/c/g, "ch");
    s = s.replace(/\u0003/g, "cch").replace(/\u0001/g, "ch");
    s = s
        .replace(/ā/g, "aa").replace(/ī/g, "ee").replace(/ū/g, "oo").replace(/ē/g, "e").replace(/ō/g, "o")
        .replace(/[ṭ]/g, "t").replace(/[ḍ]/g, "d").replace(/[ṇṉ]/g, "n").replace(/ḷ/g, "l").replace(/ḻ/g, "zh")
        .replace(/ṟ/g, "r").replace(/[śṣ]/g, "sh").replace(/'/g, "").replace(/zhh/g, "zh");
    return s.replace(/\s+/g, " ");
}

function levenshtein(a: string, b: string): number {
    const x = [...a];
    const y = [...b];
    let prev = Array.from({ length: y.length + 1 }, (_, j) => j);
    for (let i = 1; i <= x.length; i++) {
        const cur = [i];
        for (let j = 1; j <= y.length; j++) {
            cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
        }
        prev = cur;
    }
    return prev[y.length];
}

/** Voicing/length-insensitive skeleton used to check vachana's Tamil spelling is the same word. */
function tamilSkeleton(s: string): string {
    return s
        .replace(/zh/g, "L").replace(/ch|j|s/g, "c").replace(/[kgh]/g, "k").replace(/[td]/g, "t").replace(/[pb]/g, "p")
        .replace(/aa/g, "a").replace(/ee/g, "i").replace(/oo/g, "u").replace(/[- ']/g, "");
}

// ---------------------------------------------------------------------------
// Import
// ---------------------------------------------------------------------------

interface Candidate {
    vid: number;
    native: string;
    english: string;
    romanized: string;
    level: number;
}

interface Drop {
    vid: number;
    native: string;
    english: string;
    reason: string;
    detail?: string;
}

function rank(code: Code, c: Candidate, group: Candidate[]): number[] {
    const preferred = PREFER[code]?.includes(c.vid) ? 0 : 1;
    const theme = isThemeSection(c.vid) ? 0 : 1;
    // "X tree" loses to plain "X" for the same word
    const treeOfOther = /\stree$/.test(c.english) && group.some((g) => g.english === c.english.replace(/\stree$/, "")) ? 1 : 0;
    return [preferred, theme, treeOfOther, c.vid];
}
function cmpRank(a: number[], b: number[]): number {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
    return 0;
}

/** Telugu literary -ము vs spoken -ం (per word). */
const teSpoken = (s: string) => s.split(" ").map((w) => w.replace(/ము$/, "ం")).join(" ");

function spellingVariant(a: string, b: string, code: Code): boolean {
    if (code === "te" && teSpoken(a) === teSpoken(b)) return true;
    const d = levenshtein(a, b);
    const maxLen = Math.max([...a].length, [...b].length);
    if (d <= 1 || d / maxLen <= 0.25) return true;
    // one is the other plus a whole extra word ("वसंत" vs "वसंत ऋतु")
    if (a.startsWith(b + " ") || b.startsWith(a + " ") || a.endsWith(" " + b) || b.endsWith(" " + a)) return true;
    return false;
}

function loadLeepiTelugu(): { native: string; english: string; maxId: number }[] {
    const langPath = join(LANGS_DIR, "te", "words.json");
    const legacyPath = join(ROOT, "src", "data", "words.json");
    let rows: Array<Record<string, unknown>> = [];
    if (existsSync(langPath)) rows = JSON.parse(readFileSync(langPath, "utf8"));
    if (rows.length === 0 && existsSync(legacyPath)) rows = JSON.parse(readFileSync(legacyPath, "utf8"));
    if (rows.length === 0) throw new Error("could not find leepi's existing Telugu words");
    return rows.map((r) => ({
        native: cleanNative(String(r.native ?? r.telugu ?? "")),
        english: String(r.english ?? "").trim().toLowerCase(),
        maxId: Number(String(r.id).replace(/^w-/, "")),
    }));
}

function importLanguage(lang: LangDef, drops: Drop[]): WordRow[] {
    const raw = parseVachana(lang.file);
    const seenIds = new Set<number>();
    const candidates: Candidate[] = [];

    const maxId = Math.max(...raw.map((e) => e.id));
    const present = new Set(raw.map((e) => e.id));
    for (let id = 1; id <= Math.max(maxId, 972); id++) {
        if (!present.has(id)) drops.push({ vid: id, native: "", english: englishFor(lang.code, id, ""), reason: "missing-in-source" });
    }
    for (const e of raw) {
        const ref = REFERENCE_EN.get(e.id);
        if (ref !== undefined && ref !== e.translation.trim().toLowerCase()) {
            console.warn(`  warn ${lang.code} ${e.id}: translation "${e.translation}" differs from Telugu "${ref}"`);
        }
        const english = englishFor(lang.code, e.id, e.translation);
        const base: Omit<Drop, "reason"> = { vid: e.id, native: e.native, english };
        if (seenIds.has(e.id)) {
            drops.push({ ...base, reason: "duplicate-id" });
            continue;
        }
        seenIds.add(e.id);
        const section = excludedSection(e.id);
        if (section) {
            drops.push({ ...base, reason: `excluded:${section}` });
            continue;
        }
        let native = cleanNative(e.native);
        const fix = NATIVE_FIX[lang.code]?.[e.id];
        if (fix && native === fix[0]) native = fix[1];
        if (!native || !english) {
            drops.push({ ...base, reason: "empty" });
            continue;
        }
        if (/[0-9]/.test(native)) {
            // vachana 510 "12 വർഷം" (twelve-year period) in mr/gu/bn/pa/ml
            drops.push({ ...base, native, reason: "ascii-digits" });
            continue;
        }
        const foreign = foreignChars(native, lang.base);
        if (foreign.length) {
            drops.push({ ...base, native, reason: "wrong-script", detail: [...new Set(foreign)].join("") });
            continue;
        }
        if (/[^\x20-\x7e]/.test(english)) {
            drops.push({ ...base, native, reason: "non-ascii-english" });
            continue;
        }
        const level = (lang.code === "te" ? teluguPrimerLevel(e.id) : null) ?? lengthLevel(native);
        candidates.push({ vid: e.id, native, english, romanized: e.romanized, level });
    }

    // 1. one entry per native word
    const byNative = new Map<string, Candidate[]>();
    for (const c of candidates) byNative.set(c.native, [...(byNative.get(c.native) ?? []), c]);
    let kept: Candidate[] = [];
    for (const group of byNative.values()) {
        const sorted = [...group].sort((a, b) => cmpRank(rank(lang.code, a, group), rank(lang.code, b, group)));
        const winner = { ...sorted[0], level: Math.min(...group.map((g) => g.level)) };
        kept.push(winner);
        for (const loser of sorted.slice(1)) {
            drops.push({ vid: loser.vid, native: loser.native, english: loser.english, reason: "duplicate-native", detail: `kept ${winner.vid} (${winner.english})` });
        }
    }

    // 2. same English + spelling-variant native word
    const byEnglish = new Map<string, Candidate[]>();
    for (const c of kept) byEnglish.set(c.english.toLowerCase(), [...(byEnglish.get(c.english.toLowerCase()) ?? []), c]);
    const variantLosers = new Set<number>();
    for (const group of byEnglish.values()) {
        if (group.length < 2) continue;
        const sorted = [...group].sort((a, b) => cmpRank(rank(lang.code, a, group), rank(lang.code, b, group)));
        const winners: Candidate[] = [];
        for (const c of sorted) {
            const w = winners.find((x) => spellingVariant(x.native, c.native, lang.code));
            if (w) {
                variantLosers.add(c.vid);
                drops.push({ vid: c.vid, native: c.native, english: c.english, reason: "spelling-variant", detail: `kept ${w.vid} ${w.native}` });
            } else winners.push(c);
        }
    }
    kept = kept.filter((c) => !variantLosers.has(c.vid));

    // 3. Telugu: skip what leepi already has (leepi's meaning wins)
    if (lang.code === "te") {
        const leepi = loadLeepiTelugu();
        const maxId = Math.max(...leepi.map((l) => l.maxId));
        if (maxId >= TELUGU_ID_OFFSET) throw new Error(`leepi Telugu ids reach w-${maxId}; raise TELUGU_ID_OFFSET`);
        const leepiNative = new Set(leepi.flatMap((l) => [l.native, teSpoken(l.native)]));
        kept = kept.filter((c) => {
            const hit = leepiNative.has(c.native) || leepiNative.has(teSpoken(c.native));
            const variant = !hit && leepi.find((l) => l.english === c.english.toLowerCase() && spellingVariant(l.native, c.native, "te"));
            if (hit || variant) {
                drops.push({ vid: c.vid, native: c.native, english: c.english, reason: "already-in-leepi", detail: variant ? `variant of ${variant.native}` : undefined });
                return false;
            }
            return true;
        });
    }

    // 4. romanize
    kept.sort((a, b) => a.vid - b.vid);
    return kept.map((c) => {
        const roman = romanizeWord(c.native, lang);
        const iso = roman.iso;
        let phonetic = roman.phonetic;
        if (lang.code === "ta") {
            const v = foldVachanaTamil(c.romanized);
            if (v && levenshtein(tamilSkeleton(v), tamilSkeleton(phonetic)) <= 1) phonetic = v;
        }
        return {
            id: `w-${lang.code === "te" ? TELUGU_ID_OFFSET + c.vid : c.vid}`,
            native: c.native,
            iso,
            phonetic: phonetic.replace(/\s+/g, " ").trim(),
            english: c.english,
            category: categoryFor(c.vid),
            level: c.level,
        };
    });
}

/** Telugu translations, used to warn if another language's id N is a different concept. */
const REFERENCE_EN = new Map<number, string>();

function outPath(code: Code): string {
    return join(LANGS_DIR, code, code === "te" ? "words-vachana.json" : "words.json");
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

function validate(): boolean {
    let ok = true;
    const fail = (msg: string) => {
        ok = false;
        console.error(`  FAIL ${msg}`);
    };
    for (const lang of LANGS) {
        const rows: WordRow[] = JSON.parse(readFileSync(outPath(lang.code), "utf8"));
        const all = lang.code === "te" ? [...JSON.parse(readFileSync(join(LANGS_DIR, "te", "words.json"), "utf8")), ...rows] : rows;
        const ids = new Set<string>();
        const natives = new Set<string>();
        for (const r of all as WordRow[]) {
            const nat = (r.native ?? (r as unknown as { telugu?: string }).telugu ?? "") as string;
            if (ids.has(r.id)) fail(`${lang.code} duplicate id ${r.id}`);
            ids.add(r.id);
            if (natives.has(nat)) fail(`${lang.code} duplicate native ${nat} (${r.id})`);
            natives.add(nat);
        }
        for (const r of rows) {
            for (const k of ["id", "native", "iso", "phonetic", "english", "category"] as const) {
                if (typeof r[k] !== "string" || !r[k].trim()) fail(`${lang.code} ${r.id} empty ${k}`);
            }
            if (![1, 2, 3].includes(r.level)) fail(`${lang.code} ${r.id} bad level ${r.level}`);
            if (!/^w-\d+$/.test(r.id)) fail(`${lang.code} bad id ${r.id}`);
            if (foreignChars(r.native, lang.base).length) fail(`${lang.code} ${r.id} native outside block: ${r.native}`);
            if (r.native !== r.native.normalize("NFC") || r.native !== r.native.trim() || HAS_ZERO_WIDTH.test(r.native)) fail(`${lang.code} ${r.id} unclean native`);
            if (/[ऀ-ൿ]/.test(r.iso)) fail(`${lang.code} ${r.id} iso has Indic chars: ${r.iso}`);
            if (!/^[a-z0-9 -]+$/.test(r.phonetic)) fail(`${lang.code} ${r.id} phonetic not plain ASCII: ${r.phonetic}`);
            if (!/^[\x20-\x7e]+$/.test(r.english)) fail(`${lang.code} ${r.id} english not ASCII: ${r.english}`);
            if (!/^[a-z]+$/.test(r.category)) fail(`${lang.code} ${r.id} bad category ${r.category}`);
        }
        console.log(`  ${lang.code}: ${rows.length} rows${lang.code === "te" ? ` (+${all.length - rows.length} existing)` : ""} ok so far: ${ok}`);
    }
    return ok;
}

// ---------------------------------------------------------------------------

function main() {
    const args = process.argv.slice(2);
    if (!args.includes("--check")) {
        for (const e of parseVachana("telugu")) REFERENCE_EN.set(e.id, e.translation.trim().toLowerCase());
        const report: Record<string, { kept: number; dropped: Record<string, number>; drops: Drop[] }> = {};
        for (const lang of LANGS) {
            const drops: Drop[] = [];
            const rows = importLanguage(lang, drops);
            writeFileSync(outPath(lang.code), JSON.stringify(rows, null, 2) + "\n");
            const dropped: Record<string, number> = {};
            for (const d of drops) dropped[d.reason] = (dropped[d.reason] ?? 0) + 1;
            report[lang.code] = { kept: rows.length, dropped, drops };
            console.log(`${lang.code}: kept ${rows.length}; dropped ${JSON.stringify(dropped)}`);
            for (const d of drops.filter((x) => x.reason === "wrong-script")) {
                console.log(`    wrong-script ${d.vid} ${d.native} (${d.english}) foreign: ${d.detail}`);
            }
        }
        const ri = args.indexOf("--report");
        if (ri >= 0 && args[ri + 1]) writeFileSync(args[ri + 1], JSON.stringify(report, null, 2));
    }
    console.log("Validating...");
    if (!validate()) {
        console.error("Validation failed.");
        process.exit(1);
    }
    console.log("Validation passed.");
}

main();
