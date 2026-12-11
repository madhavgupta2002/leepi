import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProgressDashboard, type ProgressSection } from "@/components/ProgressDashboard";
import { getAlphabet } from "@/lib/alphabet-data";
import { alphabetCards } from "@/lib/alphabet";
import { getSentenceCards, getWordCards } from "@/lib/corpus";
import { allLangParams, resolveLang, type LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = allLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return { title: `${language.name} progress` };
}

export default async function ProgressPage(props: LangParams) {
    const language = await resolveLang(props);
    const sections: ProgressSection[] = [
        { key: "alphabet", label: "Alphabet", ids: alphabetCards(getAlphabet(language.code)).map((c) => c.id) },
        { key: "words", label: "Words", ids: getWordCards(language.code).map((c) => c.id) },
    ];
    if (language.hasSentences) {
        sections.push({ key: "sentences", label: "Sentences", ids: getSentenceCards(language.code).map((c) => c.id) });
    }
    return (
        <div>
            <PageHeader title={`Your ${language.name} progress`} subtitle="Saved locally in this browser." />
            <ProgressDashboard sections={sections} />
        </div>
    );
}
