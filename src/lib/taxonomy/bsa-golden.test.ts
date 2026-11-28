import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { toPublicCatalog } from "../content/public";
import { buildSprintPlan } from "../plan/sprint";
import { inferSkills, skillGaps } from "./infer";
import { loadTaxonomy } from "./load";

const taxonomy = loadTaxonomy();
const catalog = toPublicCatalog(loadCatalog());

const profile = [
  "Salesforce business systems analyst for 3 years.",
  "Wrote requirements and user stories on Sales Cloud.",
  "Oracle SQL for 2 years.",
  "No Pega experience.",
].join(" ");

describe("Pega BSA golden path", () => {
  it("keeps a three-year Salesforce BSA short of the Pega BSA role", () => {
    const role = taxonomy.roles.find((item) => item.id === "pega-bsa");
    assert.ok(role);
    const inferred = inferSkills(profile, taxonomy.skills);
    const byId = new Map(inferred.map((item) => [item.skillId, item.level]));
    assert.equal(byId.get("pega-requirements"), "beginner");
    assert.equal(byId.get("pega-user-stories"), "beginner");
    assert.equal(byId.get("pega-case-design"), undefined);
    assert.equal(byId.get("pega-dco"), undefined);
    assert.equal(byId.get("pega-app-studio"), undefined);

    const gaps = skillGaps(inferred, role.skills);
    const missing = gaps.filter((gap) => gap.inferredLevel === null).map((gap) => gap.skillId);
    for (const skillId of ["pega-case-design", "pega-dco", "pega-app-studio", "pega-constellation", "pega-cpba"]) {
      assert.ok(missing.includes(skillId), skillId);
    }
    assert.ok(gaps.some((gap) => gap.skillId === "pega-requirements" && gap.inferredLevel === "beginner"));
  });

  it("maps the role onto the published BSA lessons", () => {
    const plan = buildSprintPlan({
      catalog,
      roles: taxonomy.roles,
      roleId: "pega-bsa",
      weeks: 4,
      trackId: "employee",
      completedLessonIds: [],
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    const ids = plan.steps.map((step) => step.lessonId);
    assert.ok(ids.includes("bsa-case-and-dco"));
    assert.ok(ids.includes("checkpoint-bsa"));
    const caseDesign = taxonomy.skills.find((skill) => skill.id === "pega-case-design");
    assert.ok(caseDesign?.recommendedLessons.some((lesson) => lesson.lessonId === "bsa-case-and-dco"));
  });
});
