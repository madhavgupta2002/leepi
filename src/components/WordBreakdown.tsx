"use client";

import { breakdownByWords, type Akshara, type Segment, type SegmentKind } from "@/lib/breakdown";
import { useLanguage } from "@/lib/language-context";
import { useSettings } from "@/lib/romanization";
import { NativeText } from "@/components/NativeText";

const KIND_COLOR: Record<SegmentKind, string> = {
    consonant: "text-violet-500 dark:text-violet-400",
    vowel: "text-sky-500 dark:text-sky-400",
    matra: "text-sky-500 dark:text-sky-400",
    halant: "text-rose-500 dark:text-rose-400",
    anusvara: "text-amber-600 dark:text-amber-400",
    visarga: "text-amber-600 dark:text-amber-400",
    candrabindu: "text-amber-600 dark:text-amber-400",
    nukta: "text-rose-500 dark:text-rose-400",
    chillu: "text-violet-500 dark:text-violet-400",
    special: "text-amber-600 dark:text-amber-400",
    punctuation: "text-muted",
    digit: "text-muted",
    joiner: "text-muted",
    other: "text-muted",
};

/**
 * Per-character "Character Breakdown" of a word or sentence in the current
 * language. Each word is split into aksharas (syllable blocks) and then into
 * the individual characters that make them up. Romanization respects the
 * current scheme.
 */
export function WordBreakdown({
    text,
    title = "Character Breakdown",
    className = "",
}: {
    text: string;
    title?: string;
    className?: string;
}) {
    const { scheme } = useSettings();
    const { language, alphabet } = useLanguage();
    const groups = breakdownByWords(text, language, alphabet);
    const totalSegments = groups.reduce((n, g) => n + g.segments.length, 0);
    if (totalSegments < 2) return null;

    const pick = (s: { iso: string; phonetic: string }) => (scheme === "iso" ? s.iso : s.phonetic);
    const formula = (aksharas: Akshara[]) =>
        aksharas
            .map((a) => pick(a))
            .filter(Boolean)
            .join(" + ");
    const multiWord = groups.length > 1;

    const renderSegments = (segments: Segment[]) => (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {segments.map((s, i) => (
                <div
                    key={i}
                    className="flex flex-col items-center rounded-xl border border-border bg-background p-3 text-center"
                >
                    <NativeText className="text-3xl leading-tight">{s.char}</NativeText>
                    <span className={`mt-1 text-sm font-semibold ${KIND_COLOR[s.kind]}`}>
                        {s.silent ? "(silent)" : pick(s)}
                    </span>
                    {s.description && (
                        <span className="mt-1 text-[11px] leading-snug text-muted">{s.description}</span>
                    )}
                </div>
            ))}
        </div>
    );

    const renderAksharas = (aksharas: Akshara[]) =>
        aksharas.length > 1 && (
            <div className="mb-2 flex flex-wrap items-end justify-center gap-1.5" aria-label="Syllable blocks">
                {aksharas.map((a, i) => (
                    <span key={i} className="flex flex-col items-center rounded-lg bg-accent/10 px-2.5 py-1">
                        <NativeText className="text-xl leading-tight">{a.text}</NativeText>
                        <span className="text-xs font-semibold text-accent">{pick(a)}</span>
                    </span>
                ))}
            </div>
        );

    return (
        <div className={`rounded-2xl border border-border bg-card p-4 ${className}`}>
            <h3 className="mb-3 text-center text-sm font-bold uppercase tracking-wide">{title}</h3>

            <div className="space-y-4">
                {groups.map((group, gi) => (
                    <div
                        key={gi}
                        className={multiWord ? "rounded-xl border border-border bg-background/40 p-3" : ""}
                    >
                        {multiWord && (
                            <div className="mb-2 flex items-baseline justify-center gap-2">
                                <NativeText className="text-xl">{group.word}</NativeText>
                                <span className="text-sm font-semibold text-accent">{formula(group.aksharas)}</span>
                            </div>
                        )}
                        {renderAksharas(group.aksharas)}
                        {renderSegments(group.segments)}
                    </div>
                ))}
            </div>

            <div className="mt-3 rounded-lg bg-green-600/90 px-4 py-2 text-center font-semibold text-white">
                {groups.map((g) => formula(g.aksharas)).join("   •   ")}
            </div>
        </div>
    );
}
