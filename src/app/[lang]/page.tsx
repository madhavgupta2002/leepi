import type { Metadata } from "next";
import { HomeDashboard, type HomeSection } from "@/components/HomeDashboard";
import { getAlphabet } from "@/lib/alphabet-data";
import { alphabetCards, nativePartOf } from "@/lib/alphabet";
import { getSentenceCards, getWordCards } from "@/lib/corpus";
import { allLangParams, resolveLang, type LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = allLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLang(props);
    return { title: { absolute: `Leepi — Learn to read ${language.name}` } };
}

export default async function LanguageHomePage(props: LangParams) {
    const language = await resolveLang(props);
    const alphabet = getAlphabet(language.code);
    const base = `/${language.code}`;
    const comboName = nativePartOf(alphabet.labels.combinations);
    const sections: HomeSection[] = [
        {
            href: `${base}/alphabet`,
            glyph: alphabet.vowels[0]?.native ?? "🔤",
            glyphIsNative: alphabet.vowels.length > 0,
            title: "Alphabet",
            blurb: `Vowels, consonants, vowel signs and combinations${comboName && comboName !== "Combinations" ? ` (${comboName})` : ""}.`,
            ids: alphabetCards(alphabet).map((c) => c.id),
        },
        {
            href: `${base}/words`,
            glyph: "📖",
            glyphIsNative: false,
            title: "Words",
            blurb: "Everyday vocabulary with meanings and pronunciation.",
            ids: getWordCards(language.code).map((c) => c.id),
        },
    ];
    if (language.hasSentences) {
        sections.push({
            href: `${base}/sentences`,
            glyph: "💬",
            glyphIsNative: false,
            title: "Sentences",
            blurb: "Read full sentences and build reading fluency.",
            ids: getSentenceCards(language.code).map((c) => c.id),
        });
    }
    return <HomeDashboard sections={sections} lessonsHref={language.code === "ta" ? `${base}/lessons` : undefined} />;
}
