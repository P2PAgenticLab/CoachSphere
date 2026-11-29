import type { PublicCatalog } from "../content/types";
import { buildSkillPlan, listLearnerGoals } from "./build";
import { orderedGroups, type RoleGoalSource } from "./role-goals";

export type RoleLessonLink = {
  subjectId: string;
  lessonId: string;
  title: string;
  status: "published" | "outlined";
};

export type RolePlanView = {
  id: string;
  title: string;
  group: string;
  advanced: boolean;
  isLearnerRole: boolean;
  lessons: RoleLessonLink[];
};

export type RoleGroupView = {
  group: string;
  roles: RolePlanView[];
};

/**
 * The learner-facing curriculum: role plans grouped by subject, each with its lessons in plan order.
 * Internal content modules (the folders lessons are authored in) never appear here. Month 2 roles
 * only appear for roles the learner has unlocked with a month 1 certificate.
 */
export function buildRoleCurriculum(input: {
  catalog: PublicCatalog;
  roleSources: RoleGoalSource[];
  unlockedRoleIds?: readonly string[];
  learnerRoleId?: string | null;
}): RoleGroupView[] {
  const goals = listLearnerGoals(input.roleSources, input.unlockedRoleIds ?? []);
  const roles: RolePlanView[] = [];
  for (const goal of goals) {
    const plan = buildSkillPlan({
      catalog: input.catalog,
      trackId: "employee",
      goalId: goal.id,
      roleSources: input.roleSources,
      completedLessonIds: [],
      createdAt: "1970-01-01T00:00:00.000Z",
    });
    const lessons = plan.steps.map((step) => ({
      subjectId: step.subjectId,
      lessonId: step.lessonId,
      title: step.title,
      status: step.lessonStatus,
    }));
    if (lessons.length === 0) continue;
    roles.push({
      id: goal.id,
      title: goal.title,
      group: goal.group ?? "Other",
      advanced: Boolean(goal.advanced),
      isLearnerRole: Boolean(input.learnerRoleId) && goal.id.split(":")[0] === input.learnerRoleId,
      lessons,
    });
  }
  return orderedGroups(roles).map((group) => ({
    group,
    roles: roles.filter((role) => role.group === group),
  }));
}

/** Role plans that contain a lesson, in curriculum order. */
export function rolesContainingLesson(curriculum: RoleGroupView[], subjectId: string, lessonId: string): string[] {
  return curriculum.flatMap((group) =>
    group.roles
      .filter((role) => role.lessons.some((lesson) => lesson.subjectId === subjectId && lesson.lessonId === lessonId))
      .map((role) => role.id),
  );
}

/** First published lesson of a role plan, for "start this role" links. */
export function firstRoleLesson(role: RolePlanView): RoleLessonLink | undefined {
  return role.lessons.find((lesson) => lesson.status === "published");
}
