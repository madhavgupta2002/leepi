"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getLanguage, logoGlyph, type LangCode } from "@/lib/languages";
import { LAST_LANG_KEY } from "@/lib/language-context";

export interface LanguageCardInfo {
    code: LangCode;
    letters: number;
    words: number;
    sentences: number;
}

function subscribe(onChange: () => void) {
    window.addEventListener("storage", onChange);
    return () => window.removeEventListener("storage", onChange);
}

function readLastLang(): string | null {
    try {
        return window.localStorage.getItem(LAST_LANG_KEY);
    } catch {
        return null;
    }
}

/** Landing page: pick a language; remembers the last one studied. */
export function LanguagePicker({ languages }: { languages: LanguageCardInfo[] }) {
    const lastCode = useSyncExternalStore(subscribe, readLastLang, () => null);
    const last = lastCode ? getLanguage(lastCode) : undefined;

    return (
        <div className="space-y-8">
            <section className="rounded-3xl border border-border bg-gradient-to-br from-accent/10 to-transparent p-6 sm:p-8">
                <h1 className="text-3xl font-extrabold sm:text-4xl">Learn to read an Indian script</h1>
                <p className="mt-2 max-w-xl text-muted">
                    Master the script step by step — from letters to words — with flashcards, smart
                    quizzes, audio and progress that saves in your browser. Pick a language to begin.
                </p>
                {last && (
                    <Link
                        href={`/${last.code}`}
                        data-lang={last.code}
                        className="mt-4 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 rounded-lg bg-accent px-4 py-2.5 text-center font-medium text-white hover:opacity-90"
                    >
                        <span className="whitespace-nowrap">Continue with {last.name}</span>
                        <span className="whitespace-nowrap">
                            <span lang={last.bcp47} className="native">
                                ({last.nativeName})
                            </span>{" "}
                            →
                        </span>
                    </Link>
                )}
            </section>

            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {languages.map((info) => {
                    const l = getLanguage(info.code)!;
                    const parts = [
                        info.letters ? `${info.letters} letters` : "alphabet coming soon",
                        info.words ? `${info.words} words` : null,
                        info.sentences ? `${info.sentences} sentences` : null,
                    ].filter(Boolean);
                    return (
                        <Link
                            key={l.code}
                            href={`/${l.code}`}
                            data-lang={l.code}
                            className={`group flex items-center gap-4 rounded-2xl border bg-card p-5 transition hover:border-accent hover:shadow-md ${
                                last?.code === l.code ? "border-accent" : "border-border"
                            }`}
                        >
                            <span
                                lang={l.bcp47}
                                aria-hidden
                                className="native flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-2xl text-accent"
                            >
                                {logoGlyph(l)}
                            </span>
                            <span className="min-w-0">
                                <span lang={l.bcp47} className="native block text-xl font-semibold leading-snug">
                                    {l.nativeName}
                                </span>
                                <span className="block font-medium">{l.name}</span>
                                <span className="block text-xs text-muted">{parts.join(" · ")}</span>
                            </span>
                        </Link>
                    );
                })}
            </section>
        </div>
    );
}
