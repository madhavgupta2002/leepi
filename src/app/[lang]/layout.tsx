import type { Metadata } from "next";
import { LanguageProvider } from "@/lib/language-context";
import { ProgressProvider } from "@/lib/progress";
import { getAlphabet } from "@/lib/alphabet-data";
import { resolveLang, type LangParams } from "@/lib/route-lang";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return {
        description: `Learn to read written ${language.name} (${language.nativeName}): alphabet, words${language.hasSentences ? " and sentences" : ""} with flashcards, quizzes, audio and progress tracking.`,
    };
}

/**
 * Per-language shell: provides the language config + its alphabet (only this
 * language's data reaches the client), one shared progress store, and the
 * data-lang wrapper that selects the script font.
 */
export default async function LangLayout(props: LangParams & { children: React.ReactNode }) {
    const language = await resolveLang(props);
    return (
        <LanguageProvider code={language.code} alphabet={getAlphabet(language.code)}>
            <ProgressProvider key={language.code} lang={language.code}>
                <div data-lang={language.code}>{props.children}</div>
            </ProgressProvider>
        </LanguageProvider>
    );
}
