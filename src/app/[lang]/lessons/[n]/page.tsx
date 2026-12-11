import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { LessonView } from "@/components/lessons/LessonView";
import { getLesson } from "@/lib/lessons";
import { lessonParams, resolveLessonNumber } from "@/lib/lesson-route";

type Props = { params: Promise<{ lang: string; n: string }> };

export const dynamicParams = false;
export const generateStaticParams = lessonParams;

export async function generateMetadata(props: Props): Promise<Metadata> {
    const { number } = await resolveLessonNumber(props);
    return { title: `Lesson ${number}: ${getLesson(number)!.title}` };
}

export default async function LessonPage(props: Props) {
    const { language, number } = await resolveLessonNumber(props);
    const lesson = getLesson(number)!;
    return (
        <div>
            <PageHeader
                title={`Lesson ${lesson.number}: ${lesson.title}`}
                action={{ href: `/${language.code}/lessons`, label: "← All lessons" }}
            />
            <LessonView lesson={lesson} />
        </div>
    );
}
