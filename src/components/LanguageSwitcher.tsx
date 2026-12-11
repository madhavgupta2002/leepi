"use client";

import Link from "next/link";
import { useState } from "react";
import { LANGUAGES, type LanguageConfig } from "@/lib/languages";

/** Where the same page lives in another language (falls back to its home when it has no such page). */
function switchHref(target: LanguageConfig, current: LanguageConfig | undefined, pathname: string): string {
    if (!current) return `/${target.code}`;
    const rest = pathname.slice(current.code.length + 1); // "" | "/words" | "/words/quiz" …
    if (rest.startsWith("/sentences") && !target.hasSentences) return `/${target.code}`;
    return `/${target.code}${rest}`;
}

/** Shows the current language and lets the learner jump to another one. */
export function LanguageSwitcher({ current, pathname }: { current?: LanguageConfig; pathname: string }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-haspopup="menu"
                title="Change language"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-card px-2.5 py-1.5 text-sm font-medium transition hover:bg-accent/10"
            >
                {current ? (
                    <>
                        <span lang={current.bcp47} className="native">
                            {current.nativeName}
                        </span>
                        <span className="hidden text-muted md:inline">{current.name}</span>
                    </>
                ) : (
                    <span>Languages</span>
                )}
                <span aria-hidden className="text-xs text-muted">▾</span>
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden />
                    <ul role="menu" className="absolute left-0 z-40 mt-2 w-56 rounded-xl border border-border bg-card p-1.5 shadow-xl">
                        {LANGUAGES.map((l) => (
                            <li key={l.code} role="none" data-lang={l.code}>
                                <Link
                                    role="menuitem"
                                    href={switchHref(l, current, pathname)}
                                    onClick={() => setOpen(false)}
                                    aria-current={current?.code === l.code ? "true" : undefined}
                                    className={`flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-sm transition hover:bg-accent/10 ${current?.code === l.code ? "bg-accent/15 text-accent" : ""
                                        }`}
                                >
                                    <span lang={l.bcp47} className="native text-base">
                                        {l.nativeName}
                                    </span>
                                    <span className="text-muted">{l.name}</span>
                                </Link>
                            </li>
                        ))}
                        <li role="none" className="mt-1 border-t border-border pt-1">
                            <Link
                                role="menuitem"
                                href="/"
                                onClick={() => setOpen(false)}
                                className="block rounded-lg px-3 py-1.5 text-sm text-muted transition hover:bg-accent/10"
                            >
                                All languages
                            </Link>
                        </li>
                    </ul>
                </>
            )}
        </div>
    );
}
