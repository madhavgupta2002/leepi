// Shared domain types for the Leepi reading app.
import type { LangCode } from "@/lib/languages";

export type RomanScheme = "phonetic" | "iso";

export type Section = "alphabet" | "words" | "sentences";

/** A romanization pair so either scheme can be displayed on demand. */
export interface Roman {
    iso: string;
    phonetic: string;
}

/** Generic learnable item used by flashcards and as a quiz answer pool. */
export interface Card {
    id: string;
    section: Section;
    /** Native-script text (the thing being learned to read). */
    native: string;
    /** Romanization in both schemes. */
    roman: Roman;
    /** English meaning / gloss (empty for pure letters that have no meaning). */
    english?: string;
    /** Sub-grouping used for browsing (e.g. "vowel", "consonant", "noun"). */
    category?: string;
    /** Optional illustrative example (used by alphabet letters). */
    example?: {
        native: string;
        roman: Roman;
        english: string;
    };
}

export type QuizMode =
    | "native-to-roman" // show native script, choose romanization
    | "roman-to-native" // show romanization, choose native script
    | "native-to-en" // show native script, choose English meaning
    | "en-to-native" // show English, choose native script
    | "audio-to-native"; // hear pronunciation, choose native script

export interface QuizOption {
    id: string;
    /** Text rendered on the option button. */
    label: string;
    /** True for the single correct option. */
    correct: boolean;
    /** When true, the label is native script (affects font + romanize toggle). */
    isNative: boolean;
}

export interface QuizQuestion {
    id: string;
    mode: QuizMode;
    /** The prompt text shown to the user. */
    prompt: string;
    /** True when the prompt is native script. */
    promptIsNative: boolean;
    /** For audio questions, the native text to speak. */
    speak?: string;
    /** Romanization of the prompt, revealed via the toggle when prompt is native script. */
    promptRoman?: Roman;
    options: QuizOption[];
    /** Id of the source card, for progress tracking. */
    cardId: string;
    /** Optional teaching note shown after answering (used by curated quizzes). */
    explanation?: string;
}

/** A fully authored quiz that goes beyond simple field mapping. */
export interface CuratedQuiz {
    id: string;
    section: Section;
    title: string;
    description: string;
    questions: QuizQuestion[];
}

/** Per-item mastery record. */
export interface ItemMastery {
    /** 0 (unseen) .. 5 (mastered). */
    level: number;
    seen: number;
    correct: number;
    lastSeen: number; // epoch ms
}

export interface QuizResult {
    /** Language the quiz was taken in (missing on results migrated from the Telugu-only app). */
    lang?: LangCode;
    section: Section;
    mode: string;
    total: number;
    correct: number;
    at: number; // epoch ms
}

export interface ProgressState {
    mastery: Record<string, ItemMastery>;
    results: QuizResult[];
    streak: {
        current: number;
        longest: number;
        lastStudyDay: string; // YYYY-MM-DD in the learner's local time zone
    };
}
