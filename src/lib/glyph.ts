import type { LanguageConfig } from "@/lib/languages";

// Estimates how wide a native-script string renders, so flashcards can scale
// the glyph size down for long words. Counting code points over-counts scripts
// with stacked marks (Devanagari, Telugu) and under-counts wide scripts with
// many spacing signs (Tamil, Malayalam), so marks are weighted and each script
// gets a width factor.

const NONSPACING = new RegExp("\\p{Mn}", "u");
const SPACING_MARK = new RegExp("\\p{Mc}", "u");

/** Relative average glyph width compared with Devanagari / Telugu. */
const SCRIPT_WIDTH: Record<LanguageConfig["script"], number> = {
    devanagari: 1,
    bengali: 1,
    gurmukhi: 1,
    gujarati: 1,
    telugu: 1.05,
    kannada: 1.1,
    tamil: 1.3,
    malayalam: 1.35,
};

export function visualLength(text: string, lang: LanguageConfig): number {
    let units = 0;
    for (const ch of text.replace(/\s+/g, " ")) {
        if (ch === " ") units += 0.5;
        else if (NONSPACING.test(ch)) continue;
        else if (SPACING_MARK.test(ch)) units += 0.6;
        else units += 1;
    }
    return units * SCRIPT_WIDTH[lang.script];
}

/** Tailwind size classes for a flashcard face (~180px wide). */
export function cardSizeClass(text: string, lang: LanguageConfig): string {
    const n = visualLength(text, lang);
    if (n <= 3.5) return "text-5xl sm:text-6xl";
    if (n <= 5.5) return "text-4xl sm:text-5xl";
    if (n <= 8) return "text-3xl sm:text-4xl";
    if (n <= 11) return "text-2xl sm:text-3xl";
    return "text-xl sm:text-2xl";
}

/** Tailwind size classes for the fullscreen study card (max-w-2xl). */
export function fullscreenSizeClass(text: string, lang: LanguageConfig): string {
    const n = visualLength(text, lang);
    if (n <= 7) return "text-6xl sm:text-7xl";
    if (n <= 12) return "text-5xl sm:text-6xl";
    if (n <= 20) return "text-4xl sm:text-5xl";
    return "text-3xl sm:text-4xl";
}

/** Tailwind size classes for a quiz prompt. */
export function promptSizeClass(text: string, lang: LanguageConfig): string {
    const n = visualLength(text, lang);
    if (n <= 8) return "text-5xl sm:text-6xl";
    if (n <= 16) return "text-4xl sm:text-5xl";
    return "text-2xl sm:text-3xl";
}
