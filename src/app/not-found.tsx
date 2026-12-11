"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getLanguage, LANGUAGES, logoGlyph } from "@/lib/languages";

// Root 404: unmatched URLs and unknown language codes (/xx, /te/nope). It is
// prerendered once, so the requested path is read on the client only.

const noopSubscribe = () => () => {};
const readPath = () => window.location.pathname;

export default function NotFound() {
    const path = useSyncExternalStore(noopSubscribe, readPath, () => "");
    const [, code = "", section = ""] = path.split("/");
    const language = getLanguage(code);
    const noSentences = !!language && section === "sentences" && !language.hasSentences;

    return (
        <div className="mx-auto max-w-xl py-10 text-center sm:py-16" data-lang={language?.code}>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">404</p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                {noSentences ? `${language.name} sentences are coming soon` : "Page not found"}
            </h1>
            <p className="mt-3 text-muted">
                {noSentences ? (
                    <>Sentence practice isn&apos;t available for {language.name} yet. Try the alphabet or words instead.</>
                ) : language ? (
                    <>
                        There&apos;s no such {language.name} page
                        {path ? (
                            <>
                                {" "}
                                (<code className="break-all text-foreground">{path}</code>)
                            </>
                        ) : null}
                        .
                    </>
                ) : (
                    <>
                        We couldn&apos;t find that page
                        {path ? (
                            <>
                                {" "}
                                (<code className="break-all text-foreground">{path}</code>)
                            </>
                        ) : null}
                        . Pick a language to keep learning.
                    </>
                )}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
                {language && (
                    <Link
                        href={`/${language.code}`}
                        className="rounded-lg bg-accent px-4 py-2.5 font-medium text-white hover:opacity-90"
                    >
                        {language.name} home →
                    </Link>
                )}
                <Link
                    href="/"
                    className={
                        language
                            ? "rounded-lg border border-border px-4 py-2.5 font-medium hover:bg-accent/10"
                            : "rounded-lg bg-accent px-4 py-2.5 font-medium text-white hover:opacity-90"
                    }
                >
                    All languages
                </Link>
            </div>

            {!language && (
                <ul className="mt-8 flex flex-wrap justify-center gap-2">
                    {LANGUAGES.map((l) => (
                        <li key={l.code} data-lang={l.code}>
                            <Link
                                href={`/${l.code}`}
                                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm transition hover:border-accent hover:bg-accent/10"
                            >
                                <span lang={l.bcp47} aria-hidden className="native text-accent">
                                    {logoGlyph(l)}
                                </span>
                                {l.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
