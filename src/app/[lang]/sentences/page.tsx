import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SentenceList } from "@/components/SentenceList";
import { corpusSource, getSentenceCards } from "@/lib/corpus";
import { INITIAL_SENTENCES } from "@/lib/corpus-data";
import { resolveSentenceLang, sentenceLangParams, type LangParams } from "@/lib/route-lang";

// Only languages with sentences are generated; the rest 404.
export const dynamicParams = false;
export const generateStaticParams = sentenceLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveSentenceLang(props);
    return { title: `${language.name} sentences` };
}

export default async function SentencesPage(props: LangParams) {
    const language = await resolveSentenceLang(props);
    const cards = getSentenceCards(language.code);
    const levels = Array.from(new Set(cards.map((c) => c.category).filter(Boolean) as string[])).sort();
    return (
        <div>
            <PageHeader
                title={`${language.name} sentences`}
                subtitle="Read full sentences. English is shown; tap to reveal romanization."
                action={{ href: `/${language.code}/sentences/quiz`, label: "Take a quiz →" }}
            />
            {/* Only the first batch is rendered here; the full list is a cached static asset. */}
            <SentenceList
                cards={cards.slice(0, INITIAL_SENTENCES)}
                levels={levels}
                source={corpusSource(language.code, "sentences")}
            />
        </div>
    );
}
