"use client";

// Client-side loader for the static corpus assets (public/data/<lang>/*.json).
// Each URL is content-hashed and cached immutably, so it is fetched at most once
// per browser (and shared between e.g. the words page and the words quiz).
import { useCallback, useEffect, useState } from "react";
import type { Card } from "@/lib/types";
import { decodePayload, type CorpusKind } from "@/lib/corpus-data";

const pending = new Map<string, Promise<Card[]>>();
const loaded = new Map<string, Card[]>();

function loadCorpus(kind: CorpusKind, url: string): Promise<Card[]> {
    let p = pending.get(url);
    if (!p) {
        p = fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json() as Promise<unknown>;
            })
            .then((data) => {
                const cards = decodePayload(kind, data);
                if (!cards) throw new Error("Malformed corpus data");
                loaded.set(url, cards);
                return cards;
            })
            .catch((err: unknown) => {
                pending.delete(url); // allow a retry
                throw err;
            });
        pending.set(url, p);
    }
    return p;
}

export type CorpusStatus = "loading" | "ready" | "error";

/**
 * Returns the full corpus at `url` once fetched, and `fallback` (the server-rendered
 * first batch) until then. With no `url`, `fallback` is the whole list.
 */
export function useCorpus(
    kind: CorpusKind,
    url: string | undefined,
    fallback: Card[],
): { cards: Card[]; status: CorpusStatus; retry: () => void } {
    const [result, setResult] = useState<{ url: string; cards: Card[] } | null>(() => {
        const cards = url ? loaded.get(url) : undefined;
        return url && cards ? { url, cards } : null;
    });
    const [failed, setFailed] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    const ready = !url || result?.url === url;

    useEffect(() => {
        if (!url || ready) return;
        let live = true;
        loadCorpus(kind, url).then(
            (cards) => {
                if (live) setResult({ url, cards });
            },
            () => {
                if (live) setFailed(url);
            },
        );
        return () => {
            live = false;
        };
    }, [kind, url, ready, attempt]);

    const retry = useCallback(() => {
        setFailed(null);
        setAttempt((n) => n + 1);
    }, []);

    if (!url) return { cards: fallback, status: "ready", retry };
    if (result?.url === url) return { cards: result.cards, status: "ready", retry };
    return { cards: fallback, status: failed === url ? "error" : "loading", retry };
}
