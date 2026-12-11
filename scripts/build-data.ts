/*
 * Build-time data generator for the Telugu corpus (src/data/langs/te/).
 *
 * - Words: from the curated seed (src/data/seed-words.ts).
 * - Sentences: the existing sentences.json, plus curated seeds, plus a
 *   best-effort fetch of Telugu→English pairs from the Tatoeba api_v0 search
 *   endpoint (CC BY 2.0 FR). If the network is unavailable the build still
 *   succeeds and keeps every sentence it already had.
 *
 * Ids are STABLE: saved progress is keyed by them. An item that already exists
 * (matched by its native text) keeps its id; new items get ids after the
 * highest id ever used in the language (including words-vachana.json, which the
 * vachana import owns). Nothing is renumbered by position.
 *
 * Romanizations (ISO 15919 + learner phonetic) are computed here so the runtime
 * bundle ships precomputed strings.
 *
 * Run with: npm run data:build [-- --offline] [-- --out <dir>]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { SEED_WORDS } from "../src/data/seed-words";
import { SEED_SENTENCES } from "../src/data/seed-sentences";
import { nativeToIso, isoToPhonetic } from "../src/lib/translit";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "..", "src", "data", "langs", "te");

const args = process.argv.slice(2);
const OFFLINE = args.includes("--offline");
const outIdx = args.indexOf("--out");
const OUT_DIR = outIdx >= 0 && args[outIdx + 1] ? args[outIdx + 1] : DATA_DIR;

const MAX_SENTENCES = 300;
const SENTENCE_FETCH_PAGES = 16; // ~10 per page from api_v0
const SENTENCE_FETCH_LIMIT = 100;
const TATOEBA_LANG = "tel"; // ISO 639-3

interface WordRecord {
    id: string;
    native: string;
    iso: string;
    phonetic: string;
    english: string;
    category: string;
    level: number;
}

interface SentenceRecord {
    id: string;
    native: string;
    iso: string;
    phonetic: string;
    english: string;
    level: number;
}

function readJson<T>(file: string): T[] {
    const path = join(DATA_DIR, file);
    if (!existsSync(path)) return [];
    try {
        const data = JSON.parse(readFileSync(path, "utf8")) as unknown;
        return Array.isArray(data) ? (data as T[]) : [];
    } catch (err) {
        throw new Error(`Could not parse ${path}: ${(err as Error).message}`);
    }
}

function idNumber(id: string, prefix: string): number {
    const m = new RegExp(`^${prefix}-(\\d+)$`).exec(id);
    return m ? Number(m[1]) : 0;
}

/** Hands out stable ids: reuse by native text, otherwise continue after the max. */
function idAllocator(prefix: string, existing: { id: string; native: string }[], reservedIds: string[] = []) {
    const byNative = new Map<string, string>();
    let max = Math.max(0, ...reservedIds.map((id) => idNumber(id, prefix)));
    for (const r of existing) {
        if (!byNative.has(r.native)) byNative.set(r.native, r.id);
        max = Math.max(max, idNumber(r.id, prefix));
    }
    const used = new Set<string>();
    return (native: string): string => {
        const known = byNative.get(native);
        if (known && !used.has(known)) {
            used.add(known);
            return known;
        }
        max += 1;
        const id = `${prefix}-${max}`;
        used.add(id);
        return id;
    };
}

/** iso: plain Sanscript output; phonetic: the shared learner rules (src/lib/romanize.ts), same as every other word list. */
function roman(native: string) {
    const iso = nativeToIso(native, "telugu");
    return { iso, phonetic: isoToPhonetic(iso, "te") };
}

function wordLevel(native: string): number {
    const n = [...native].length;
    if (n <= 3) return 1;
    if (n <= 6) return 2;
    return 3;
}

function sentenceLevel(native: string): number {
    const words = native.trim().split(/\s+/).length;
    if (words <= 3) return 1;
    if (words <= 6) return 2;
    return 3;
}

