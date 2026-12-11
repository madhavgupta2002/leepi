import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CardBrowser } from "@/components/CardBrowser";
import { corpusSource, getWordCards, getWordCategories } from "@/lib/corpus";
import { INITIAL_WORDS } from "@/lib/corpus-data";
import { allLangParams, resolveLang, type LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = allLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return { title: `${language.name} words` };
}

export default async function WordsPage(props: LangParams) {
    const language = await resolveLang(props);
    const cards = getWordCards(language.code);
    return (
        <div>
            <PageHeader
                title={`${language.name} words`}
                subtitle="Flip each card for the romanization and English meaning."
                action={cards.length ? { href: `/${language.code}/words/quiz`, label: "Take a quiz →" } : undefined}
            />
            {cards.length === 0 ? (
                <p className="text-muted">{language.name} words are coming soon.</p>
            ) : (
                // Only the first batch is rendered here; the full list is a cached static asset.
                <CardBrowser
                    cards={cards.slice(0, INITIAL_WORDS)}
                    categories={getWordCategories(language.code)}
                    source={corpusSource(language.code, "words")}
                />
            )}
        </div>
    );
}
