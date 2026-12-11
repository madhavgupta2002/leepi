import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuizTabs } from "@/components/QuizTabs";
import { AlphabetQuizSetup } from "@/components/AlphabetQuizSetup";
import { curatedFor } from "@/data/curated-quizzes";
import { allLangParams, resolveLang, type LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = allLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return { title: `${language.name} alphabet quiz` };
}

export default async function AlphabetQuizPage(props: LangParams) {
    const language = await resolveLang(props);
    return (
        <div>
            <PageHeader
                title="Alphabet quiz"
                subtitle="Read each letter and pick its sound — romanization stays hidden."
                action={{ href: `/${language.code}/alphabet`, label: "← Back to cards" }}
            />
            {/* The pool is built client-side from the language's alphabet, so none is passed here. */}
            <QuizTabs
                section="alphabet"
                curated={curatedFor(language.code, "alphabet")}
                generated={<AlphabetQuizSetup section="alphabet" />}
            />
        </div>
    );
}
