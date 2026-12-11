"use client";

import Link from "next/link";
import { useProgress, masteryFraction, masteredCount } from "@/lib/progress";
import { useLanguage } from "@/lib/language-context";
import { ProgressBar } from "@/components/ProgressBar";
import { NativeText } from "@/components/NativeText";

export interface HomeSection {
    href: string;
    glyph: string;
    glyphIsNative: boolean;
    title: string;
    blurb: string;
    /** Item ids counted towards this section's mastery (computed on the server). */
    ids: string[];
}

export function HomeDashboard({ sections, lessonsHref }: { sections: HomeSection[]; lessonsHref?: string }) {
    const { state, hydrated } = useProgress();
    const { language } = useLanguage();
    const base = `/${language.code}`;

    return (
        <div className="space-y-8">
            <section className="rounded-3xl border border-border bg-gradient-to-br from-accent/10 to-transparent p-6 sm:p-8">
                <NativeText as="p" className="text-sm font-medium text-accent">
                    {language.nativeName}
                </NativeText>
                <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">Learn to read {language.name}</h1>
                <p className="mt-2 max-w-xl text-muted">
                    Master the script step by step — from letters to words
                    {language.hasSentences ? " to sentences" : ""} — with flashcards, smart quizzes, audio
                    and progress that saves in your browser.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={`${base}/alphabet`} className="rounded-lg bg-accent px-4 py-2.5 font-medium text-white hover:opacity-90">
                        Start with the alphabet
                    </Link>
                    <Link href={`${base}/progress`} className="rounded-lg border border-border px-4 py-2.5 font-medium hover:bg-accent/10">
                        View progress
                    </Link>
                </div>
                {hydrated && state.streak.current > 0 && (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-sm">
                        🔥 <strong>{state.streak.current}-day</strong> streak — keep it up!
                    </p>
                )}
            </section>

            {lessonsHref && (
                <Link
                    href={lessonsHref}
                    className="flex items-center gap-4 rounded-2xl border border-accent bg-accent/10 p-5 transition hover:shadow-md"
                >
                    <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-xl text-white">
                        ▶
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block font-bold">Video lessons</span>
                        <span className="block text-sm text-muted">
                            10 spoken-Tamil lessons with recaps, vocabulary and ~100 practice questions each.
                        </span>
                    </span>
                    <span aria-hidden className="text-accent">→</span>
                </Link>
            )}

            <section className={`grid gap-4 ${sections.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {sections.map((s, i) => {
                    const frac = hydrated ? masteryFraction(state, s.ids) : 0;
                    const mastered = hydrated ? masteredCount(state, s.ids) : 0;
                    return (
                        <Link
                            key={s.href}
                            href={s.href}
                            className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-accent hover:shadow-md"
                        >
                            <div className="flex items-center gap-3">
                                {s.glyphIsNative ? (
                                    <NativeText className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-xl text-accent">
                                        {s.glyph}
                                    </NativeText>
                                ) : (
                                    <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-xl">
                                        {s.glyph}
                                    </span>
                                )}
                                <div>
                                    <span className="text-xs text-muted">Step {i + 1}</span>
                                    <h2 className="font-bold">{s.title}</h2>
                                </div>
                            </div>
                            <p className="mt-2 flex-1 text-sm text-muted">{s.blurb}</p>
                            <div className="mt-3">
                                <ProgressBar value={frac} />
                                <p className="mt-1 text-xs text-muted">
                                    {s.ids.length === 0 ? "Coming soon" : `${mastered} / ${s.ids.length} mastered`}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </section>

            <section className="rounded-2xl border border-border bg-card p-5">
                <h2 className="font-bold">How it works</h2>
                <ul className="mt-2 grid gap-2 text-sm text-muted sm:grid-cols-2">
                    <li>📇 Flip flashcards to learn each letter{language.hasSentences ? ", word and sentence" : " and word"}.</li>
                    <li>🧠 Take quizzes that ask {language.name} → romanized and the reverse.</li>
                    <li>👁 Romanization is hidden by default — tap “show romanization” to peek.</li>
                    <li>🔊 Hear pronunciation with your device&apos;s {language.name} voice (or an online voice).</li>
                    <li>🎯 Choose how many questions you want — quizzes are deterministic.</li>
                    <li>💾 Your mastery, scores and streak are saved locally, per language.</li>
                </ul>
            </section>
        </div>
    );
}
