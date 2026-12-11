"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Card } from "@/lib/types";
import type { CorpusSource } from "@/lib/corpus-data";
import { Flashcard } from "@/components/Flashcard";
import { FlashcardStudy } from "@/components/FlashcardStudy";
import { useProgress } from "@/lib/progress";
import { useCorpus, type CorpusStatus } from "@/lib/use-corpus";

/** Cards added to the grid per "show more" step when browsing a large corpus. */
const PAGE_SIZE = 36;

export function CardBrowser({
    cards: initialCards,
    categories,
    source,
}: {
    /** All cards, or (with `source`) the first batch rendered before the full list loads. */
    cards: Card[];
    categories?: string[];
    /** Static asset with the full word list; enables lazy loading and paging of the grid. */
    source?: CorpusSource;
}) {
    const { state, hydrated } = useProgress();
    const { cards, status, retry } = useCorpus("words", source?.url, initialCards);
    const [filter, setFilter] = useState<string>("all");
    const [query, setQuery] = useState("");
    const [studyIndex, setStudyIndex] = useState<number | null>(null);
    const step = source ? PAGE_SIZE : Infinity;
    const [limit, setLimit] = useState(step);

    const cats = useMemo(
        () => categories ?? Array.from(new Set(cards.map((c) => c.category).filter(Boolean) as string[])),
        [cards, categories],
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return cards.filter((c) => {
            if (filter !== "all" && c.category !== filter) return false;
            if (!q) return true;
            return (
                c.native.includes(query.trim()) ||
                c.roman.iso.toLowerCase().includes(q) ||
                c.roman.phonetic.toLowerCase().includes(q) ||
                (c.english?.toLowerCase().includes(q) ?? false)
            );
        });
    }, [cards, filter, query]);

    const visible = filtered.slice(0, limit);
    // Until the full list arrives, an unfiltered count is the corpus size.
    const count = status !== "ready" && filter === "all" && !query.trim() && source ? source.total : filtered.length;

    return (
        <div>
            {studyIndex !== null && (
                <FlashcardStudy cards={filtered} startIndex={studyIndex} onClose={() => setStudyIndex(null)} />
            )}
            <div className="mb-4 flex flex-wrap items-center gap-2">
                <input
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setLimit(step);
                    }}
                    placeholder="Search…"
                    className="min-w-35 flex-1 rounded-lg border border-border bg-card px-3 py-1.5 text-sm outline-none focus:border-accent"
                />
                {cats.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                        <FilterChip active={filter === "all"} onClick={() => {
                            setFilter("all");
                            setLimit(step);
                        }}>
                            All
                        </FilterChip>
                        {cats.map((c) => (
                            <FilterChip
                                key={c}
                                active={filter === c}
                                onClick={() => {
                                    setFilter(c);
                                    setLimit(step);
                                }}
                            >
                                {c}
                            </FilterChip>
                        ))}
                    </div>
                )}
            </div>

            <div className="mb-3 flex items-center justify-between">
                <p className="text-xs text-muted">
                    {count} cards
                    <CorpusStatusNote status={status} onRetry={retry} noun="cards" />
                </p>
                <button
                    onClick={() => setStudyIndex(0)}
                    disabled={filtered.length === 0}
                    className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40"
                >
                    ⛶ Study fullscreen
                </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {visible.map((card, i) => (
                    <div key={card.id} className="relative">
                        <Flashcard
                            card={card}
                            masteryLevel={hydrated ? state.mastery[card.id]?.level ?? 0 : undefined}
                        />
                        <button
                            type="button"
                            onClick={() => setStudyIndex(i)}
                            title="Open fullscreen with character breakdown"
                            aria-label="Open fullscreen study"
                            className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card/90 text-sm transition hover:bg-accent/15 hover:text-accent"
                        >
                            ⛶
                        </button>
                    </div>
                ))}
            </div>
            <ShowMore
                remaining={filtered.length - visible.length}
                onMore={() => setLimit((n) => n + step)}
            />
        </div>
    );
}

/** Small inline note next to a count while the full corpus is loading (or failed to). */
export function CorpusStatusNote({ status, onRetry, noun }: { status: CorpusStatus; onRetry: () => void; noun: string }) {
    if (status === "loading") return <span className="ml-1">· loading all {noun}…</span>;
    if (status === "error")
        return (
            <span className="ml-1">
                · couldn&apos;t load all {noun}.{" "}
                <button type="button" onClick={onRetry} className="text-accent underline">
                    Retry
                </button>
            </span>
        );
    return null;
}

/** "Show more" button that also triggers itself when scrolled into view. */
export function ShowMore({ remaining, onMore }: { remaining: number; onMore: () => void }) {
    const ref = useRef<HTMLButtonElement>(null);
    const onMoreRef = useRef(onMore);
    useEffect(() => {
        onMoreRef.current = onMore;
    });

    useEffect(() => {
        const el = ref.current;
        if (!el || remaining <= 0 || typeof IntersectionObserver === "undefined") return;
        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) onMoreRef.current();
            },
            { rootMargin: "600px 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [remaining]);

    if (remaining <= 0) return null;
    return (
        <div className="mt-4 flex justify-center">
            <button
                ref={ref}
                type="button"
                onClick={onMore}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-accent/10"
            >
                Show more ({remaining} left)
            </button>
        </div>
    );
}

function FilterChip({
    active,
    onClick,
    children,
}: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            onClick={onClick}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${active ? "bg-accent text-white" : "border border-border hover:bg-accent/10"
                }`}
        >
            {children}
        </button>
    );
}
