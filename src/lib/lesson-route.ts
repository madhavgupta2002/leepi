// Route helpers for the Tamil-only lesson pages.
import { notFound } from "next/navigation";
import { resolveLang, type LangParams } from "@/lib/route-lang";
import { LESSON_NUMBERS } from "@/lib/lessons";

export const LESSON_LANG = "ta";

export function lessonsLangParams(): { lang: string }[] {
    return [{ lang: LESSON_LANG }];
}

export function lessonParams(): { lang: string; n: string }[] {
    return LESSON_NUMBERS.map((n) => ({ lang: LESSON_LANG, n: String(n) }));
}

export async function resolveLessonLang(props: LangParams) {
    const language = await resolveLang(props);
    if (language.code !== LESSON_LANG) notFound();
    return language;
}

export async function resolveLessonNumber(props: { params: Promise<{ lang: string; n: string }> }) {
    const language = await resolveLessonLang(props);
    const { n } = await props.params;
    const num = Number(n);
    if (!Number.isInteger(num) || !LESSON_NUMBERS.includes(num)) notFound();
    return { language, number: num };
}
