import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { QuizTabs } from "@/components/QuizTabs";
import { curatedFor } from "@/data/curated-quizzes";
import { corpusSource } from "@/lib/corpus";
import { allLangParams, resolveLang, type LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = allLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return { title: `${language.name} words quiz` };
}

export default async function WordsQuizPage(props: LangParams) {
    const language = await resolveLang(props);
    return (
        <div>
            <PageHeader
                title="Words quiz"
                subtitle={`Match ${language.name} words to their sound and meaning.`}
                action={{ href: `/${language.code}/words`, label: "← Back to cards" }}
            />
            {language.code === "ta" && (
                <Link
                    href="/ta/lessons"
                    className="mb-5 flex items-center gap-3 rounded-2xl border border-accent bg-accent/10 p-4 transition hover:shadow-md"
                >
                    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
                        ▶
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block font-bold">Video lessons</span>
                        <span className="block text-sm text-muted">Practice with ~100 questions per lesson, with instant solutions.</span>
                    </span>
                    <span aria-hidden className="text-accent">→</span>
                </Link>
            )}
            <QuizTabs
                poolSource={corpusSource(language.code, "words")}
                section="words"
                curated={curatedFor(language.code, "words")}
                availableModes={["native-to-en", "en-to-native", "native-to-roman", "roman-to-native", "audio-to-native"]}
                setupTitle="Vocabulary practice"
            />
        </div>
    );
}
