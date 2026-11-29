import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonStudio } from "@/components/lesson-studio";
import { getCatalog, getLesson } from "@/lib/content/cached";
import { listPublishedLessons, loadCatalog } from "@/lib/content/load";
import { toPublicCatalog, toPublicLesson } from "@/lib/content/public";
import { loadRoleSources } from "@/lib/plan/role-sources";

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

export default function LessonPage({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string }>;
}) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-4 py-8">Loading the lesson…</main>}>
      <LessonContent params={params} />
    </Suspense>
  );
}

async function LessonContent({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string }>;
}) {
  const { subjectId, lessonId } = await params;
  const [catalog, lesson] = await Promise.all([getCatalog(), getLesson(subjectId, lessonId)]);
  if (!lesson) notFound();
  return <LessonStudio catalog={toPublicCatalog(catalog)} lesson={toPublicLesson(lesson)} roleSources={loadRoleSources()} />;
}
