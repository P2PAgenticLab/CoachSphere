import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { toPublicCatalog } from "../content/public";
import { buildSkillPlan, currentStep, listPlanGoals, planStats } from "./build";

const catalog = toPublicCatalog(loadCatalog());

describe("skill plan builder", () => {
  it("offers the full path and each module as a goal", () => {
    const goals = listPlanGoals(catalog);
    assert.ok(goals.some((goal) => goal.id === "data-engineering"));
    assert.ok(goals.some((goal) => goal.id === "data-engineering:dbt-fundamentals"));
    assert.ok(goals.some((goal) => goal.id === "data-engineering:snowflake-fundamentals"));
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
    assert.equal(published.length, 17);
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
