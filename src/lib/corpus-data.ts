// Wire format of the static per-language corpus assets in public/data/<lang>/.
// Isomorphic (no React, no Node APIs): the server encodes with it (lib/corpus.ts,
// scripts/build-public-data.ts) and the browser decodes with it (lib/use-corpus.ts).
import type { Card } from "@/lib/types";

export type CorpusKind = "words" | "sentences";

/**
 * One card as a compact tuple: [id, native, iso, phonetic, english, category].
 * `phonetic` is "" when it equals `iso`; `english` is "" when missing.
 */
export type CorpusRow = [string, string, string, string, string, string];

export interface CorpusPayload {
    kind: CorpusKind;
    rows: CorpusRow[];
}

/** Where a client component can fetch the full corpus, plus its size for UI shown before it loads. */
export interface CorpusSource {
    url: string;
    total: number;
}

/** Cards rendered on the server (and shipped as props) before the full corpus is fetched. */
export const INITIAL_WORDS = 36;
export const INITIAL_SENTENCES = 20;

export function encodeCard(c: Card): CorpusRow {
    const { iso, phonetic } = c.roman;
    return [c.id, c.native, iso, phonetic === iso ? "" : phonetic, c.english ?? "", c.category ?? ""];
}

export function decodeRow(kind: CorpusKind, r: CorpusRow): Card {
    const [id, native, iso, phonetic, english, category] = r;
    return {
        id,
        section: kind,
        native,
        roman: { iso, phonetic: phonetic || iso },
        english: english || undefined,
        category: category || undefined,
    };
}

/** Parse a fetched payload defensively; returns null if the shape is wrong. */
export function decodePayload(kind: CorpusKind, data: unknown): Card[] | null {
    if (!data || typeof data !== "object") return null;
    const { kind: k, rows } = data as Partial<CorpusPayload>;
    if (k !== kind || !Array.isArray(rows)) return null;
    const cards: Card[] = [];
    for (const r of rows) {
        if (!Array.isArray(r) || r.length !== 6 || !r.every((v) => typeof v === "string") || !r[0] || !r[1]) continue;
        cards.push(decodeRow(kind, r as CorpusRow));
    }
    return cards;
}
