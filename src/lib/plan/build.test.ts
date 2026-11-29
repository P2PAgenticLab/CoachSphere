import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { toPublicCatalog } from "../content/public";
import { loadTaxonomy } from "../taxonomy/load";
import { LEARNER_ROLES } from "./role-goals";
import { buildSkillPlan, currentStep, listLearnerGoals, listPlanGoals, planStats } from "./build";

const roleSources = LEARNER_ROLES.map((role) => {
  const found = loadTaxonomy().roles.find((item) => item.id === role.id);
  return {
    ...role,
    summary: found?.summary ?? "",
    skillIds: found?.skills.map((skill) => skill.id) ?? [],
  };
});

const catalog = toPublicCatalog(loadCatalog());

describe("skill plan builder", () => {
  it("offers role plans and hides internal content modules", () => {
    const goals = listPlanGoals(catalog, { sources: roleSources });
    assert.deepEqual(
      goals.map((goal) => goal.id),
      LEARNER_ROLES.map((role) => role.id),
    );
    assert.equal(goals.some((goal) => /outcome|scope|stories|studio|checkpoint/i.test(goal.title)), false);
    assert.equal(goals.some((goal) => goal.id.includes(":")), false);
    const unlocked = listLearnerGoals(roleSources, ["pega-bsa"]);
    assert.ok(unlocked.some((goal) => goal.id === "pega-bsa:advanced" && goal.group === "Pega"));
    assert.equal(unlocked.some((goal) => goal.id === "python-developer:advanced"), false);
    const modules = listPlanGoals(catalog, { includeModules: true, sources: roleSources });
    assert.ok(modules.some((goal) => goal.id === "data-engineering:snowflake-fundamentals"));
  });

  it("builds a month 1 role plan and keeps month 2 for the advanced goal", () => {
    const month1 = buildSkillPlan({
      catalog,
      trackId: "employee",
      goalId: "pega-bsa",
      roleSources,
      completedLessonIds: [],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    const monthOf = (lessonId: string) => {
      for (const subject of catalog.subjects) {
        for (const courseModule of subject.modules) {
          const lesson = courseModule.lessons.find((item) => item.id === lessonId);
          if (lesson) return lesson.planMonth === 2 ? 2 : 1;
        }
      }
      return 1;
    };
    assert.ok(month1.steps.length > 0);
    assert.ok(month1.steps.every((step) => monthOf(step.lessonId) === 1));
    const month2 = buildSkillPlan({
      catalog,
      trackId: "employee",
      goalId: "pega-bsa:advanced",
      roleSources,
      completedLessonIds: [],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    assert.ok(month2.steps.length > 0);
    assert.ok(month2.steps.every((step) => catalog.subjects.some((subject) => subject.modules.some((courseModule) => courseModule.lessons.some((lesson) => lesson.id === step.lessonId && lesson.planMonth === 2)))));
  });

  it("orders the full data engineering path and marks the first unfinished lesson current", () => {
    const plan = buildSkillPlan({
      catalog,
      trackId: "employee",
      goalId: "data-engineering",
      completedLessonIds: ["what-is-dbt"],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    const published = plan.steps.filter((step) => step.lessonStatus === "published");
    assert.equal(published.length, 40);
    assert.deepEqual(
      published.slice(0, 3).map((step) => step.lessonId),
      ["what-is-dbt", "models", "ref-and-source"],
    );
    assert.equal(published[0].state, "done");
    assert.equal(currentStep(plan)?.lessonId, "models");
    assert.equal(plan.steps.some((step) => step.state === "outlined"), false);
    assert.equal(plan.steps.filter((step) => step.state === "current").length, 1);
  });

  it("keeps a module goal inside that module", () => {
    const plan = buildSkillPlan({
      catalog,
      trackId: "student",
      goalId: "data-engineering:snowflake-fundamentals",
      completedLessonIds: [],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    assert.deepEqual(
      plan.steps.map((step) => step.lessonId),
      ["warehouses", "databases-and-schemas", "roles-and-rbac", "loading-data", "time-travel"],
    );
    assert.equal(plan.trackId, "student");
    const stats = planStats(plan);
    assert.equal(stats.published, 5);
    assert.equal(stats.done, 0);
    assert.ok(stats.minutesRemaining > 0);
  });

  it("rejects an unknown goal", () => {
    assert.throws(() =>
      buildSkillPlan({
        catalog,
        trackId: "client",
        goalId: "not-a-goal",
        completedLessonIds: [],
      }),
    );
  });
});
