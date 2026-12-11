"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// Lesson quiz progress, kept separate from the words/alphabet progress store:
// localStorage `leepi-lessons-v1:ta`.

export const LESSONS_KEY = "leepi-lessons-v1:ta";
const EVENT = "leepi-lessons-change";

export interface LessonBest {
    correct: number;
    total: number;
    at: number;
}

export interface LessonsState {
    /** Last result per question id: 1 = correct, 0 = wrong. */
    q: Record<string, 0 | 1>;
    /** Best finished run per lesson number. */
    best: Record<string, LessonBest>;
}

const EMPTY: LessonsState = { q: {}, best: {} };

function parse(raw: string | null): LessonsState {
    if (!raw) return EMPTY;
    try {
        const p = JSON.parse(raw) as Partial<LessonsState>;
        return { q: p.q ?? {}, best: p.best ?? {} };
    } catch {
        return EMPTY;
    }
}

function subscribe(cb: () => void) {
    const onStorage = (e: StorageEvent) => {
        if (e.key === LESSONS_KEY) cb();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(EVENT, cb);
    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(EVENT, cb);
    };
}

const getSnapshot = () => {
    try {
        return window.localStorage.getItem(LESSONS_KEY);
    } catch {
        return null;
    }
};
const getServerSnapshot = () => null;

function write(fn: (s: LessonsState) => LessonsState) {
    try {
        const next = fn(parse(window.localStorage.getItem(LESSONS_KEY)));
        window.localStorage.setItem(LESSONS_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(EVENT));
    } catch {
        /* storage unavailable — ignore */
    }
}

export function useLessonProgress() {
    const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const state = useMemo(() => parse(raw), [raw]);

    const recordAnswer = useCallback((questionId: string, correct: boolean) => {
        write((s) => ({ ...s, q: { ...s.q, [questionId]: correct ? 1 : 0 } }));
    }, []);

    const recordRun = useCallback((lessonNumber: number, correct: number, total: number) => {
        if (total === 0) return;
        write((s) => {
            const prev = s.best[String(lessonNumber)];
            const better = !prev || correct / total > prev.correct / prev.total || (correct / total === prev.correct / prev.total && total > prev.total);
            if (!better) return s;
            return { ...s, best: { ...s.best, [String(lessonNumber)]: { correct, total, at: Date.now() } } };
        });
    }, []);

    return { state, recordAnswer, recordRun };
}
