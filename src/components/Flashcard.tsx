"use client";

import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { Card } from "@/lib/types";
import { Romanized, useSettings } from "@/lib/romanization";
import { SpeakButton } from "@/components/SpeakButton";
import { NativeText } from "@/components/NativeText";
import { useLanguage } from "@/lib/language-context";
import { cardSizeClass } from "@/lib/glyph";

/**
 * Shrinks the font of `ref`'s element (starting from its CSS size) until no
 * word overflows its width and, if `maxHeight` is given, the text fits that
 * height. Words are never broken (see `.no-word-split`), so this is what keeps
 * long words inside a card. Re-fits when the container resizes or web fonts
 * finish loading.
 */
export function useFitText(
    ref: RefObject<HTMLElement | null>,
    key: string,
    {
        minPx = 14,
        maxHeight,
        breakAtMin = false,
    }: {
        minPx?: number;
        /** Height budget for the element, given the element. */
        maxHeight?: (el: HTMLElement) => number;
        /** Let words wrap anywhere if they still overflow at `minPx` (romanization only, never native text). */
        breakAtMin?: boolean;
    } = {},
) {
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        let lastWidth = -1;
        const fits = () =>
            el.scrollWidth <= el.clientWidth + 1 && (!maxHeight || el.offsetHeight <= maxHeight(el) + 1);
        const fit = () => {
            el.style.fontSize = "";
            el.style.overflowWrap = "";
            let size = parseFloat(getComputedStyle(el).fontSize);
            while (size > minPx && !fits()) {
                size = Math.max(minPx, Math.floor(size * 0.92));
                el.style.fontSize = `${size}px`;
            }
            if (breakAtMin && !fits()) el.style.overflowWrap = "anywhere";
        };
        fit();
        const container = el.parentElement ?? el;
        const ro = new ResizeObserver(() => {
            const w = container.clientWidth;
            if (w !== lastWidth) {
                lastWidth = w;
                fit();
            }
        });
        ro.observe(container);
        const fonts = typeof document !== "undefined" ? document.fonts : undefined;
        let alive = true;
        fonts?.ready.then(() => alive && fit());
        fonts?.addEventListener?.("loadingdone", fit);
        return () => {
            alive = false;
            ro.disconnect();
            fonts?.removeEventListener?.("loadingdone", fit);
        };
        // `key` stands for everything that changes the text.
    }, [ref, key, minPx, maxHeight, breakAtMin]);
}

/** Native-script text that shrinks to fit its container instead of splitting words. */
export function FitNativeText({
    as: Tag = "span",
    className = "",
    children,
}: {
    as?: "span" | "div" | "p";
    className?: string;
    children: string;
}) {
    const { language } = useLanguage();
    const ref = useRef<HTMLElement>(null);
    useFitText(ref, children, { minPx: 16 });
    return (
        <Tag ref={ref as never} lang={language.bcp47} className={`native no-word-split ${className}`}>
            {children}
        </Tag>
    );
}

/** Room for the native word on the card front: the face minus padding, the corner controls and the romanization line. */
function frontTextBudget(el: HTMLElement): number {
    const face = el.parentElement;
    if (!face) return Infinity;
    const roman = face.querySelector<HTMLElement>("[data-card-roman]");
    return face.clientHeight - 60 - (roman ? roman.offsetHeight + 8 : 0);
}

export function Flashcard({ card, masteryLevel }: { card: Card; masteryLevel?: number }) {
    const [flipped, setFlipped] = useState(false);
    const { pickRoman, globalReveal } = useSettings();
    const { language } = useLanguage();
    const nativeRef = useRef<HTMLDivElement>(null);
    const romanRef = useRef<HTMLDivElement>(null);
    const roman = pickRoman(card.roman);
    useFitText(nativeRef, `${card.native}|${globalReveal ? roman : ""}`, { maxHeight: frontTextBudget });
    useFitText(romanRef, roman, { minPx: 16, breakAtMin: true });

    return (
        <div className="[perspective:1200px]">
            <div
                role="button"
                tabIndex={0}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setFlipped((f) => !f);
                    }
                }}
                className={`flip relative h-44 w-full cursor-pointer select-none rounded-2xl ${flipped ? "flipped" : ""}`}
            >
                {/* Front */}
                <div className="flip-face absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
                    {typeof masteryLevel === "number" && <MasteryDots level={masteryLevel} />}
                    <div
                        ref={nativeRef}
                        lang={language.bcp47}
                        className={`native no-word-split w-full px-0.5 text-center leading-tight sm:px-2 ${cardSizeClass(card.native, language)}`}
                    >
                        {card.native}
                    </div>
                    {globalReveal && (
                        <div data-card-roman className="max-w-full text-sm wrap-anywhere text-amber-700 dark:text-amber-300">
                            {roman}
                        </div>
                    )}
                    <div className="absolute bottom-2 right-2">
                        <SpeakButton text={card.native} size="sm" />
                    </div>
                    <span className="absolute bottom-2 left-3 text-[10px] uppercase tracking-wide text-muted">
                        tap to flip
                    </span>
                </div>

                {/* Back */}
                <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-accent/40 bg-accent-soft p-3 text-center sm:p-4">
                    <div
                        ref={romanRef}
                        className="w-full text-2xl font-semibold leading-tight text-accent"
                    >
                        {roman}
                    </div>
                    {card.english && <div className="max-w-full text-sm font-medium wrap-break-word">{card.english}</div>}
                    {card.example && (
                        <div className="mt-1 max-w-full rounded-lg bg-card/70 px-3 py-1.5 text-xs wrap-break-word">
                            <NativeText className="no-word-split text-base">{card.example.native}</NativeText>{" "}
                            <span className="text-muted">— {card.example.english}</span>
                            <div className="mt-0.5">
                                <Romanized roman={card.example.roman} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function MasteryDots({ level }: { level: number }) {
    return (
        <div className="absolute left-2 top-2 flex gap-0.5" title={`Mastery ${level}/5`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full ${i < level ? "bg-accent" : "bg-border"}`}
                />
            ))}
        </div>
    );
}
