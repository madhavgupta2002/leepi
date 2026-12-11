"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { buildLexicon, stripTamil, type Lexicon } from "@/lib/lesson-text";

// "Show Tamil script" preference for the lesson pages (default: off).
// Spoken Tamil is learned from romanization first; script is opt-in.

export const SCRIPT_KEY = "leepi-lessons-script-v1";
const EVENT = "leepi-lessons-script-change";

function subscribe(cb: () => void) {
    const onStorage = (e: StorageEvent) => {
        if (e.key === SCRIPT_KEY) cb();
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
        return window.localStorage.getItem(SCRIPT_KEY) === "1";
    } catch {
        return false;
    }
};
// The server (and the hydration pass) always render the default (off); the
// saved value is applied right after mount.
const getServerSnapshot = () => false;

export function useShowScript() {
    const show = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const setShow = useCallback((value: boolean) => {
        try {
            window.localStorage.setItem(SCRIPT_KEY, value ? "1" : "0");
        } catch {
            /* storage unavailable: ignore */
        }
        window.dispatchEvent(new Event(EVENT));
    }, []);
    return [show, setShow] as const;
}

interface LexiconSource {
    sections: { vocab: { native: string; roman: string }[] }[];
    questions: { promptNative?: string | null; promptRoman?: string | null; options: { text: string; roman?: string }[] }[];
}

/** `showScript` plus `t(text)`: free text with Tamil script removed unless script is shown. */
export function useLessonText(lesson: LexiconSource) {
    const [showScript] = useShowScript();
    const lex: Lexicon = useMemo(() => buildLexicon(lesson), [lesson]);
    const t = useCallback((text: string) => (showScript ? text : stripTamil(text, lex)), [showScript, lex]);
    return { showScript, t };
}
