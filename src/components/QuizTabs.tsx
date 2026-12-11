"use client";

import { useState } from "react";
import type { Card, CuratedQuiz, QuizMode, Section } from "@/lib/types";
import type { CorpusSource } from "@/lib/corpus-data";
import { QuizSetup } from "@/components/QuizSetup";
import { CuratedQuizList } from "@/components/CuratedQuizList";

export function QuizTabs({
    pool,
    poolSource,
    section,
    curated,
    availableModes = [],
    setupTitle = "Practice",
    generated,
}: {
    /** Answer pool for the generic QuizSetup (omit when `generated` is given). */
    pool?: Card[];
    /** Static asset with the full answer pool, fetched on mount (instead of `pool`). */
    poolSource?: CorpusSource;
    section: Section;
    /** Hand-authored quizzes for this language + section (passed from the server page). */
    curated: CuratedQuiz[];
    availableModes?: QuizMode[];
    setupTitle?: string;
    /** Optional custom "Practice quiz" setup. Falls back to the generic QuizSetup. */
    generated?: React.ReactNode;
}) {
    const [tab, setTab] = useState<"generated" | "curated">("generated");
    const practice = generated ?? (
        <QuizSetup pool={pool} source={poolSource} section={section} availableModes={availableModes} title={setupTitle} />
    );

    // Curated reading challenges only exist for some languages; skip the tabs otherwise.
    if (curated.length === 0) return <>{practice}</>;

    return (
        <div>
            <div className="mb-5 inline-flex rounded-lg border border-border p-1">
                <TabButton active={tab === "generated"} onClick={() => setTab("generated")}>
                    Practice quiz
                </TabButton>
                <TabButton active={tab === "curated"} onClick={() => setTab("curated")}>
                    Reading challenges ({curated.reduce((n, q) => n + q.questions.length, 0)})
                </TabButton>
            </div>

            {tab === "generated" ? practice : <CuratedQuizList quizzes={curated} section={section} />}
        </div>
    );
}

function TabButton({
    active,
    onClick,
    children,
}: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            onClick={onClick}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${active ? "bg-accent text-white" : "hover:bg-accent/10"
                }`}
        >
            {children}
        </button>
    );
}
