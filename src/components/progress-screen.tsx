"use client";

import Link from "next/link";
import type { PublicCatalog } from "@/lib/content/types";
import { lessonResultKey } from "@/lib/progress/profile";
import { TopBar, publishedLessons } from "./top-bar";
import { useLearner } from "./use-learner";

export function ProgressScreen({ catalog }: { catalog: PublicCatalog }) {
  const learner = useLearner();
  if (!learner.ready) return <p className="px-6 py-16 text-muted">Opening progress…</p>;
  if (!learner.profile) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="font-serif text-4xl">No learner yet</h1>
        <Link href="/" className="mt-6 inline-block font-semibold text-copper-deep">
          Choose a track
        </Link>
      </main>
    );
  }

  const profile = learner.profile;
  const lessons = publishedLessons(catalog);
  const done = lessons.filter((lesson) => profile.completedLessonIds.includes(lesson.id)).length;

  return (
    <>
      <TopBar catalog={catalog} profile={profile} onTrackChange={learner.setTrack} />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <h1 className="font-serif text-4xl tracking-tight">Progress</h1>
        <p className="mt-2 text-muted">
          {done} of {lessons.length} published lessons complete. This stays in this browser until you switch learners.
        </p>
        <div className="mt-8 space-y-6">
          {catalog.subjects.map((subject) => (
            <section key={subject.id}>
              <h2 className="font-serif text-2xl">{subject.title}</h2>
              {subject.modules.map((module) => (
                <div key={module.id} className="mt-3 rounded-2xl border border-line bg-card">
                  <div className="border-b border-line px-4 py-3">
                    <h3 className="font-semibold">{module.title}</h3>
                    <p className="text-sm text-muted">{module.status === "outlined" ? "Outline only" : module.summary}</p>
                  </div>
                  <ul>
                    {module.lessons.map((lesson) => {
                      const score = profile.quizResults[lessonResultKey(lesson.subjectId, lesson.id)];
                      return (
                        <li key={lesson.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 last:border-b-0">
                          {lesson.status === "published" ? (
                            <Link href={`/learn/${lesson.subjectId}/${lesson.id}`} className="font-semibold hover:text-copper-deep">
                              {lesson.title}
                            </Link>
                          ) : (
                            <span className="text-muted">{lesson.title}</span>
                          )}
                          <span className="text-sm text-muted">
                            {lesson.status === "outlined"
                              ? "Not written yet"
                              : profile.completedLessonIds.includes(lesson.id)
                                ? `Complete${score ? ` · quiz ${score.correct}/${score.total}` : ""}`
                                : "Not started"}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
