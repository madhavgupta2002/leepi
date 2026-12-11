"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/language-context";

// 404 inside a known language (notFound() from a [lang] page, e.g. /hi/sentences
// for a language without sentences). Rendered inside the language layout, so
// the language context and script font are available.
export default function LanguageNotFound() {
    const { language } = useLanguage();
    const pathname = usePathname() ?? "";
    const base = `/${language.code}`;
    const sentences = pathname.startsWith(`${base}/sentences`) && !language.hasSentences;

    const links = [
        { href: `${base}/alphabet`, label: "Alphabet" },
        { href: `${base}/words`, label: "Words" },
        ...(language.hasSentences ? [{ href: `${base}/sentences`, label: "Sentences" }] : []),
        { href: `${base}/progress`, label: "Progress" },
    ];

    return (
        <div className="mx-auto max-w-xl py-10 text-center sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">404</p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                {sentences ? `${language.name} sentences are coming soon` : "Page not found"}
            </h1>
            <p className="mt-3 text-muted">
                {sentences ? (
                    <>
                        Sentence practice isn&apos;t available for {language.name} (
                        <span lang={language.bcp47} className="native">
                            {language.nativeName}
                        </span>
                        ) yet. Try the alphabet or words instead.
                    </>
                ) : (
                    <>
                        There&apos;s no such {language.name} (
                        <span lang={language.bcp47} className="native">
                            {language.nativeName}
                        </span>
                        ) page.
                    </>
                )}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Link href={base} className="rounded-lg bg-accent px-4 py-2.5 font-medium text-white hover:opacity-90">
                    {language.name} home →
                </Link>
                <Link href="/" className="rounded-lg border border-border px-4 py-2.5 font-medium hover:bg-accent/10">
                    All languages
                </Link>
            </div>

            <nav aria-label={`${language.name} sections`} className="mt-6 flex flex-wrap justify-center gap-1.5 text-sm">
                {links.map((l) => (
                    <Link key={l.href} href={l.href} className="rounded-lg px-3 py-1.5 font-medium text-accent hover:bg-accent/10">
                        {l.label}
                    </Link>
                ))}
            </nav>
        </div>
    );
}
