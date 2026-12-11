"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { SettingsPanel } from "@/components/SettingsPanel";
import { RomajiToggle } from "@/components/RomajiToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getLanguage, logoGlyph } from "@/lib/languages";

export function AppNav() {
    const pathname = usePathname();
    const params = useParams<{ lang?: string }>();
    const language = params?.lang ? getLanguage(params.lang) : undefined;

    const base = language ? `/${language.code}` : "";
    const links = language
        ? [
              { href: `${base}/alphabet`, label: "Alphabet" },
              { href: `${base}/words`, label: "Words" },
              ...(language.hasSentences ? [{ href: `${base}/sentences`, label: "Sentences" }] : []),
              ...(language.code === "ta" ? [{ href: `${base}/lessons`, label: "Video lessons" }] : []),
              { href: `${base}/progress`, label: "Progress" },
          ]
        : [{ href: "/about", label: "About" }];

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header
            className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur"
            data-lang={language?.code ?? "te"}
        >
            {/* Phones: logo, language and the two toggles on the first row, the
                section links as a full-width second row. From sm up: one row. */}
            <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-2.5 sm:flex-nowrap sm:gap-3 sm:py-3">
                <Link href={language ? base : "/"} className="flex shrink-0 items-center gap-2 font-bold" title="Leepi home">
                    <span lang={language?.bcp47 ?? "te-IN"} className="native text-2xl text-accent" aria-hidden>
                        {language ? logoGlyph(language) : "లి"}
                    </span>
                    <span className="hidden sm:inline">Leepi</span>
                </Link>

                <LanguageSwitcher current={language} pathname={pathname} />

                <nav
                    aria-label="Sections"
                    className={`flex items-center gap-1 ${language ? "order-last w-full sm:order-none sm:w-auto sm:flex-1" : "flex-1"}`}
                >
                    {links.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            aria-current={isActive(l.href) ? "page" : undefined}
                            className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-center text-sm font-medium transition sm:px-3 ${language ? "flex-1 sm:flex-none" : ""} ${isActive(l.href) ? "bg-accent/15 text-accent" : "hover:bg-accent/10"
                                }`}
                        >
                            {l.label}
                        </Link>
                    ))}
                </nav>

                <div className="ml-auto flex shrink-0 items-center gap-2 sm:ml-0">
                    <RomajiToggle />
                    <SettingsPanel />
                </div>
            </div>
        </header>
    );
}
