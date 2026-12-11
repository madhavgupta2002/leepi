"use client";

import { useMemo, useState } from "react";
import type { Lesson, LessonVocab } from "@/lib/lessons";
import { formatTimestamp, youtubeUrl } from "@/lib/lessons";
import { useLessonText } from "@/lib/lesson-script";
import { recapRows } from "@/lib/lesson-text";
import { NativeText } from "@/components/NativeText";
import { SpeakButton } from "@/components/SpeakButton";

const TH = "px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted";

export function LessonRecap({ lesson }: { lesson: Lesson }) {
    const { showScript, t } = useLessonText(lesson);
    if (lesson.sections.length === 0) return <ComingSoon />;
    return (
        <div className="space-y-4">
            <ol className="space-y-4">
                {lesson.sections.map((s, i) => {
                    const { rows, headers } = recapRows(s.recap);
                    return (
                        <li key={s.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                            <h3 className="font-bold wrap-break-word">
                                <span className="mr-1.5 text-accent">{i + 1}.</span>
                                {t(s.title)}
                                <span className="font-normal text-muted"> · </span>
                                <a
                                    href={youtubeUrl(lesson.videoId, s.startSec)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="whitespace-nowrap text-sm font-medium text-accent hover:underline"
                                >
                                    ▶ watch from {formatTimestamp(s.startSec)}
                                </a>
                            </h3>

                            {rows.length > 0 && (
                                <div className="mt-3 overflow-x-auto rounded-xl border border-border">
                                    <table className="w-full table-fixed border-collapse text-sm">
                                        {headers && (
                                            <thead className="bg-accent/5">
                                                <tr>
                                                    <th scope="col" className={`${TH} w-[45%]`}>
                                                        {headers[0]}
                                                    </th>
                                                    <th scope="col" className={TH}>
                                                        {headers[1]}
                                                    </th>
                                                </tr>
                                            </thead>
                                        )}
                                        <tbody className="divide-y divide-border">
                                            {rows.map((r, j) =>
                                                r.right === null ? (
                                                    <tr key={j}>
                                                        <td colSpan={2} className="px-3 py-2 align-top wrap-break-word">
                                                            {t(r.left)}
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    <tr key={j} className="align-top">
                                                        <td className="px-3 py-2 font-medium wrap-break-word">{t(r.left)}</td>
                                                        <td className="px-3 py-2 wrap-break-word">{t(r.right)}</td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {s.vocab.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                                        Vocabulary ({s.vocab.length})
                                    </h4>
                                    <VocabTable vocab={s.vocab} showScript={showScript} t={t} />
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>
            <AllVocabulary lesson={lesson} showScript={showScript} t={t} />
        </div>
    );
}

function VocabTable({
    vocab,
    showScript,
    t,
}: {
    vocab: LessonVocab[];
    showScript: boolean;
    t: (s: string) => string;
}) {
    return (
        <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full table-fixed border-collapse text-sm">
                <thead className="bg-accent/5">
                    <tr>
                        {showScript && (
                            <th scope="col" className={`${TH} w-[22%]`}>
                                Tamil
                            </th>
                        )}
                        <th scope="col" className={`${TH} ${showScript ? "w-[26%]" : "w-[40%]"} sm:w-[30%]`}>
                            Spoken
                        </th>
                        <th scope="col" className={TH}>
                            Meaning
                        </th>
                        <th scope="col" className={`${TH} hidden w-[30%] sm:table-cell`}>
                            Note
                        </th>
                        <th scope="col" className="w-11 px-1 py-2">
                            <span className="sr-only">Audio</span>
                            <span aria-hidden className="block text-center text-xs">
                                🔊
                            </span>
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {vocab.map((v, j) => (
                        <VocabRow key={j} v={v} showScript={showScript} t={t} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function VocabRow({ v, showScript, t }: { v: LessonVocab; showScript: boolean; t: (s: string) => string }) {
    const note = v.note ? t(v.note) : "";
    return (
        <tr className="align-top">
            {showScript && (
                <td className="px-3 py-2">
                    <NativeText className="text-xl wrap-break-word">{v.native}</NativeText>
                </td>
            )}
            <td className="px-3 py-2 text-base font-semibold wrap-break-word text-amber-700 dark:text-amber-300">{v.roman}</td>
            <td className="px-3 py-2 wrap-break-word">
                {t(v.english)}
                {note && <span className="mt-0.5 block text-xs text-muted sm:hidden">{note}</span>}
            </td>
            <td className="hidden px-3 py-2 text-xs text-muted wrap-break-word sm:table-cell">{note}</td>
            <td className="px-1 py-1.5 text-center">
                <SpeakButton text={v.native} size="sm" />
            </td>
        </tr>
    );
}

/** Lesson-wide, searchable vocabulary table (collapsed by default). */
function AllVocabulary({ lesson, showScript, t }: { lesson: Lesson; showScript: boolean; t: (s: string) => string }) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const all = useMemo(() => lesson.sections.flatMap((s) => s.vocab), [lesson]);
    const shown = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return all;
        return all.filter((v) => `${v.roman} ${v.english} ${v.note ?? ""}`.toLowerCase().includes(q) || v.native.includes(query.trim()));
    }, [all, query]);
    if (all.length === 0) return null;
    return (
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-2 text-left font-bold"
            >
                <span>All vocabulary ({all.length})</span>
                <span aria-hidden className="text-muted">
                    {open ? "▲" : "▼"}
                </span>
            </button>
            {open && (
                <div className="mt-3">
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search words or meanings"
                        aria-label="Search vocabulary"
                        className="mb-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    />
                    {shown.length === 0 ? (
                        <p className="py-4 text-center text-sm text-muted">No matches.</p>
                    ) : (
                        <VocabTable vocab={shown} showScript={showScript} t={t} />
                    )}
                </div>
            )}
        </section>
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
