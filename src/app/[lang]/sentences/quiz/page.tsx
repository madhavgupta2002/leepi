import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuizTabs } from "@/components/QuizTabs";
import { curatedFor } from "@/data/curated-quizzes";
import { corpusSource } from "@/lib/corpus";
import { resolveSentenceLang, sentenceLangParams, type LangParams } from "@/lib/route-lang";

// Only languages with sentences are generated; the rest 404.
export const dynamicParams = false;
export const generateStaticParams = sentenceLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveSentenceLang(props);
    return { title: `${language.name} sentences quiz` };
}

export default async function SentencesQuizPage(props: LangParams) {
    const language = await resolveSentenceLang(props);
    return (
        <div>
            <PageHeader
                title="Sentences quiz"
                subtitle="Read each sentence and pick the right meaning."
                action={{ href: `/${language.code}/sentences`, label: "← Back to sentences" }}
            />
            <QuizTabs
                poolSource={corpusSource(language.code, "sentences")}
                section="sentences"
                curated={curatedFor(language.code, "sentences")}
                availableModes={["native-to-en", "en-to-native", "audio-to-native"]}
                setupTitle="Sentence reading practice"
            />
        </div>
    );
}
