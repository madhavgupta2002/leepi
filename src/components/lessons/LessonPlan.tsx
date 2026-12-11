"use client";

import Link from "next/link";
import type { LessonSummary } from "@/lib/lessons";
import { formatMinutes } from "@/lib/lessons";
import { useLessonProgress } from "@/lib/lesson-progress";

const TH = "px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted";

export function LessonPlan({ lessons, base }: { lessons: LessonSummary[]; base: string }) {
    const { state } = useLessonProgress();
    return (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full border-collapse text-sm">
                <thead className="bg-accent/5">
                    <tr>
                        <th scope="col" className={`${TH} w-10`}>
                            #
                        </th>
                        <th scope="col" className={TH}>
                            Lesson
                        </th>
                        <th scope="col" className={`${TH} hidden sm:table-cell`}>
                            Length
                        </th>
                        <th scope="col" className={`${TH} hidden text-right sm:table-cell`}>
                            Sections
                        </th>
                        <th scope="col" className={`${TH} hidden text-right sm:table-cell`}>
                            Questions
                        </th>
                        <th scope="col" className={TH}>
                            Best score
                        </th>
                        <th scope="col" className="px-3 py-2">
                            <span className="sr-only">Action</span>
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {lessons.map((l) => {
                        const answered = l.questionIds.filter((id) => state.q[id] !== undefined).length;
                        const best = state.best[String(l.number)];
                        const ready = l.questionCount > 0;
                        const label = !ready ? "Open" : answered === 0 ? "Start" : "Continue";
                        return (
                            <tr key={l.number} className="align-top">
                                <td className="px-3 py-3 font-bold text-accent">{l.number}</td>
                                <td className="px-3 py-3">
                                    <Link href={`${base}/lessons/${l.number}`} className="font-semibold wrap-break-word hover:text-accent">
                                        {l.title}
                                    </Link>
                                    <p className="mt-0.5 text-xs text-muted sm:hidden">
                                        {formatMinutes(l.durationSec)}
                                        {ready ? ` · ${l.sectionCount} sections · ${l.questionCount} questions` : " · Coming soon"}
                                    </p>
                                </td>
                                <td className="hidden whitespace-nowrap px-3 py-3 sm:table-cell">{formatMinutes(l.durationSec)}</td>
                                <td className="hidden px-3 py-3 text-right sm:table-cell">{ready ? l.sectionCount : "—"}</td>
                                <td className="hidden px-3 py-3 text-right sm:table-cell">{ready ? l.questionCount : "Coming soon"}</td>
                                <td className="whitespace-nowrap px-3 py-3">
                                    {best ? (
                                        <>
                                            <span className="font-semibold">{Math.round((best.correct / best.total) * 100)}%</span>
                                            <span className="block text-xs text-muted">
                                                {best.correct}/{best.total}
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="text-muted">—</span>
                                            {ready && answered > 0 && (
                                                <span className="block text-xs text-muted">
                                                    {answered}/{l.questionCount} answered
                                                </span>
                                            )}
                                        </>
                                    )}
                                </td>
                                <td className="px-3 py-3 text-right">
                                    <Link
                                        href={`${base}/lessons/${l.number}`}
                                        className="inline-block rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
                                    >
                                        {label}
                                    </Link>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
