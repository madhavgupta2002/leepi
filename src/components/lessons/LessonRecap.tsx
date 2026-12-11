"use client";

import type { Lesson } from "@/lib/lessons";
import { formatTimestamp, youtubeUrl } from "@/lib/lessons";
import { NativeText } from "@/components/NativeText";
import { SpeakButton } from "@/components/SpeakButton";

export function LessonRecap({ lesson }: { lesson: Lesson }) {
    if (lesson.sections.length === 0) return <ComingSoon />;
    return (
        <ol className="space-y-4">
            {lesson.sections.map((s, i) => (
                <li key={s.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="min-w-0 flex-1 font-bold">
                            <span className="mr-2 text-accent">{i + 1}.</span>
                            {s.title}
                        </h3>
                        <a
                            href={youtubeUrl(lesson.videoId, s.startSec)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 rounded-lg border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent/10"
                        >
                            ▶ Watch from {formatTimestamp(s.startSec)}
                        </a>
                    </div>

                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm marker:text-accent">
                        {s.recap.map((b, j) => (
                            <li key={j} className="wrap-break-word">
                                {b}
                            </li>
                        ))}
                    </ul>

                    {s.vocab.length > 0 && (
                        <div className="mt-4">
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                                Vocabulary ({s.vocab.length})
                            </h4>
                            <ul className="divide-y divide-border rounded-xl border border-border">
                                {s.vocab.map((v, j) => (
                                    <li key={j} className="flex items-start gap-3 p-3">
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                                <NativeText className="text-xl wrap-break-word">{v.native}</NativeText>
                                                <span className="text-sm text-amber-700 dark:text-amber-300">{v.roman}</span>
                                            </div>
                                            <p className="text-sm">{v.english}</p>
                                            {v.note && <p className="mt-0.5 text-xs text-muted">{v.note}</p>}
                                        </div>
                                        <SpeakButton text={v.native} size="sm" />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </li>
            ))}
        </ol>
    );
}

export function ComingSoon({ what = "recap" }: { what?: string }) {
    return (
        <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-muted">
            <div className="text-3xl" aria-hidden>
                🚧
            </div>
            <p className="mt-2 font-medium text-foreground">Coming soon</p>
            <p className="text-sm">The {what} for this lesson is still being prepared.</p>
        </div>
    );
}
