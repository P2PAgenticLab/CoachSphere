import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { toPublicCatalog } from "../content/public";
import { loadTaxonomy } from "../taxonomy/load";
import { STUDY_MINUTES_PER_WEEK, buildSprintPlan } from "./sprint";

const catalog = toPublicCatalog(loadCatalog());
const roles = loadTaxonomy().roles;

describe("sprint plans", () => {
  it("builds a shorter CSA plan than a 4-week plan", () => {
    const two = buildSprintPlan({
      catalog,
      roles,
      roleId: "pega-csa",
      weeks: 2,
      trackId: "employee",
      completedLessonIds: [],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    const four = buildSprintPlan({
      catalog,
      roles,
      roleId: "pega-csa",
      weeks: 4,
      trackId: "employee",
      completedLessonIds: [],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    assert.ok(two.steps.length < four.steps.length);
    assert.ok(two.steps.every((step) => step.subjectId === "pega"));
    const twoMinutes = two.steps.reduce((sum, step) => sum + step.durationMinutes, 0);
    assert.ok(twoMinutes <= 2 * STUDY_MINUTES_PER_WEEK);
    assert.match(two.goalTitle, /2-week/);
  });

  it("keeps a Python developer sprint on Python lessons", () => {
    const plan = buildSprintPlan({
      catalog,
      roles,
      roleId: "python-developer",
      weeks: 2,
      trackId: "student",
      completedLessonIds: ["first-programs"],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    assert.ok(plan.steps.every((step) => step.subjectId === "python"));
    assert.equal(plan.steps[0]?.state, "done");
    assert.equal(plan.steps.find((step) => step.state === "current")?.lessonId !== "first-programs", true);
  });
});
