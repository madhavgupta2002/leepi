"use client";

import { useMemo, useState } from "react";
import type { Card } from "@/lib/types";
import type { CorpusSource } from "@/lib/corpus-data";
import { Romanized } from "@/lib/romanization";
import { SpeakButton } from "@/components/SpeakButton";
import { FlashcardStudy } from "@/components/FlashcardStudy";
import { useProgress } from "@/lib/progress";
import { NativeText } from "@/components/NativeText";
import { CorpusStatusNote, ShowMore } from "@/components/CardBrowser";
import { useCorpus } from "@/lib/use-corpus";

/** Sentences added to the list per "show more" step when browsing a large corpus. */
const PAGE_SIZE = 20;

export function SentenceList({
    cards: initialCards,
    levels: levelList,
    source,
}: {
    /** All sentences, or (with `source`) the first batch rendered before the full list loads. */
    cards: Card[];
    /** Level filter chips; derived from `cards` when omitted. */
    levels?: string[];
    /** Static asset with the full sentence list; enables lazy loading and paging. */
    source?: CorpusSource;
}) {
    const { state, hydrated } = useProgress();
    const { cards, status, retry } = useCorpus("sentences", source?.url, initialCards);
    const [level, setLevel] = useState<string>("all");
    const [query, setQuery] = useState("");
    const [studyIndex, setStudyIndex] = useState<number | null>(null);
    const step = source ? PAGE_SIZE : Infinity;
    const [limit, setLimit] = useState(step);

    const levels = useMemo(
        () => levelList ?? Array.from(new Set(cards.map((c) => c.category).filter(Boolean) as string[])).sort(),
        [cards, levelList],
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return cards.filter((c) => {
            if (level !== "all" && c.category !== level) return false;
            if (!q) return true;
            return (
                c.native.includes(query.trim()) ||
                c.roman.phonetic.toLowerCase().includes(q) ||
                (c.english?.toLowerCase().includes(q) ?? false)
            );
        });
    }, [cards, level, query]);

    const visible = filtered.slice(0, limit);
    // Until the full list arrives, an unfiltered count is the corpus size.
    const count = status !== "ready" && level === "all" && !query.trim() && source ? source.total : filtered.length;

    function pickLevel(l: string) {
        setLevel(l);
        setLimit(step);
    }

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
                <div className="flex flex-wrap gap-1.5">
                    <Chip active={level === "all"} onClick={() => pickLevel("all")}>
                        All
                    </Chip>
                    {levels.map((l) => (
                        <Chip key={l} active={level === l} onClick={() => pickLevel(l)}>
                            {l}
                        </Chip>
                    ))}
                </div>
            </div>

            <div className="mb-3 flex items-center justify-between">
                <p className="text-xs text-muted">
                    {count} sentences
                    <CorpusStatusNote status={status} onRetry={retry} noun="sentences" />
                </p>
                <button
                    onClick={() => setStudyIndex(0)}
                    disabled={filtered.length === 0}
                    className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40"
                >
                    ⛶ Study fullscreen
                </button>
            </div>

            <ul className="space-y-3">
                {visible.map((c) => {
                    const m = hydrated ? state.mastery[c.id]?.level ?? 0 : 0;
                    return (
                        <li key={c.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-start justify-between gap-3">
                                <NativeText as="p" className="text-2xl leading-relaxed">{c.native}</NativeText>
                                <SpeakButton text={c.native} size="sm" />
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-3">
                                <span className="text-sm text-muted">{c.english}</span>
                                <Romanized roman={c.roman} />
                                {m > 0 && (
                                    <span className="ml-auto text-xs text-accent" title={`Mastery ${m}/5`}>
                                        {"★".repeat(Math.min(5, Math.round(m)))}
                                    </span>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
            <ShowMore remaining={filtered.length - visible.length} onMore={() => setLimit((n) => n + step)} />
        </div>
    );
}

function Chip({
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
