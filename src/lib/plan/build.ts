import type { PublicCatalog, TrackId } from "../content/types";
import type { RoleGoalSource } from "./role-goals";

export const PLAN_STORAGE_KEY = "coachsphere.plan.v1";
export const PLAN_EVENT = "coachsphere-plan";

export type PlanStepState = "done" | "current" | "upcoming" | "outlined";

export type PlanStep = {
  id: string;
  subjectId: string;
  moduleId: string;
  lessonId: string;
  title: string;
  summary: string;
  lessonStatus: "published" | "outlined";
  exercise: boolean;
  durationMinutes: number;
  state: PlanStepState;
};

export type SkillPlan = {
  goalId: string;
  goalTitle: string;
  goalSummary: string;
  trackId: TrackId;
  createdAt: string;
  steps: PlanStep[];
};

export type PlanGoal = {
  id: string;
  title: string;
  summary: string;
  subjectId: string;
  moduleId?: string;
  group?: string;
  skillIds?: string[];
  advanced?: boolean;
};

export function listLearnerGoals(sources: RoleGoalSource[], unlockedRoleIds: readonly string[] = []): PlanGoal[] {
  const unlocked = new Set(unlockedRoleIds);
  const goals: PlanGoal[] = [];
  for (const source of sources) {
    const base = {
      summary: source.summary,
      subjectId: source.subjectId,
      group: source.group,
      skillIds: source.skillIds,
    };
    goals.push({ ...base, id: source.id, title: source.label, advanced: false });
    if (unlocked.has(source.id)) {
      goals.push({
        ...base,
        id: `${source.id}:advanced`,
        title: `${source.label} advanced`,
        advanced: true,
      });
    }
  }
  return goals;
}

export function listModuleGoals(catalog: PublicCatalog): PlanGoal[] {
  const goals: PlanGoal[] = [];
  for (const subject of catalog.subjects) {
    goals.push({
      id: subject.id,
      title: `${subject.title} path`,
      summary: subject.summary,
      subjectId: subject.id,
    });
    for (const courseModule of subject.modules) {
      goals.push({
        id: `${subject.id}:${courseModule.id}`,
        title: courseModule.title,
        summary: courseModule.summary,
        subjectId: subject.id,
        moduleId: courseModule.id,
      });
    }
  }
  return goals;
}

export function listPlanGoals(
  catalog: PublicCatalog,
  options?: { includeModules?: boolean; sources?: RoleGoalSource[]; unlockedRoleIds?: readonly string[] },
): PlanGoal[] {
  const roles = listLearnerGoals(options?.sources ?? [], options?.unlockedRoleIds ?? []);
  if (!options?.includeModules) return roles;
  return [...roles, ...listModuleGoals(catalog)];
}

function stepFromLesson(lesson: {
  id: string;
  subjectId: string;
  moduleId: string;
  title: string;
  summary: string;
  status: "published" | "outlined";
  exercise: boolean;
  durationMinutes: number;
}): PlanStep {
  return {
    id: `${lesson.subjectId}/${lesson.id}`,
    subjectId: lesson.subjectId,
    moduleId: lesson.moduleId,
    lessonId: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    lessonStatus: lesson.status,
    exercise: lesson.exercise,
    durationMinutes: lesson.durationMinutes,
    state: "upcoming",
  };
}

export function buildSkillPlan(input: {
  catalog: PublicCatalog;
  trackId: TrackId;
  goalId: string;
  completedLessonIds: string[];
  createdAt?: string;
  roleSources?: RoleGoalSource[];
}): SkillPlan {
  const roleGoals = listLearnerGoals(input.roleSources ?? [], (input.roleSources ?? []).map((role) => role.id));
  const goal = roleGoals.find((item) => item.id === input.goalId) ?? listModuleGoals(input.catalog).find((item) => item.id === input.goalId);
  if (!goal) {
    throw new Error(`Unknown plan goal "${input.goalId}"`);
  }

  let steps: PlanStep[];
  if (goal.skillIds?.length) {
    const skills = new Set(goal.skillIds);
    steps = [];
    for (const subject of input.catalog.subjects) {
      for (const courseModule of subject.modules) {
        for (const lesson of courseModule.lessons) {
          const month = lesson.planMonth === 2 ? 2 : 1;
          if (goal.advanced ? month !== 2 : month === 2) continue;
          if (!(lesson.skillIds ?? []).some((id) => skills.has(id))) continue;
          steps.push(stepFromLesson(lesson));
        }
      }
    }
  } else {
    const subject = input.catalog.subjects.find((item) => item.id === goal.subjectId);
    if (!subject) {
      throw new Error(`Unknown subject "${goal.subjectId}"`);
    }
    const modules = goal.moduleId ? subject.modules.filter((courseModule) => courseModule.id === goal.moduleId) : subject.modules;
    steps = modules.flatMap((courseModule) => courseModule.lessons.map((lesson) => stepFromLesson(lesson)));
  }

  return withProgress(
    {
      goalId: goal.id,
      goalTitle: goal.title,
      goalSummary: goal.summary,
      trackId: input.trackId,
      createdAt: input.createdAt ?? new Date().toISOString(),
      steps,
    },
    input.completedLessonIds,
  );
}

export function withProgress(plan: SkillPlan, completedLessonIds: string[]): SkillPlan {
  const completed = new Set(completedLessonIds);
  let currentAssigned = false;
  const steps = plan.steps.map((step) => {
    if (step.lessonStatus === "outlined") {
      return { ...step, state: "outlined" as const };
    }
    if (completed.has(step.lessonId)) {
      return { ...step, state: "done" as const };
    }
    if (!currentAssigned) {
      currentAssigned = true;
      return { ...step, state: "current" as const };
    }
    return { ...step, state: "upcoming" as const };
  });
  return { ...plan, steps };
}

export function currentStep(plan: SkillPlan): PlanStep | undefined {
  return plan.steps.find((step) => step.state === "current");
}

export function planStats(plan: SkillPlan) {
  const published = plan.steps.filter((step) => step.lessonStatus === "published");
  const done = published.filter((step) => step.state === "done").length;
  return {
    done,
    published: published.length,
    outlined: plan.steps.length - published.length,
    minutesRemaining: published
      .filter((step) => step.state !== "done")
      .reduce((total, step) => total + step.durationMinutes, 0),
  };
}
