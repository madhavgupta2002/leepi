import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { LANGUAGES } from "@/lib/languages";

export const metadata = { title: "About" };

export default function AboutPage() {
    return (
        <div className="prose-sm max-w-2xl">
            <PageHeader title="About & attribution" />

            <div className="space-y-4 text-sm leading-relaxed text-muted">
                <p>
                    <strong className="text-foreground">Leepi</strong> is a study aid focused on
                    learning to <em>read</em> Indian scripts. For each language it progresses from the
                    alphabet to words (and, for Telugu, sentences), with flashcards, quizzes, pronunciation
                    audio and locally-saved progress.
                </p>
                <p>
                    Languages:{" "}
                    {LANGUAGES.map((l, i) => (
                        <span key={l.code}>
                            {i > 0 && ", "}
                            <Link className="underline hover:text-accent" href={`/${l.code}`}>
                                {l.name}
                            </Link>{" "}
                            <span lang={l.bcp47} data-lang={l.code} className="native">
                                ({l.nativeName})
                            </span>
                        </span>
                    ))}
                    .
                </p>

                <h2 className="text-base font-semibold text-foreground">Romanization</h2>
                <p>
                    Two romanization styles are supported and can be switched in Settings: a learner-friendly
                    phonetic spelling and academic ISO 15919. Romanization is hidden by default in cards and
                    quizzes because reading the script — not the romanization — is the skill being
                    practised. Romanization follows pronunciation where it can: for Hindi, Marathi, Gujarati,
                    Bengali and Punjabi the silent inherent “a” at the end of a word is dropped (
                    <span lang="hi-IN" data-lang="hi" className="native">
                        कमल
                    </span>{" "}
                    is “kamal”, not “kamala”), and the phonetic style also drops most silent ones in the
                    middle of a word (
                    <span lang="hi-IN" data-lang="hi" className="native">
                        मछली
                    </span>{" "}
                    is “machhlee”, while ISO keeps “machalī”). These rules are automatic, so a few words may
                    still show an “a” that is not pronounced, or miss one that is.
                </p>

                <h2 className="text-base font-semibold text-foreground">Data sources</h2>
                <ul className="list-disc space-y-1 pl-5">
                    <li>
                        <strong className="text-foreground">Alphabet:</strong> hand-curated tables of vowels,
                        consonants, vowel signs and common combinations.
                    </li>
                    <li>
                        <strong className="text-foreground">Words:</strong> curated beginner vocabulary lists
                        with English meanings, one per language.
                    </li>
                    <li>
                        <strong className="text-foreground">Sentences (Telugu):</strong> curated examples plus
                        Telugu↔English pairs from{" "}
                        <a className="underline hover:text-accent" href="https://tatoeba.org" target="_blank" rel="noreferrer">
                            Tatoeba
                        </a>
                        , licensed under{" "}
                        <a
                            className="underline hover:text-accent"
                            href="https://creativecommons.org/licenses/by/2.0/fr/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            CC BY 2.0 FR
                        </a>
                        .
                    </li>
                </ul>
                <p>
                    Romanizations are generated with the{" "}
                    <a
                        className="underline hover:text-accent"
                        href="https://github.com/indic-transliteration/sanscript.js"
                        target="_blank"
                        rel="noreferrer"
                    >
                        @indic-transliteration/sanscript
                    </a>{" "}
                    library and are approximate.
                </p>

                <h2 className="text-base font-semibold text-foreground">Privacy</h2>
                <p>
                    All progress (mastery, quiz scores and streaks) and settings are stored only in your
                    browser&apos;s localStorage, separately for each language. When your device has no voice
                    for a language, the text of the word being spoken is sent to an online text-to-speech
                    service to fetch the audio; nothing else leaves your browser.
                </p>
            </div>
        </div>
    );
}
