// Helpers shared by the app/[lang]/** server pages.
import { notFound } from "next/navigation";
import { getLanguage, LANGUAGES, type LanguageConfig } from "@/lib/languages";

export interface LangParams {
    params: Promise<{ lang: string }>;
}

/** generateStaticParams for pages every language has. */
export function allLangParams(): { lang: string }[] {
    return LANGUAGES.map((l) => ({ lang: l.code }));
}

/** generateStaticParams for the sentence pages (only languages with sentences). */
export function sentenceLangParams(): { lang: string }[] {
    return LANGUAGES.filter((l) => l.hasSentences).map((l) => ({ lang: l.code }));
}

/** Resolve the [lang] param, 404-ing on unknown codes. */
export async function resolveLang({ params }: LangParams): Promise<LanguageConfig> {
    const { lang } = await params;
    const language = getLanguage(lang);
    if (!language) notFound();
    return language;
}

/** Resolve the [lang] param for a sentences page, 404-ing where the language has none. */
export async function resolveSentenceLang(props: LangParams): Promise<LanguageConfig> {
    const language = await resolveLang(props);
    if (!language.hasSentences) notFound();
    return language;
}
