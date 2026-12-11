import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LessonPlan } from "@/components/lessons/LessonPlan";
import { getLessonSummaries } from "@/lib/lessons";
import { lessonsLangParams, resolveLessonLang } from "@/lib/lesson-route";
import type { LangParams } from "@/lib/route-lang";

export const dynamicParams = false;
export const generateStaticParams = lessonsLangParams;

export async function generateMetadata(props: LangParams): Promise<Metadata> {
    const language = await resolveLessonLang(props);
    return { title: `${language.name} video lessons` };
}

export default async function LessonsPage(props: LangParams) {
    const language = await resolveLessonLang(props);
    return (
        <div>
            <PageHeader
                title="Video lessons"
                subtitle="Spoken Tamil in 10 lessons: watch, recap, then practice with quizzes."
                action={{ href: `/${language.code}`, label: "← Home" }}
            />
            <LessonPlan lessons={getLessonSummaries()} base={`/${language.code}`} />
        </div>
    );
}
