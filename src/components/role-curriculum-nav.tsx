"use client";

import Link from "next/link";
import type { RoleGroupView } from "@/lib/plan/role-curriculum";

/**
 * Learner lesson navigator: subject headings, then role plans, then lessons in plan order.
 * The learner's intake role and the role holding the open lesson start expanded.
 */
export function RoleCurriculumNav({
  curriculum,
  label,
  currentLesson,
  completedLessonIds,
}: {
  curriculum: RoleGroupView[];
  label: string;
  currentLesson?: { subjectId: string; lessonId: string };
  completedLessonIds: string[];
}) {
  const ordered = curriculum;
  const isCurrent = (subjectId: string, lessonId: string) =>
    currentLesson?.subjectId === subjectId && currentLesson.lessonId === lessonId;
  const roles = ordered.flatMap((group) => group.roles);
  const holdsCurrent = (role: (typeof roles)[number]) =>
    role.lessons.some((lesson) => isCurrent(lesson.subjectId, lesson.lessonId));
  // Open the learner's own role. If the open lesson is not in it, also open the first role that holds it.
  const lessonRoleId = roles.some((role) => role.isLearnerRole && holdsCurrent(role))
    ? undefined
    : roles.find(holdsCurrent)?.id;

  return (
    <nav
      aria-label={label}
      data-testid="role-curriculum"
      className="space-y-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
    >
      {ordered.map((group) => (
        <div key={group.group} role="group" aria-labelledby={`curriculum-group-${group.group}`}>
          <p id={`curriculum-group-${group.group}`} className="px-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {group.group}
          </p>
          <div className="mt-2 space-y-2">
            {group.roles.map((role) => {
              const open = role.isLearnerRole || role.id === lessonRoleId;
              const done = role.lessons.filter((lesson) => completedLessonIds.includes(lesson.lessonId)).length;
              const published = role.lessons.filter((lesson) => lesson.status === "published").length;
              return (
                <details
                  key={role.id}
                  open={open}
                  data-role-id={role.id}
                  className={`rounded-2xl border px-3 py-2 ${role.isLearnerRole ? "border-spruce bg-mist" : "border-line bg-card"}`}
                >
                  <summary className="cursor-pointer font-semibold">
                    <span data-testid="role-title">{role.title}</span>
                    {role.isLearnerRole ? (
                      <span className="ml-2 rounded-full bg-spruce px-2 py-0.5 text-xs font-semibold text-paper">Your role</span>
                    ) : null}
                    <span className="block text-xs font-normal text-muted">
                      {done} of {published} lessons done
                    </span>
                  </summary>
                  <ol className="mt-2 space-y-1 pb-2 text-sm">
                    {role.lessons.map((item, index) =>
                      item.status === "published" ? (
                        <li key={`${item.subjectId}/${item.lessonId}`}>
                          <Link
                            href={`/learn/${item.subjectId}/${item.lessonId}`}
                            aria-current={isCurrent(item.subjectId, item.lessonId) ? "page" : undefined}
                            className={`block rounded-lg px-2 py-1 ${
                              isCurrent(item.subjectId, item.lessonId) ? "bg-paper font-semibold text-spruce" : "hover:bg-paper"
                            }`}
                          >
                            <span className="text-muted">{index + 1}. </span>
                            {completedLessonIds.includes(item.lessonId) ? "Done · " : ""}
                            {item.title}
                          </Link>
                        </li>
                      ) : (
                        <li key={`${item.subjectId}/${item.lessonId}`} className="px-2 py-1 text-muted">
                          {index + 1}. {item.title}
                          <span className="block text-xs">Coming soon</span>
                        </li>
                      ),
                    )}
                  </ol>
                </details>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
