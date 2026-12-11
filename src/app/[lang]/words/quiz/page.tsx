import type { Metadata } from "next";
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
