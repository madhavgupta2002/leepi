"use client";

import { useState } from "react";
import type { Lesson } from "@/lib/lessons";
import { formatMinutes } from "@/lib/lessons";
import { VideoEmbed } from "@/components/lessons/VideoEmbed";
import { LessonRecap } from "@/components/lessons/LessonRecap";
import { LessonQuiz } from "@/components/lessons/LessonQuiz";
import { ScriptToggle } from "@/components/lessons/ScriptToggle";
import { useLessonText } from "@/lib/lesson-script";

export function LessonView({ lesson }: { lesson: Lesson }) {
    const [tab, setTab] = useState<"recap" | "quiz">("recap");
    const { t } = useLessonText(lesson);
    return (
        <div className="space-y-6">
            <VideoEmbed videoId={lesson.videoId} title={lesson.title} />
            <div>
                <p className="text-sm text-muted">
                    {formatMinutes(lesson.durationSec)} · {lesson.sections.length} sections · {lesson.questions.length} questions
                </p>
                {lesson.summary && <p className="mt-2">{t(lesson.summary)}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-lg border border-border p-1">
                    <TabButton active={tab === "recap"} onClick={() => setTab("recap")}>
                        Recap
                    </TabButton>
                    <TabButton active={tab === "quiz"} onClick={() => setTab("quiz")}>
                        Quiz
                    </TabButton>
                </div>
                <ScriptToggle />
            </div>

            {tab === "recap" ? (
                <div>
                    <LessonRecap lesson={lesson} />
                    {lesson.questions.length > 0 && (
                        <button
                            onClick={() => setTab("quiz")}
                            className="mt-5 w-full rounded-lg bg-accent px-4 py-2.5 font-medium text-white hover:opacity-90"
                        >
                            Practice this lesson →
                        </button>
                    )}
                </div>
            ) : (
                <LessonQuiz lesson={lesson} />
            )}
        </div>
    );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            onClick={onClick}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${active ? "bg-accent text-white" : "hover:bg-accent/10"}`}
        >
            {children}
        </button>
    );
}
