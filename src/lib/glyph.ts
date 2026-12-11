import type { LanguageConfig } from "@/lib/languages";

// Estimates how wide a native-script string renders, so cards and prompts can
// pick a font size that keeps every word on one line. Counting code points
// over-counts scripts with stacked marks (Devanagari, Telugu) and under-counts
// wide scripts with many spacing signs (Tamil, Malayalam), so marks are
// weighted and each script gets a width per unit.
//
// The estimate only picks the starting size; Flashcard / FlashcardStudy then
// shrink any word that still overflows (see useFitText), so words never split.

const NONSPACING = new RegExp("\\p{Mn}", "u");
const SPACING_MARK = new RegExp("\\p{Mc}", "u");

/**
 * Rendered width of one unit (see `units`) in em, per script, in the Noto Sans
 * fonts the app uses. Measured over each language's word list in Chrome
 * (90th percentile, so most words are not underestimated).
 */
const EM_PER_UNIT: Record<LanguageConfig["script"], number> = {
    devanagari: 0.65,
    bengali: 0.7,
    gurmukhi: 0.66,
    gujarati: 0.66,
    telugu: 0.88,
    kannada: 0.88,
    tamil: 1.09,
    malayalam: 1.05,
};

function units(text: string): number {
    let u = 0;
    for (const ch of text) {
        if (ch === " ") u += 0.5;
        else if (NONSPACING.test(ch)) continue;
        else if (SPACING_MARK.test(ch)) u += 0.6;
        else u += 1;
    }
    return u;
}

/** Estimated rendered width of `text` in em (spaces collapsed). */
export function emWidth(text: string, lang: LanguageConfig): number {
    return units(text.replace(/\s+/g, " ").trim()) * EM_PER_UNIT[lang.script];
}

/** Estimated width in em of the widest space-separated word. */
function longestWordEm(text: string, lang: LanguageConfig): number {
    return Math.max(0, ...text.trim().split(/\s+/).map((w) => emWidth(w, lang)));
}

/**
 * Relative visual length compared with Devanagari (kept for callers that use
 * length thresholds, e.g. quiz prompts).
 */
export function visualLength(text: string, lang: LanguageConfig): number {
    return emWidth(text, lang) / EM_PER_UNIT.devanagari;
}

/**
 * Largest size (px) from `sizes` (descending) at which the widest word fits in
 * `width` px and the text wraps (at spaces) to at most `maxLines` lines.
 */
function pickSize(text: string, lang: LanguageConfig, sizes: readonly number[], width: number, maxLines: number): number {
    const word = longestWordEm(text, lang);
    const total = emWidth(text, lang);
    for (const s of sizes) {
        if (word * s > width) continue;
        // Rough line count: total width over the line width, rounded up.
        if (Math.ceil((total * s) / width) <= maxLines) return s;
    }
    return sizes[sizes.length - 1];
}

// Full class strings (not built dynamically) so Tailwind can see them.
const BASE_CLASS: Record<number, string> = {
    72: "text-7xl",
    60: "text-6xl",
    48: "text-5xl",
    36: "text-4xl",
    30: "text-3xl",
    24: "text-2xl",
    20: "text-xl",
    18: "text-lg",
};
const SM_CLASS: Record<number, string> = {
    72: "sm:text-7xl",
    60: "sm:text-6xl",
    48: "sm:text-5xl",
    36: "sm:text-4xl",
    30: "sm:text-3xl",
    24: "sm:text-2xl",
    20: "sm:text-xl",
    18: "sm:text-lg",
};

const MD_CLASS: Record<number, string> = {
    60: "md:text-6xl",
    48: "md:text-5xl",
    36: "md:text-4xl",
    30: "md:text-3xl",
    24: "md:text-2xl",
    20: "md:text-xl",
    18: "md:text-lg",
};

/**
 * Tailwind size classes for a flashcard face. The text box is ~130px wide in
 * the two-column phone grid (360-414px screens), ~145px in the three-column
 * `sm` grid and ~185px from `md` up.
 */
export function cardSizeClass(text: string, lang: LanguageConfig): string {
    const sizes = [48, 36, 30, 24, 20, 18] as const;
    const base = pickSize(text, lang, sizes, 128, 2);
    const sm = pickSize(text, lang, [60, ...sizes], 145, 2);
    const md = pickSize(text, lang, [60, ...sizes], 185, 2);
    return `${BASE_CLASS[base]} ${SM_CLASS[sm]} ${MD_CLASS[md]}`;
}

/** Tailwind size classes for the fullscreen study card (max-w-2xl; ~270px wide on a phone). */
export function fullscreenSizeClass(text: string, lang: LanguageConfig): string {
    const sizes = [60, 48, 36, 30, 24] as const;
    const base = pickSize(text, lang, sizes, 260, 3);
    const sm = pickSize(text, lang, [72, ...sizes], 540, 3);
    return `${BASE_CLASS[base]} ${SM_CLASS[sm]}`;
}

/** Tailwind size classes for a quiz prompt. */
export function promptSizeClass(text: string, lang: LanguageConfig): string {
    const n = visualLength(text, lang);
    if (n <= 8) return "text-5xl sm:text-6xl";
    if (n <= 16) return "text-4xl sm:text-5xl";
    return "text-2xl sm:text-3xl";
}
