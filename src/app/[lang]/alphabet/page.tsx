import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AlphabetExplorer } from "@/components/AlphabetExplorer";
import { allLangParams, resolveLang, type LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = allLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return { title: `${language.name} alphabet` };
}

export default async function AlphabetPage(props: LangParams) {
    const language = await resolveLang(props);
    return (
        <div>
            <PageHeader
                title={`${language.name} alphabet`}
                subtitle="Learn vowels, consonants, vowel signs and combinations."
                action={{ href: `/${language.code}/alphabet/quiz`, label: "Take a quiz →" }}
            />
            {/* The alphabet itself comes from LanguageProvider (app/[lang]/layout.tsx). */}
            <AlphabetExplorer />
        </div>
    );
}
