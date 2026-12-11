"use client";

import Link from "next/link";
import type { LessonSummary } from "@/lib/lessons";
import { formatMinutes } from "@/lib/lessons";
import { useLessonProgress } from "@/lib/lesson-progress";
import { ProgressBar } from "@/components/ProgressBar";

export function LessonPlan({ lessons, base }: { lessons: LessonSummary[]; base: string }) {
    const { state } = useLessonProgress();
    return (
        <ol className="space-y-3">
            {lessons.map((l) => {
                const answered = l.questionIds.filter((id) => state.q[id] !== undefined).length;
                const best = state.best[String(l.number)];
                const ready = l.questionCount > 0;
                const label = !ready ? "Open" : answered === 0 ? "Start" : "Continue";
                return (
                    <li key={l.number} className="rounded-2xl border border-border bg-card p-4">
                        <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 font-bold text-accent">
                                {l.number}
                            </span>
                            <div className="min-w-0 flex-1">
                                <h2 className="font-bold wrap-break-word">{l.title}</h2>
                                <p className="mt-0.5 text-xs text-muted">
                                    ▶ {formatMinutes(l.durationSec)}
                                    {ready ? ` · ${l.sectionCount} sections · ${l.questionCount} questions` : " · Coming soon"}
                                </p>
                            </div>
                        </div>
                        {ready && (
                            <div className="mt-3">
                                <ProgressBar value={answered / l.questionCount} />
                                <p className="mt-1 text-xs text-muted">
                                    {answered} / {l.questionCount} answered
                                    {best ? ` · best ${Math.round((best.correct / best.total) * 100)}% (${best.correct}/${best.total})` : ""}
                                </p>
                            </div>
                        )}
                        <Link
                            href={`${base}/lessons/${l.number}`}
                            className="mt-3 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                        >
                            {label}
                        </Link>
                    </li>
                );
            })}
        </ol>
    );
}
