"use client";

import Link from "next/link";
import type { PublicCatalog } from "@/lib/content/types";
import { lessonResultKey } from "@/lib/progress/profile";
import { TopBar, publishedLessons } from "./top-bar";
import { useLearner } from "./use-learner";
import { useRoleCurriculum } from "./use-role-curriculum";
import type { RoleGoalSource } from "@/lib/plan/role-goals";

export function ProgressScreen({ catalog, roleSources }: { catalog: PublicCatalog; roleSources: RoleGoalSource[] }) {
  const learner = useLearner();
  const { curriculum } = useRoleCurriculum(catalog, roleSources);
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
        <div className="mt-8 space-y-6" data-testid="progress-role-plans">
          {curriculum.map((group) => (
            <section key={group.group}>
              <h2 className="font-serif text-2xl">{group.group}</h2>
              {group.roles.map((role) => (
                <details
                  key={role.id}
                  open={role.isLearnerRole}
                  className={`mt-3 rounded-2xl border ${role.isLearnerRole ? "border-spruce" : "border-line"} bg-card`}
                >
                  <summary className="cursor-pointer border-b border-line px-4 py-3">
                    <span className="font-semibold">{role.title}</span>
                    {role.isLearnerRole ? (
                      <span className="ml-2 rounded-full bg-spruce px-2 py-0.5 text-xs font-semibold text-paper">Your role</span>
                    ) : null}
                    <span className="block text-sm text-muted">
                      {role.lessons.filter((lesson) => profile.completedLessonIds.includes(lesson.lessonId)).length} of{" "}
                      {role.lessons.filter((lesson) => lesson.status === "published").length} lessons complete
                    </span>
                  </summary>
                  <ol>
                    {role.lessons.map((lesson) => {
                      const score = profile.quizResults[lessonResultKey(lesson.subjectId, lesson.lessonId)];
                      return (
                        <li
                          key={`${lesson.subjectId}/${lesson.lessonId}`}
                          className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 last:border-b-0"
                        >
                          {lesson.status === "published" ? (
                            <Link href={`/learn/${lesson.subjectId}/${lesson.lessonId}`} className="font-semibold hover:text-copper-deep">
                              {lesson.title}
                            </Link>
                          ) : (
                            <span className="text-muted">{lesson.title}</span>
                          )}
                          <span className="text-sm text-muted">
                            {lesson.status === "outlined"
                              ? "Not written yet"
                              : profile.completedLessonIds.includes(lesson.lessonId)
                                ? `Complete${score ? ` · quiz ${score.correct}/${score.total}` : ""}`
                                : "Not started"}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </details>
              ))}
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
