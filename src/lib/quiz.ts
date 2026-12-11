import seedrandom from "seedrandom";
import type { Card, QuizMode, QuizQuestion, QuizOption, Section } from "@/lib/types";

// ---------------------------------------------------------------------------
// Deterministic quiz generator. Given a pool of cards, a seed, a set of modes
// and a question count, it always produces the same questions for the same
// inputs — so a learner can replay or share a quiz reproducibly.
// ---------------------------------------------------------------------------

export interface GenerateOptions {
    pool: Card[];
    count: number;
    modes: QuizMode[];
    section: Section;
    seed: string;
    /** Number of answer options per question (including the correct one). */
    optionCount?: number;
    /** Restrict romanization scheme used for roman-based prompts/options. */
    scheme?: "iso" | "phonetic";
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function romanOf(card: Card, scheme: "iso" | "phonetic"): string {
    return scheme === "iso" ? card.roman.iso : card.roman.phonetic;
}

/**
 * English meaning normalised for "is this the same meaning?" checks: lowercase,
 * trimmed, parenthetical qualifiers ignored ("fly (insect)" = "fly"). Word lists
 * contain true synonyms (two words for "sky"), so a distractor with the same
 * meaning as the answer would also be a right answer.
 */
export function normalizeEnglish(en: string | undefined): string {
    return (en ?? "")
        .toLowerCase()
        .replace(/\([^)]*\)/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

const normText = (t: string) => t.normalize("NFC").trim().toLowerCase();

/**
 * Text (native or romanized) compared for "would this also match the prompt?":
 * case, punctuation and spacing are ignored ("Ravi." = "ravi", "ఏమిటి?" = "ఏమిటి").
 */
const textKey = (t: string) =>
    normText(t)
        .replace(/[.,!?;:"'«»“”‘’()…।॥-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

const isEnglishMode = (mode: QuizMode) => mode === "native-to-en" || mode === "en-to-native";

/** Cards that have what `mode` needs (English modes need an English meaning). */
function usableFor(mode: QuizMode, c: Card): boolean {
    return !isEnglishMode(mode) || normalizeEnglish(c.english) !== "";
}

/**
 * Pick up to `n` distractors for `answer`. A card is never a distractor when it
 * would also be a right answer (`conflicts`: same English meaning, same native
 * text, same displayed romanization, … depending on the mode), and no two
 * options share a label (`labelKey`). Deterministic for a given rng state.
 */
function pickDistractors(
    answer: Card,
    pool: Card[],
    n: number,
    rng: () => number,
    labelKey: (c: Card) => string,
    conflicts: (c: Card) => boolean,
): Card[] {
    const seen = new Set<string>([labelKey(answer)]);
    const out: Card[] = [];
    for (const c of shuffle(pool, rng)) {
        if (out.length >= n) break;
        if (c.id === answer.id || conflicts(c)) continue;
        const k = labelKey(c);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        out.push(c);
    }
    return out;
}

function buildQuestion(
    answer: Card,
    mode: QuizMode,
    pool: Card[],
    rng: () => number,
    optionCount: number,
    scheme: "iso" | "phonetic",
    index: number,
): QuizQuestion | null {
    const id = `q-${index}-${answer.id}`;

    const ansNative = textKey(answer.native);
    const ansRoman = textKey(romanOf(answer, scheme));
    const ansIso = textKey(answer.roman.iso);
    const ansPhonetic = textKey(answer.roman.phonetic);
    const ansEnglish = normalizeEnglish(answer.english);
    const sameNative = (c: Card) => textKey(c.native) === ansNative;
    const sameRoman = (c: Card) => textKey(romanOf(c, scheme)) === ansRoman;
    // Either scheme: different letters share a phonetic spelling (ट/त = "ta",
    // ख/ख़ = "kha", ক/কো = "ko") and the prompt follows the live scheme setting,
    // which the learner can switch mid-quiz.
    const sameEitherRoman = (c: Card) => textKey(c.roman.iso) === ansIso || textKey(c.roman.phonetic) === ansPhonetic;
    const sameEnglish = (c: Card) => normalizeEnglish(c.english) === ansEnglish;

    // Configure prompt + option rendering per mode.
    let prompt = "";
    let promptIsNative = false;
    let speak: string | undefined;
    let optionsAreNative = false;
    let labelOf: (c: Card) => string;
    let labelKey: (c: Card) => string;
    let conflicts: (c: Card) => boolean;

    switch (mode) {
        case "native-to-roman":
            prompt = answer.native;
            promptIsNative = true;
            labelOf = (c) => romanOf(c, scheme);
            labelKey = (c) => textKey(romanOf(c, scheme));
            // Same spelling (the prompt) or same romanization (the label).
            conflicts = (c) => sameNative(c) || sameRoman(c);
            break;
        case "roman-to-native":
            prompt = romanOf(answer, scheme);
            optionsAreNative = true;
            labelOf = (c) => c.native;
            labelKey = (c) => textKey(c.native);
            // A different letter / word romanized the same way (in either scheme) also matches the prompt.
            conflicts = (c) => sameNative(c) || sameEitherRoman(c);
            break;
        case "native-to-en":
            prompt = answer.native;
            promptIsNative = true;
            labelOf = (c) => c.english ?? "";
            labelKey = (c) => normalizeEnglish(c.english);
            conflicts = (c) => !usableFor(mode, c) || sameNative(c) || sameEnglish(c);
            break;
        case "en-to-native":
            prompt = answer.english ?? "";
            optionsAreNative = true;
            labelOf = (c) => c.native;
            labelKey = (c) => textKey(c.native);
            // A synonym (same English) would also be a right answer.
            conflicts = (c) => !usableFor(mode, c) || sameNative(c) || sameEnglish(c);
            break;
        case "audio-to-native":
            prompt = "🔊 Listen and choose";
            speak = answer.native;
            optionsAreNative = true;
            labelOf = (c) => c.native;
            labelKey = (c) => textKey(c.native);
            // Same spelling, or written differently but pronounced the same (same ISO).
            conflicts = (c) => sameNative(c) || textKey(c.roman.iso) === ansIso;
            break;
    }

    const distractors = pickDistractors(answer, pool, optionCount - 1, rng, labelKey, conflicts);
    if (distractors.length === 0) return null; // nothing to choose between
    const optionCards = shuffle([answer, ...distractors], rng);
    const options: QuizOption[] = optionCards.map((c) => ({
        id: `${id}-${c.id}`,
        label: labelOf(c),
        correct: c.id === answer.id,
        isNative: optionsAreNative,
    }));

    return {
        id,
        mode,
        prompt,
        promptIsNative,
        speak,
        promptRoman: answer.roman,
        options,
        cardId: answer.id,
    };
}

export function generateQuiz(opts: GenerateOptions): QuizQuestion[] {
    const { pool, count, seed } = opts;
    const optionCount = Math.min(opts.optionCount ?? 4, Math.max(2, pool.length));
    const scheme = opts.scheme ?? "phonetic";
    const rng = seedrandom(seed);

    // Drop modes the pool cannot support (e.g. English modes over letters with
    // no meaning), so one impossible mode does not stall the whole quiz.
    const requested = opts.modes.length ? opts.modes : (["native-to-roman"] as QuizMode[]);
    const effectiveModes = requested.filter((m) => pool.filter((c) => usableFor(m, c)).length >= 2);
    if (effectiveModes.length === 0 || pool.length < 2) return [];

    const order = shuffle(pool, rng);
    const questions: QuizQuestion[] = [];

    let i = 0;
    let guard = 0;
    while (questions.length < count && guard < count * 20) {
        guard++;
        const answer = order[i % order.length];
        i++;
        const mode = effectiveModes[questions.length % effectiveModes.length];
        if (!usableFor(mode, answer)) continue;
        const q = buildQuestion(answer, mode, pool, rng, optionCount, scheme, questions.length);
        if (q) questions.push(q);
    }

    return questions;
}

/** Learner-facing label for a quiz mode, e.g. "Hindi → Romanized". */
export function modeLabel(mode: QuizMode, langName: string): string {
    switch (mode) {
        case "native-to-roman":
            return `${langName} → Romanized`;
        case "roman-to-native":
            return `Romanized → ${langName}`;
        case "native-to-en":
            return `${langName} → English`;
        case "en-to-native":
            return `English → ${langName}`;
        case "audio-to-native":
            return `Listen → ${langName}`;
    }
}
