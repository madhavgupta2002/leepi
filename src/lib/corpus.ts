// Server-side word / sentence loader. Imports every language's corpus
// statically (a static map keeps the build fully static); only import this from
// server components. Pages ship only a small first batch as props; the full
// list is emitted as a static, content-hashed JSON asset (see corpusAsset and
// scripts/build-public-data.ts) that the client fetches once and caches.
import { createHash } from "node:crypto";
import type { Card } from "@/lib/types";
import type { LangCode } from "@/lib/languages";
import { encodeCard, type CorpusKind, type CorpusPayload, type CorpusSource } from "@/lib/corpus-data";
import teWords from "@/data/langs/te/words.json";
import teWordsVachana from "@/data/langs/te/words-vachana.json";
import teSentences from "@/data/langs/te/sentences.json";
import hiWords from "@/data/langs/hi/words.json";
import mrWords from "@/data/langs/mr/words.json";
import guWords from "@/data/langs/gu/words.json";
import bnWords from "@/data/langs/bn/words.json";
import paWords from "@/data/langs/pa/words.json";
import taWords from "@/data/langs/ta/words.json";
import knWords from "@/data/langs/kn/words.json";
import mlWords from "@/data/langs/ml/words.json";

export interface WordRow {
    id: string;
    native: string;
    iso: string;
    phonetic: string;
    english: string;
    category: string;
    level: number;
}

export interface SentenceRow {
    id: string;
    native: string;
    iso: string;
    phonetic: string;
    english: string;
    level: number;
}

// JSON imports are typed loosely on purpose: other agents (re)generate these
// files, and a placeholder `[]` would otherwise infer `never[]`.
const WORD_ROWS: Record<LangCode, unknown[]> = {
    te: [...(teWords as unknown[]), ...(teWordsVachana as unknown[])],
    hi: hiWords as unknown[],
    mr: mrWords as unknown[],
    gu: guWords as unknown[],
    bn: bnWords as unknown[],
    pa: paWords as unknown[],
    ta: taWords as unknown[],
    kn: knWords as unknown[],
    ml: mlWords as unknown[],
};

const SENTENCE_ROWS: Partial<Record<LangCode, unknown[]>> = {
    te: teSentences as unknown[],
};

function isRow(r: unknown): r is { id: string; native: string } {
    if (!r || typeof r !== "object") return false;
    const o = r as Record<string, unknown>;
    return typeof o.id === "string" && typeof o.native === "string" && o.native.length > 0;
}

function str(v: unknown): string {
    return typeof v === "string" ? v : "";
}

/** Drop malformed rows and duplicate ids (first one wins) so progress keys stay unique. */
function validRows(rows: unknown[]): Record<string, unknown>[] {
    const seen = new Set<string>();
    const out: Record<string, unknown>[] = [];
    for (const r of rows) {
        if (!isRow(r) || seen.has(r.id)) continue;
        seen.add(r.id);
        out.push(r as unknown as Record<string, unknown>);
    }
    return out;
}

const wordCache = new Map<LangCode, Card[]>();

export function getWordCards(lang: LangCode): Card[] {
    let cards = wordCache.get(lang);
    if (!cards) {
        cards = validRows(WORD_ROWS[lang]).map((w) => ({
            id: str(w.id),
            section: "words" as const,
            native: str(w.native),
            roman: { iso: str(w.iso), phonetic: str(w.phonetic) || str(w.iso) },
            english: str(w.english) || undefined,
            category: str(w.category) || "general",
        }));
        wordCache.set(lang, cards);
    }
    return cards;
}

export function getWordCategories(lang: LangCode): string[] {
    return Array.from(new Set(getWordCards(lang).map((c) => c.category ?? "general")));
}

const sentenceCache = new Map<LangCode, Card[]>();

export function getSentenceCards(lang: LangCode): Card[] {
    let cards = sentenceCache.get(lang);
    if (!cards) {
        cards = sentenceCards(lang);
        sentenceCache.set(lang, cards);
    }
    return cards;
}

function sentenceCards(lang: LangCode): Card[] {
    return validRows(SENTENCE_ROWS[lang] ?? []).map((s) => ({
        id: str(s.id),
        section: "sentences" as const,
        native: str(s.native),
        roman: { iso: str(s.iso), phonetic: str(s.phonetic) || str(s.iso) },
        english: str(s.english) || undefined,
        category: `level ${typeof s.level === "number" ? s.level : 1}`,
    }));
}

export interface CorpusAsset {
    /** Public URL path, e.g. "/data/te/words.3f9a1c2b7d.json" (also the path under public/). */
    url: string;
    /** File contents. */
    json: string;
    total: number;
}

const assetCache = new Map<string, CorpusAsset>();

/** The static JSON asset holding a language's full word / sentence list; its name carries a content hash. */
export function corpusAsset(lang: LangCode, kind: CorpusKind): CorpusAsset {
    const key = `${lang}/${kind}`;
    let asset = assetCache.get(key);
    if (!asset) {
        const cards = kind === "words" ? getWordCards(lang) : getSentenceCards(lang);
        const payload: CorpusPayload = { kind, rows: cards.map(encodeCard) };
        const json = JSON.stringify(payload);
        const hash = createHash("sha256").update(json).digest("hex").slice(0, 10);
        asset = { url: `/data/${lang}/${kind}.${hash}.json`, json, total: cards.length };
        assetCache.set(key, asset);
    }
    return asset;
}

/** What a client component needs to fetch the full list (undefined when the list is empty, as no asset is written). */
export function corpusSource(lang: LangCode, kind: CorpusKind): CorpusSource | undefined {
    const { url, total } = corpusAsset(lang, kind);
    return total > 0 ? { url, total } : undefined;
}
