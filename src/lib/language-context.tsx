"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import type { AlphabetData } from "@/lib/alphabet-types";
import { getLanguage, type LangCode, type LanguageConfig } from "@/lib/languages";

/** localStorage key remembering the last language the learner studied. */
export const LAST_LANG_KEY = "leepi-last-lang";

interface LanguageContextValue {
    language: LanguageConfig;
    alphabet: AlphabetData;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Provides the current language's config and alphabet to client components.
 * The alphabet is passed in from the server layout, so each language route only
 * ships its own alphabet data.
 */
export function LanguageProvider({ code, alphabet, children }: { code: LangCode; alphabet: AlphabetData; children: ReactNode }) {
    const language = getLanguage(code)!;

    useEffect(() => {
        try {
            window.localStorage.setItem(LAST_LANG_KEY, code);
        } catch {
            /* storage unavailable — ignore */
        }
    }, [code]);

    return <LanguageContext.Provider value={{ language, alphabet }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
    return ctx;
}
