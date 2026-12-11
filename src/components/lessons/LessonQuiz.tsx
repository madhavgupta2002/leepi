"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lesson, LessonOption, LessonQuestion } from "@/lib/lessons";
import { useLessonProgress } from "@/lib/lesson-progress";
import { useLessonText } from "@/lib/lesson-script";
import { NativeText } from "@/components/NativeText";
import { FitNativeText } from "@/components/Flashcard";
import { SpeakButton } from "@/components/SpeakButton";
import { ProgressBar } from "@/components/ProgressBar";
import { ComingSoon } from "@/components/lessons/LessonRecap";
import { ScriptToggle } from "@/components/lessons/ScriptToggle";
import { SolutionTable } from "@/components/lessons/SolutionTable";

const LETTERS = ["A", "B", "C", "D"];
const RANDOM_COUNT = 20;

type Scope = "all" | "random" | "section";

interface Run {
    id: number;
    label: string;
    questions: LessonQuestion[];
    /** Retry-wrong runs don't count towards the lesson's best score. */
    countsForBest: boolean;
}

interface Finished {
    run: Run;
    answers: (number | null)[];
}

function shuffled<T>(items: T[]): T[] {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export function LessonQuiz({ lesson }: { lesson: Lesson }) {
    const { state } = useLessonProgress();
    const { t } = useLessonText(lesson);
    const [scope, setScope] = useState<Scope>("all");
    const [sectionId, setSectionId] = useState(lesson.sections[0]?.id ?? "");
    const [run, setRun] = useState<Run | null>(null);
    const [finished, setFinished] = useState<Finished | null>(null);
    const [counter, setCounter] = useState(0);

    const start = useCallback(
        (questions: LessonQuestion[], label: string, countsForBest = true) => {
            if (questions.length === 0) return;
            setFinished(null);
            setCounter((c) => c + 1);
            setRun({ id: counter + 1, label, questions, countsForBest });
        },
        [counter],
    );

    if (lesson.questions.length === 0) return <ComingSoon what="quiz" />;

    if (run && finished) {
        return (
            <Results
                lesson={lesson}
                finished={finished}
                onRetryWrong={(qs) => start(qs, "Retry wrong answers", false)}
                onAgain={() => {
                    setRun(null);
                    setFinished(null);
                }}
            />
        );
    }

    if (run) {
        return (
            <QuizRun
                key={run.id}
                lesson={lesson}
                run={run}
                onFinish={(answers) => setFinished({ run, answers })}
                onQuit={() => setRun(null)}
            />
        );
    }

    const all = lesson.questions;
    const answered = all.filter((q) => state.q[q.id] !== undefined).length;
    const best = state.best[String(lesson.number)];
    const sectionQs = all.filter((q) => q.sectionId === sectionId);

    const go = () => {
        if (scope === "all") start(all, `All questions (${all.length})`);
        else if (scope === "random") start(shuffled(all).slice(0, RANDOM_COUNT), `Random ${Math.min(RANDOM_COUNT, all.length)}`);
        else {
            const sec = lesson.sections.find((s) => s.id === sectionId);
            start(sectionQs, `Section: ${sec?.title ?? sectionId}`);
        }
    };

    const wrongQs = all.filter((q) => state.q[q.id] === 0);

    return (
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
            <h3 className="text-lg font-bold">Practice this lesson</h3>
            <p className="mt-1 text-sm text-muted">
                {all.length} questions · {answered} answered
                {best ? ` · best ${best.correct}/${best.total} (${Math.round((best.correct / best.total) * 100)}%)` : ""}
            </p>

            <div className="mt-4 space-y-2">
                <ScopeOption checked={scope === "all"} onSelect={() => setScope("all")} title={`All questions (${all.length})`} />
                <ScopeOption
                    checked={scope === "random"}
                    onSelect={() => setScope("random")}
                    title={`Random ${Math.min(RANDOM_COUNT, all.length)}`}
                    hint="A fresh mix every time"
                />
                <ScopeOption checked={scope === "section"} onSelect={() => setScope("section")} title="One section">
                    <select
                        value={sectionId}
                        onChange={(e) => {
                            setSectionId(e.target.value);
                            setScope("section");
                        }}
                        className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                        aria-label="Section"
                    >
                        {lesson.sections.map((s, i) => (
                            <option key={s.id} value={s.id}>
                                {i + 1}. {t(s.title)} ({all.filter((q) => q.sectionId === s.id).length})
                            </option>
                        ))}
                    </select>
                </ScopeOption>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                <button
                    onClick={go}
                    disabled={scope === "section" && sectionQs.length === 0}
                    className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90 disabled:opacity-40"
                >
                    Start quiz
                </button>
                {wrongQs.length > 0 && (
                    <button
                        onClick={() => start(wrongQs, `Previously missed (${wrongQs.length})`, false)}
                        className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-accent/10"
                    >
                        Redo {wrongQs.length} missed
                    </button>
                )}
            </div>
        </div>
    );
}

function ScopeOption({
    checked,
    onSelect,
    title,
    hint,
    children,
}: {
    checked: boolean;
    onSelect: () => void;
    title: string;
    hint?: string;
    children?: React.ReactNode;
}) {
    return (
        <div
            onClick={onSelect}
            className={`cursor-pointer rounded-xl border p-3 transition ${checked ? "border-accent bg-accent/10" : "border-border hover:border-accent"}`}
        >
            <label className="flex cursor-pointer items-center gap-3">
                <input type="radio" checked={checked} onChange={onSelect} className="accent-accent" />
                <span className="font-medium">{title}</span>
                {hint && <span className="text-xs text-muted">{hint}</span>}
            </label>
            {children}
        </div>
    );
}

function Roman({ text, className = "" }: { text?: string | null; className?: string }) {
    if (!text) return null;
    return <span className={`text-sm text-amber-700 dark:text-amber-300 ${className}`}>{text}</span>;
}

function OptionText({ option, showScript, t }: { option: LessonOption; showScript: boolean; t: (s: string) => string }) {
    if (!option.roman) return <span className="min-w-0 flex-1 text-base font-medium wrap-break-word">{t(option.text)}</span>;
    if (!showScript) {
        return <span className="min-w-0 flex-1 text-lg font-semibold wrap-break-word">{option.roman}</span>;
    }
    return (
        <span className="min-w-0 flex-1">
            <FitNativeText as="div" className="text-2xl">{option.text}</FitNativeText>
            <Roman text={option.roman} className="block wrap-break-word" />
        </span>
    );
}

/** The Tamil prompt: roman only (large) when script is off; script + roman when on. */
function PromptNative({ native, roman, showScript, className = "" }: { native: string; roman?: string | null; showScript: boolean; className?: string }) {
    if (!showScript) {
        const text = roman ?? native;
        return <div className={`max-w-full text-2xl font-semibold wrap-break-word sm:text-3xl ${className}`}>{text}</div>;
    }
    return (
        <>
            <FitNativeText as="div" className={`max-w-full text-3xl sm:text-4xl ${className}`}>
                {native}
            </FitNativeText>
        </>
    );
}

function QuizRun({
    lesson,
    run,
    onFinish,
    onQuit,
}: {
    lesson: Lesson;
    run: Run;
    onFinish: (answers: (number | null)[]) => void;
    onQuit: () => void;
}) {
    const { recordAnswer, recordRun } = useLessonProgress();
    const { showScript, t } = useLessonText(lesson);
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>(() => run.questions.map(() => null));

    const { questions } = run;
    const total = questions.length;
    const q = questions[index];
    const chosen = answers[index];
    const answered = chosen !== null;
    const score = useMemo(() => questions.reduce((n, qq, i) => n + (answers[i] === qq.answer ? 1 : 0), 0), [questions, answers]);

    const choose = useCallback(
        (i: number) => {
            if (answers[index] !== null) return;
            setAnswers((prev) => prev.map((a, k) => (k === index ? i : a)));
            recordAnswer(q.id, i === q.answer);
        },
        [answers, index, q, recordAnswer],
    );

    const next = useCallback(() => {
        if (index + 1 < total) {
            setIndex(index + 1);
            return;
        }
        if (run.countsForBest) recordRun(lesson.number, score, total);
        onFinish(answers);
    }, [index, total, run.countsForBest, recordRun, lesson.number, score, onFinish, answers]);

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            const t = e.target as HTMLElement | null;
            if (t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
            const li = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
            if (li >= 0 && li < q.options.length) {
                e.preventDefault();
                choose(li);
            } else if (e.key === "Enter" && answered) {
                e.preventDefault();
                next();
            }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [q, choose, answered, next]);

    return (
        <div>
            <div className="mb-4">
                <div className="mb-1 flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="truncate">{t(run.label)}</span>
                    <span className="shrink-0">
                        Question {index + 1} / {total} · Score {score}
                    </span>
                </div>
                <ProgressBar value={(index + (answered ? 1 : 0)) / total} />
            </div>

            <div className="mb-3 flex items-center justify-between">
                <button onClick={onQuit} className="text-sm text-muted hover:text-foreground">
                    ← Quit
                </button>
                <ScriptToggle />
            </div>

            <div className="mb-4 rounded-2xl border border-border bg-card p-5 text-center">
                <p className="text-lg font-medium wrap-break-word">{t(q.prompt)}</p>
                {q.promptNative && (
                    <div className="mt-3 flex flex-col items-center gap-1">
                        <div className="flex items-center gap-2">
                            <PromptNative native={q.promptNative} roman={q.promptRoman} showScript={showScript} />
                            <SpeakButton text={q.promptNative.replace(/_+/g, " ")} size="sm" />
                        </div>
                        {showScript && <Roman text={q.promptRoman} className="wrap-break-word" />}
                    </div>
                )}
            </div>

            <div className="grid gap-2.5">
                {q.options.map((opt, i) => {
                    const isChosen = chosen === i;
                    const state = !answered ? "idle" : i === q.answer ? "correct" : isChosen ? "wrong" : "dim";
                    return (
                        <button
                            key={i}
                            onClick={() => choose(i)}
                            disabled={answered}
                            className={[
                                "flex items-center gap-3 rounded-xl border p-3 text-left transition",
                                state === "idle" && "border-border bg-card hover:border-accent hover:bg-accent/5",
                                state === "correct" && "border-green-500 bg-green-500/15 text-green-700 dark:text-green-300",
                                state === "wrong" && "border-red-500 bg-red-500/15 text-red-700 dark:text-red-300",
                                state === "dim" && "border-border bg-card opacity-50",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                        >
                            <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold ${state === "correct"
                                    ? "border-green-500 bg-green-500 text-white"
                                    : state === "wrong"
                                        ? "border-red-500 bg-red-500 text-white"
                                        : "border-border bg-background"
                                    }`}
                            >
                                {LETTERS[i]}
                            </span>
                            <OptionText option={opt} showScript={showScript} t={t} />
                            {answered && i === q.answer && <span aria-hidden>✓</span>}
                            {answered && isChosen && i !== q.answer && <span aria-hidden>✕</span>}
                        </button>
                    );
                })}
            </div>

            {answered && (
                <div className="mt-4 rounded-xl border border-border bg-card p-4 text-sm">
                    <p className={`mb-2 font-semibold ${chosen === q.answer ? "text-green-600" : "text-red-600"}`}>
                        {chosen === q.answer ? "Correct!" : "Not quite."}
                    </p>
                    <SolutionTable solution={q.solution} t={t} />
                </div>
            )}

            <button
                onClick={next}
                disabled={!answered}
                className="mt-4 w-full rounded-lg bg-accent px-4 py-2.5 font-medium text-white transition hover:opacity-90 disabled:opacity-40"
            >
                {index + 1 < total ? "Next question →" : "See results"}
            </button>
            <p className="mt-2 text-center text-xs text-muted">Press A–D to answer · Enter for next</p>
        </div>
    );
}

function Results({
    lesson,
    finished,
    onRetryWrong,
    onAgain,
}: {
    lesson: Lesson;
    finished: Finished;
    onRetryWrong: (qs: LessonQuestion[]) => void;
    onAgain: () => void;
}) {
    const { run, answers } = finished;
    const { showScript, t } = useLessonText(lesson);
    const total = run.questions.length;
    const wrong = run.questions.filter((q, i) => answers[i] !== q.answer);
    const score = total - wrong.length;
    const pct = total ? Math.round((score / total) * 100) : 0;

    const bySection = lesson.sections
        .map((s) => {
            const idx = run.questions.map((q, i) => (q.sectionId === s.id ? i : -1)).filter((i) => i >= 0);
            const ok = idx.filter((i) => answers[i] === run.questions[i].answer).length;
            return { id: s.id, title: s.title, total: idx.length, ok };
        })
        .filter((s) => s.total > 0);

    return (
        <div>
            <div className="rounded-2xl border border-border bg-card p-6 text-center">
                <div className="text-5xl">{pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "📚"}</div>
                <h3 className="mt-2 text-xl font-bold">Quiz complete!</h3>
                <p className="mt-1 text-sm text-muted">{t(run.label)}</p>
                <div className="my-3 text-4xl font-extrabold text-accent">
                    {score} / {total}
                </div>
                <ProgressBar value={total ? score / total : 0} className="mx-auto max-w-xs" />
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {wrong.length > 0 && (
                        <button
                            onClick={() => onRetryWrong(wrong)}
                            className="rounded-lg bg-accent px-4 py-2.5 font-medium text-white hover:opacity-90"
                        >
                            Retry wrong answers ({wrong.length})
                        </button>
                    )}
                    <button onClick={onAgain} className="rounded-lg border border-border px-4 py-2.5 font-medium hover:bg-accent/10">
                        New quiz
                    </button>
                </div>
            </div>

            <h4 className="mb-2 mt-6 font-bold">Score by section</h4>
            <ul className="space-y-2">
                {bySection.map((s) => (
                    <li key={s.id} className="rounded-xl border border-border bg-card p-3">
                        <div className="mb-1 flex justify-between gap-2 text-sm">
                            <span className="min-w-0 wrap-break-word">{t(s.title)}</span>
                            <span className="shrink-0 font-medium">
                                {s.ok} / {s.total}
                            </span>
                        </div>
                        <ProgressBar value={s.ok / s.total} />
                    </li>
                ))}
            </ul>

            {wrong.length > 0 && (
                <>
                    <h4 className="mb-2 mt-6 font-bold">Missed questions</h4>
                    <ol className="space-y-3">
                        {run.questions.map((q, i) => {
                            if (answers[i] === q.answer) return null;
                            return (
                                <li key={q.id} className="rounded-xl border border-border bg-card p-4 text-sm">
                                    <p className="font-medium wrap-break-word">{t(q.prompt)}</p>
                                    {q.promptNative && (
                                        <div className="mt-1">
                                            {showScript ? (
                                                <NativeText as="p" className="no-word-split text-xl">
                                                    {q.promptNative}
                                                </NativeText>
                                            ) : (
                                                <p className="text-lg font-semibold">{q.promptRoman ?? t(q.promptNative)}</p>
                                            )}
                                            {showScript && <Roman text={q.promptRoman} />}
                                        </div>
                                    )}
                                    <div className="mt-2">
                                        <SolutionTable solution={q.solution} t={t} />
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </>
            )}
        </div>
    );
}
