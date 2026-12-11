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
              { href: `${base}/progress`, label: "Progress" },
          ]
        : [{ href: "/about", label: "About" }];

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header
            className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur"
            data-lang={language?.code ?? "te"}
        >
            <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3 sm:gap-3">
                <Link href={language ? base : "/"} className="flex items-center gap-2 font-bold" title="Leepi home">
                    <span lang={language?.bcp47 ?? "te-IN"} className="native text-2xl text-accent" aria-hidden>
                        {language ? logoGlyph(language) : "లి"}
                    </span>
                    <span className="hidden sm:inline">Leepi</span>
                </Link>

                <LanguageSwitcher current={language} pathname={pathname} />

                <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
                    {links.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition ${isActive(l.href) ? "bg-accent/15 text-accent" : "hover:bg-accent/10"
                                }`}
                        >
                            {l.label}
                        </Link>
                    ))}
                </nav>

                <RomajiToggle />
                <SettingsPanel />
            </div>
        </header>
    );
}
