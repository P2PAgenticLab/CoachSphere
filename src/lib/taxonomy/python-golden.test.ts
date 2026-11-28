import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inferSkills, skillGaps } from "./infer";
import { loadTaxonomy } from "./load";

const taxonomy = loadTaxonomy();

const profile = "Oracle SQL for 2 years. I have not written Python.";

describe("Python backend golden path", () => {
  it("treats two years of SQL as enough and still asks for Python and FastAPI", () => {
    const role = taxonomy.roles.find((item) => item.id === "python-developer");
    assert.ok(role);
    const inferred = inferSkills(profile, taxonomy.skills);
    const byId = new Map(inferred.map((item) => [item.skillId, item.level]));
    assert.equal(byId.get("sql"), "intermediate");
    assert.equal(byId.get("python"), "beginner");
    assert.equal(byId.get("apis-fastapi"), undefined);

    const gaps = skillGaps(inferred, role.skills);
    assert.equal(gaps.some((gap) => gap.skillId === "sql"), false);
    assert.ok(gaps.some((gap) => gap.skillId === "python" && gap.inferredLevel === "beginner"));
    assert.ok(gaps.some((gap) => gap.skillId === "apis-fastapi" && gap.inferredLevel === null));

    const fastapi = taxonomy.skills.find((skill) => skill.id === "apis-fastapi");
    assert.ok(fastapi?.recommendedLessons.some((lesson) => lesson.lessonId === "fastapi-service"));
  });
});
