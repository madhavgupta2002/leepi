// Tamil video lessons: types, static data map and helpers.
// Server-only in practice: pages import a single lesson and pass it to client
// components, so a lesson page ships only that lesson's data.
import l01 from "@/data/langs/ta/lessons/lesson-01.json";
import l02 from "@/data/langs/ta/lessons/lesson-02.json";
import l03 from "@/data/langs/ta/lessons/lesson-03.json";
import l04 from "@/data/langs/ta/lessons/lesson-04.json";
import l05 from "@/data/langs/ta/lessons/lesson-05.json";
import l06 from "@/data/langs/ta/lessons/lesson-06.json";
import l07 from "@/data/langs/ta/lessons/lesson-07.json";
import l08 from "@/data/langs/ta/lessons/lesson-08.json";
import l09 from "@/data/langs/ta/lessons/lesson-09.json";
import l10 from "@/data/langs/ta/lessons/lesson-10.json";

export interface LessonVocab {
    native: string;
    roman: string;
    english: string;
    note?: string;
}

export interface LessonSection {
    id: string;
    title: string;
    startSec: number;
    recap: string[];
    vocab: LessonVocab[];
}

export interface LessonOption {
    text: string;
    roman?: string;
}

export type LessonQuestionType =
    | "vocab"
    | "meaning"
    | "translate-to-tamil"
    | "translate-to-english"
    | "grammar"
    | "fill-blank"
    | "usage"
    | "reading";

export interface LessonQuestion {
    id: string;
    sectionId: string;
    type: LessonQuestionType;
    prompt: string;
    promptNative?: string | null;
    promptRoman?: string | null;
    options: LessonOption[];
    answer: number;
    solution: { answer: string; why: string; remember: string };
}

export interface Lesson {
    id: string;
    number: number;
    title: string;
    videoId: string;
    durationSec: number;
    summary: string;
    sections: LessonSection[];
    questions: LessonQuestion[];
}

/** Lightweight per-lesson info for the lesson plan page. */
export interface LessonSummary {
    number: number;
    title: string;
    videoId: string;
    durationSec: number;
    sectionCount: number;
    questionCount: number;
    questionIds: string[];
}

const LESSONS: Record<number, unknown> = {
    1: l01, 2: l02, 3: l03, 4: l04, 5: l05, 6: l06, 7: l07, 8: l08, 9: l09, 10: l10,
};

export const LESSON_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function getLesson(n: number): Lesson | undefined {
    const raw = LESSONS[n] as Partial<Lesson> | undefined;
    if (!raw) return undefined;
    return { ...raw, sections: raw.sections ?? [], questions: raw.questions ?? [] } as Lesson;
}

export function getLessonSummaries(): LessonSummary[] {
    return LESSON_NUMBERS.map((n) => {
        const l = getLesson(n)!;
        return {
            number: l.number,
            title: l.title,
            videoId: l.videoId,
            durationSec: l.durationSec,
            sectionCount: l.sections.length,
            questionCount: l.questions.length,
            questionIds: l.questions.map((q) => q.id),
        };
    });
}

export function youtubeUrl(videoId: string, startSec?: number): string {
    return `https://www.youtube.com/watch?v=${videoId}${startSec ? `&t=${Math.floor(startSec)}s` : ""}`;
}

/** 83 -> "1:23", 3725 -> "1:02:05". */
export function formatTimestamp(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = String(s % 60).padStart(2, "0");
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

export function formatMinutes(sec: number): string {
    return `${Math.round(sec / 60)} min`;
}
