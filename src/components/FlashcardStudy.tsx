"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Card } from "@/lib/types";
import { useSettings } from "@/lib/romanization";
import { speak } from "@/lib/speech";
import { useLanguage } from "@/lib/language-context";
import { fullscreenSizeClass } from "@/lib/glyph";
import { NativeText } from "@/components/NativeText";
import { SpeakButton } from "@/components/SpeakButton";
import { useFitText } from "@/components/Flashcard";
import { ProgressBar } from "@/components/ProgressBar";
import { WordBreakdown } from "@/components/WordBreakdown";

/** Fullscreen, navigable flashcard study mode. */
export function FlashcardStudy({
    cards,
    startIndex = 0,
    onClose,
}: {
    cards: Card[];
    startIndex?: number;
    onClose: () => void;
}) {
    const { pickRoman, scheme, globalReveal, audio, autoSpeak, toggleAutoSpeak } = useSettings();
    const { language } = useLanguage();
    const [index, setIndex] = useState(startIndex);
    const [flipped, setFlipped] = useState(false);
    const [autoReveal, setAutoReveal] = useState(false);

    const total = cards.length;
    const card = cards[index];
    const nativeRef = useRef<HTMLDivElement>(null);
    const romanRef = useRef<HTMLDivElement>(null);
    useFitText(nativeRef, card?.native ?? "");
    useFitText(romanRef, `${card?.id}|${globalReveal || autoReveal || flipped}|${scheme}`, { minPx: 16, breakAtMin: true });

    // Auto-play the current card's pronunciation when it changes, if enabled.
    useEffect(() => {
        if (audio && autoSpeak && card) {
            speak(card.native, language);
        }
    }, [index, audio, autoSpeak, card, language]);

    const go = useCallback(
        (delta: number) => {
            setIndex((i) => Math.min(total - 1, Math.max(0, i + delta)));
            setFlipped(false);
        },
        [total],
    );

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
            } else if (e.key === " " || e.key === "Enter" || e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                setFlipped((f) => !f);
            } else if (e.key === "Escape") {
                onClose();
            }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [go, onClose]);

    if (!card) return null;
    const showRoman = globalReveal || autoReveal || flipped;
    const roman = pickRoman(card.roman);

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-background">
            {/* Top bar: one row from sm up; on phones the progress bar drops to its own row. */}
            <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2.5 sm:flex-nowrap sm:gap-3 sm:px-4 sm:py-3">
                <span className="whitespace-nowrap text-sm tabular-nums text-muted">
                    {index + 1} / {total}
                </span>
                <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:px-4">
                    <ProgressBar value={(index + 1) / total} />
                </div>
                <div className="ml-auto flex items-center gap-2 sm:ml-0">
                    <StudyToggle
                        on={autoReveal}
                        onClick={() => setAutoReveal((v) => !v)}
                        title="Keep answers visible on every card"
                        short="Reveal"
                        long="Auto-reveal"
                    />
                    <StudyToggle
                        on={autoSpeak}
                        onClick={toggleAutoSpeak}
                        title="Auto-play pronunciation when advancing to next card"
                        short="🔊 Auto"
                        long="🔊 Auto-play"
                    />
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="whitespace-nowrap rounded-lg border border-border px-2.5 py-1.5 text-sm font-medium hover:bg-accent/10 sm:px-3"
                    >
                        ✕<span className="hidden sm:inline"> Close</span>
                    </button>
                </div>
            </div>

            {/* Card */}
            <div className="flex flex-1 items-start justify-center overflow-y-auto p-4">
                <div className="w-full max-w-2xl">
                    <button
                        type="button"
                        onClick={() => setFlipped((f) => !f)}
                        className={`relative flex min-h-[40vh] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border px-4 py-14 text-center transition sm:px-8 ${flipped ? "border-accent/40 bg-accent-soft" : "border-border bg-card"
                            }`}
                    >
                        {card.category && (
                            <span className="absolute left-5 top-5 rounded-full bg-accent/15 px-3 py-1 text-xs font-medium capitalize text-accent">
                                {card.category}
                            </span>
                        )}
                        <div className="absolute right-5 top-5">
                            <SpeakButton text={card.native} />
                        </div>

                        <div
                            ref={nativeRef}
                            lang={language.bcp47}
                            className={`native no-word-split max-w-full px-2 leading-tight ${fullscreenSizeClass(card.native, language)}`}
                        >
                            {card.native}
                        </div>

                        {showRoman ? (
                            <div className="space-y-2">
                                <div ref={romanRef} className="max-w-full text-2xl font-semibold text-accent sm:text-3xl">
                                    {roman}
                                </div>
                                {card.english && <div className="text-lg font-medium wrap-break-word">{card.english}</div>}
                                {card.example && (
                                    <div className="mt-2 rounded-xl bg-card/70 px-4 py-2 text-sm wrap-break-word">
                                        <NativeText className="no-word-split text-lg">{card.example.native}</NativeText>{" "}
                                        <span className="text-muted">— {card.example.english}</span>
                                        <div className="text-amber-700 dark:text-amber-300">{pickRoman(card.example.roman)}</div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <span className="text-sm text-muted">
                                tap <span className="key-hint">or press space </span>to reveal
                            </span>
                        )}
                    </button>

                    {showRoman && <WordBreakdown text={card.native} className="mt-4" />}
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-2 border-t border-border px-3 py-3 sm:gap-3 sm:px-4 sm:py-4">
                <button
                    onClick={() => go(-1)}
                    disabled={index === 0}
                    className="rounded-xl border border-border px-5 py-3 text-lg font-medium transition hover:bg-accent/10 disabled:opacity-30"
                    aria-label="Previous card"
                >
                    ← Prev
                </button>
                <button
                    onClick={() => setFlipped((f) => !f)}
                    className="rounded-xl bg-accent px-6 py-3 font-medium text-white transition hover:opacity-90"
                >
                    Flip
                </button>
                <button
                    onClick={() => go(1)}
                    disabled={index >= total - 1}
                    className="rounded-xl border border-border px-5 py-3 text-lg font-medium transition hover:bg-accent/10 disabled:opacity-30"
                    aria-label="Next card"
                >
                    Next →
                </button>
            </div>
            <p className="key-hint pb-3 text-center text-xs text-muted">
                Arrow keys to navigate · Space to flip · Auto-reveal keeps answers shown · Esc to close
            </p>
        </div>
    );
}

function StudyToggle({
    on,
    onClick,
    title,
    short,
    long,
}: {
    on: boolean;
    onClick: () => void;
    title: string;
    short: string;
    long: string;
}) {
    return (
        <button
            onClick={onClick}
            aria-pressed={on}
            title={title}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2 py-1.5 text-sm font-medium transition sm:gap-2 sm:px-3 ${on ? "border-accent bg-accent text-white" : "border-border hover:bg-accent/10"
                }`}
        >
            <span className={`flex h-4 w-7 shrink-0 items-center rounded-full px-0.5 transition ${on ? "bg-white/30" : "bg-border"}`}>
                <span className={`h-3 w-3 rounded-full bg-current transition ${on ? "translate-x-3" : ""}`} />
            </span>
            <span className="sm:hidden">{short}</span>
            <span className="hidden sm:inline">{long}</span>
        </button>
    );
}