function buildWords(): WordRecord[] {
    const existing = readJson<WordRecord>("words.json");
    // words-vachana.json is owned by the vachana import; read it only so new
    // seed ids never collide with its ids.
    const vachana = readJson<WordRecord>("words-vachana.json");
    const vachanaNatives = new Set(vachana.map((w) => w.native));
    const nextId = idAllocator("w", existing, vachana.map((w) => w.id));

    const seen = new Set<string>();
    const out: WordRecord[] = [];
    for (const w of SEED_WORDS) {
        if (seen.has(w.native)) continue;
        seen.add(w.native);
        if (vachanaNatives.has(w.native) && !existing.some((e) => e.native === w.native)) {
            console.warn(`  Seed word ${w.native} already exists in words-vachana.json; skipping.`);
            continue;
        }
        const r = roman(w.native);
        out.push({
            id: nextId(w.native),
            native: w.native,
            iso: r.iso,
            phonetic: r.phonetic,
            english: w.english,
            category: w.category,
            level: wordLevel(w.native),
        });
    }
    const dropped = existing.filter((e) => !seen.has(e.native));
    if (dropped.length) {
        console.warn(`  ${dropped.length} word(s) no longer in the seed were dropped: ${dropped.map((d) => d.id).join(", ")}`);
    }
    return out;
}

interface TatoebaResult {
    text: string;
    lang: string;
    translations?: Array<Array<{ text: string; lang: string }>>;
}

async function fetchTatoebaSentences(): Promise<{ native: string; english: string }[]> {
    const out: { native: string; english: string }[] = [];
    for (let page = 1; page <= SENTENCE_FETCH_PAGES; page++) {
        const url = `https://tatoeba.org/en/api_v0/search?from=${TATOEBA_LANG}&to=eng&sort=words&limit=${SENTENCE_FETCH_LIMIT}&page=${page}`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000);
        try {
            const res = await fetch(url, {
                headers: { "User-Agent": "leepi-reading-app/1.0 (educational)" },
                signal: controller.signal,
            });
            if (!res.ok) {
                console.warn(`  Tatoeba page ${page} returned HTTP ${res.status}; stopping fetch.`);
                break;
            }
            const data = (await res.json()) as { results?: TatoebaResult[] };
            const results = data.results ?? [];
            if (results.length === 0) break;
            for (const r of results) {
                const native = r.text?.trim();
                const en = r.translations?.[0]?.[0]?.text?.trim();
                if (native && en) out.push({ native, english: en });
            }
            console.log(`  Fetched Tatoeba page ${page}: ${results.length} sentences.`);
        } catch (err) {
            console.warn(`  Tatoeba fetch failed on page ${page}: ${(err as Error).message}. Using data gathered so far.`);
            break;
        } finally {
            clearTimeout(timer);
        }
    }
    return out;
}

async function buildSentences(): Promise<SentenceRecord[]> {
    const existing = readJson<SentenceRecord>("sentences.json");
    const nextId = idAllocator("s", existing);
    const seen = new Set<string>();
    const merged: { native: string; english: string }[] = [];
    const add = (s: { native: string; english: string }) => {
        if (merged.length >= MAX_SENTENCES || seen.has(s.native)) return;
        seen.add(s.native);
        merged.push(s);
    };

    // Existing sentences first (keeps their ids and order), then curated seeds, then fetched.
    for (const s of existing) add({ native: s.native, english: s.english });
    for (const s of SEED_SENTENCES) add(s);

    if (OFFLINE) {
        console.log("Offline: skipping the Tatoeba fetch.");
    } else {
        console.log("Fetching sentences from Tatoeba (best-effort)...");
        for (const s of await fetchTatoebaSentences()) add(s);
    }

    return merged.map((s) => {
        const r = roman(s.native);
        return {
            id: nextId(s.native),
            native: s.native,
            iso: r.iso,
            phonetic: r.phonetic,
            english: s.english,
            level: sentenceLevel(s.native),
        };
    });
}

async function main() {
    mkdirSync(OUT_DIR, { recursive: true });

    const words = buildWords();
    writeFileSync(join(OUT_DIR, "words.json"), JSON.stringify(words, null, 2) + "\n", "utf8");
    console.log(`Wrote ${words.length} words to ${join(OUT_DIR, "words.json")}`);

    const sentences = await buildSentences();
    writeFileSync(join(OUT_DIR, "sentences.json"), JSON.stringify(sentences, null, 2) + "\n", "utf8");
    console.log(`Wrote ${sentences.length} sentences to ${join(OUT_DIR, "sentences.json")}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
