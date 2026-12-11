import { LanguagePicker, type LanguageCardInfo } from "@/components/LanguagePicker";
import { getAlphabet } from "@/lib/alphabet-data";
import { getSentenceCards, getWordCards } from "@/lib/corpus";
import { LANGUAGES } from "@/lib/languages";

export default function Home() {
    const languages: LanguageCardInfo[] = LANGUAGES.map((l) => {
        const a = getAlphabet(l.code);
        return {
            code: l.code,
            letters: a.vowels.length + a.consonants.length,
            words: getWordCards(l.code).length,
            sentences: l.hasSentences ? getSentenceCards(l.code).length : 0,
        };
    });
    return <LanguagePicker languages={languages} />;
}
