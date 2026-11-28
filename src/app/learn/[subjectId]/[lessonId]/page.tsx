import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonStudio } from "@/components/lesson-studio";
import { getCatalog, getLesson } from "@/lib/content/cached";
import { listPublishedLessons, loadCatalog } from "@/lib/content/load";
import { toPublicCatalog, toPublicLesson } from "@/lib/content/public";

export function generateStaticParams() {
  return listPublishedLessons(loadCatalog()).map((lesson) => ({
    subjectId: lesson.subjectId,
    lessonId: lesson.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string }>;
}): Promise<Metadata> {
  const { subjectId, lessonId } = await params;
  const lesson = await getLesson(subjectId, lessonId);
  return { title: lesson?.title ?? "Lesson" };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string }>;
}) {
  const { subjectId, lessonId } = await params;
  const [catalog, lesson] = await Promise.all([getCatalog(), getLesson(subjectId, lessonId)]);
  if (!lesson) notFound();
  return <LessonStudio catalog={toPublicCatalog(catalog)} lesson={toPublicLesson(lesson)} />;
}
