"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ProgressState, QuizResult, Section } from "@/lib/types";
import type { LangCode } from "@/lib/languages";

// Per-language progress, stored in localStorage under `leepi-progress-v2:<code>`.
// One ProgressProvider per language route (mounted in app/[lang]/layout.tsx)
// holds the single shared copy, so every component sees the same state.

const KEY_PREFIX = "leepi-progress-v2:";
/** Key used by the original Telugu-only app; ids match, so it migrates as-is. */
const LEGACY_TELUGU_KEY = "telugu-reading-progress-v1";

export function progressKey(lang: LangCode): string {
    return `${KEY_PREFIX}${lang}`;
}

function emptyState(): ProgressState {
    return {
        mastery: {},
        results: [],
        streak: { current: 0, longest: 0, lastStudyDay: "" },
    };
}

/** YYYY-MM-DD in the learner's local time zone (not UTC). */
function localDayKey(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

function todayKey(): string {
    return localDayKey(new Date());
}

function yesterdayKey(): string {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return localDayKey(d);
}

function parse(raw: string | null): ProgressState | null {
    if (!raw) return null;
    try {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        return {
            mastery: parsed.mastery ?? {},
            results: Array.isArray(parsed.results) ? parsed.results : [],
            streak: parsed.streak ?? { current: 0, longest: 0, lastStudyDay: "" },
        };
    } catch {
        return null;
    }
}

/** Copy the Telugu-only app's progress into the per-language key once. */
function migrateLegacy(lang: LangCode) {
    if (lang !== "te") return;
    try {
        const key = progressKey("te");
        if (window.localStorage.getItem(key) !== null) return;
        const legacy = window.localStorage.getItem(LEGACY_TELUGU_KEY);
        if (legacy !== null && parse(legacy)) window.localStorage.setItem(key, legacy);
    } catch {
        /* storage unavailable — ignore */
    }
}

export function loadProgress(lang: LangCode): ProgressState {
    if (typeof window === "undefined") return emptyState();
    migrateLegacy(lang);
    try {
        return parse(window.localStorage.getItem(progressKey(lang))) ?? emptyState();
    } catch {
        return emptyState();
    }
}

function save(lang: LangCode, state: ProgressState) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(progressKey(lang), JSON.stringify(state));
    } catch {
        /* storage unavailable — ignore */
    }
}

function bumpStreak(streak: ProgressState["streak"]): ProgressState["streak"] {
    const today = todayKey();
    if (streak.lastStudyDay === today) return streak;
    const current = streak.lastStudyDay === yesterdayKey() ? streak.current + 1 : 1;
    return {
        current,
        longest: Math.max(streak.longest, current),
        lastStudyDay: today,
    };
}

interface ProgressContextValue {
    lang: LangCode;
    state: ProgressState;
    hydrated: boolean;
    /** Record one answer for an item; adjusts mastery level (0..5). */
    recordAnswer: (itemId: string, correct: boolean) => void;
    /** Record a completed quiz result (tagged with the language) and update the daily streak. */
    recordQuiz: (result: Omit<QuizResult, "lang">) => void;
    reset: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

/**
 * Holds one language's progress. Mount with `key={lang}` so switching language
 * starts from that language's saved state. SSR-safe: renders empty state until
 * hydrated from localStorage after mount.
 */
export function ProgressProvider({ lang, children }: { lang: LangCode; children: ReactNode }) {
    const [state, setState] = useState<ProgressState>(emptyState);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        // Hydrate from localStorage after mount (intentional read of external state).
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState(loadProgress(lang));
        setHydrated(true);
    }, [lang]);

    // Sync across tabs.
    useEffect(() => {
        const key = progressKey(lang);
        const onStorage = (e: StorageEvent) => {
            if (e.key === key) setState(loadProgress(lang));
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, [lang]);

    const update = useCallback(
        (fn: (prev: ProgressState) => ProgressState) => {
            setState((prev) => {
                const next = fn(prev);
                save(lang, next);
                return next;
            });
        },
        [lang],
    );

    const recordAnswer = useCallback(
        (itemId: string, correct: boolean) =>
            update((prev) => {
                const existing = prev.mastery[itemId] ?? { level: 0, seen: 0, correct: 0, lastSeen: 0 };
                const level = Math.max(0, Math.min(5, existing.level + (correct ? 1 : -1)));
                return {
                    ...prev,
                    mastery: {
                        ...prev.mastery,
                        [itemId]: {
                            level,
                            seen: existing.seen + 1,
                            correct: existing.correct + (correct ? 1 : 0),
                            lastSeen: Date.now(),
                        },
                    },
                };
            }),
        [update],
    );

    const recordQuiz = useCallback(
        (result: Omit<QuizResult, "lang">) =>
            update((prev) => ({
                ...prev,
                results: [{ ...result, lang }, ...prev.results].slice(0, 100),
                streak: bumpStreak(prev.streak),
            })),
        [update, lang],
    );

    const reset = useCallback(() => update(() => emptyState()), [update]);

    const value = useMemo<ProgressContextValue>(
        () => ({ lang, state, hydrated, recordAnswer, recordQuiz, reset }),
        [lang, state, hydrated, recordAnswer, recordQuiz, reset],
    );

    return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

/** Progress for the current language route. Must be used under ProgressProvider. */
export function useProgress(): ProgressContextValue {
    const ctx = useContext(ProgressContext);
    if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
    return ctx;
}

/** Aggregate mastery for a set of item ids: returns 0..1 average normalized. */
export function masteryFraction(state: ProgressState, ids: string[]): number {
    if (ids.length === 0) return 0;
    let sum = 0;
    for (const id of ids) sum += (state.mastery[id]?.level ?? 0) / 5;
    return sum / ids.length;
}

/** Count of items considered "mastered" (level >= 4) in a set. */
export function masteredCount(state: ProgressState, ids: string[]): number {
    return ids.filter((id) => (state.mastery[id]?.level ?? 0) >= 4).length;
}

export function resultsForSection(state: ProgressState, section: Section): QuizResult[] {
    return state.results.filter((r) => r.section === section);
}
