import type { PublicCatalog, TrackId } from "../content/types";
import type { RoleProfile } from "../taxonomy/schema";
import { withProgress, type SkillPlan } from "./build";

export const STUDY_MINUTES_PER_WEEK = 90;

export function buildSprintPlan(input: {
  catalog: PublicCatalog;
  roles: RoleProfile[];
  roleId: string;
  weeks: 2 | 4;
  trackId: TrackId;
  completedLessonIds: string[];
  createdAt?: string;
}): SkillPlan {
  if (input.weeks !== 2 && input.weeks !== 4) {
    throw new Error("Sprint length must be 2 or 4 weeks");
  }
  const role = input.roles.find((item) => item.id === input.roleId);
  if (!role) throw new Error(`Unknown role "${input.roleId}"`);
  const skillIds = new Set(role.skills.map((skill) => skill.id));
  const budget = input.weeks * STUDY_MINUTES_PER_WEEK;
  const steps = [];
  let used = 0;
  for (const subject of input.catalog.subjects) {
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) {
        if (lesson.status !== "published") continue;
        const tags = lesson.skillIds ?? [];
        if (!tags.some((id) => skillIds.has(id))) continue;
        if (used > 0 && used + lesson.durationMinutes > budget) {
          return finish(input, role.title, steps, used);
        }
        steps.push({
          id: `${lesson.subjectId}/${lesson.id}`,
          subjectId: lesson.subjectId,
          moduleId: lesson.moduleId,
          lessonId: lesson.id,
          title: lesson.title,
          summary: lesson.summary,
          lessonStatus: "published" as const,
          exercise: lesson.exercise,
          durationMinutes: lesson.durationMinutes,
          state: "upcoming" as const,
        });
        used += lesson.durationMinutes;
      }
    }
  }
  return finish(input, role.title, steps, used);
}

function finish(
  input: {
    roleId: string;
    weeks: 2 | 4;
    trackId: TrackId;
    completedLessonIds: string[];
    createdAt?: string;
  },
  roleTitle: string,
  steps: SkillPlan["steps"],
  used: number,
): SkillPlan {
  if (steps.length === 0) {
    throw new Error(`No published lessons match role "${input.roleId}"`);
  }
  return withProgress(
    {
      goalId: `sprint:${input.roleId}:${input.weeks}`,
      goalTitle: `${input.weeks}-week ${roleTitle} sprint`,
      goalSummary: `${used} minutes across ${steps.length} lessons, at ${STUDY_MINUTES_PER_WEEK / 60} hours a week.`,
      trackId: input.trackId,
      createdAt: input.createdAt ?? new Date().toISOString(),
      steps,
    },
    input.completedLessonIds,
  );
}
