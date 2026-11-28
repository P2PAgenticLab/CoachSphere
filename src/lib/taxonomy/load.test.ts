import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { inferSkills, skillGaps } from "./infer";
import { loadTaxonomy } from "./load";
import { AREA_IDS, LEVEL_IDS } from "./schema";

const taxonomy = loadTaxonomy();

describe("skills taxonomy", () => {
  it("covers every area and every proficiency level", () => {
    const areas = new Set(taxonomy.skills.map((skill) => skill.area));
    for (const area of AREA_IDS) assert.ok(areas.has(area), area);
    for (const skill of taxonomy.skills) {
      for (const level of LEVEL_IDS) {
        assert.ok(skill.levels[level].length > 0, `${skill.id} ${level}`);
      }
    }
    assert.equal(taxonomy.levels.length, LEVEL_IDS.length);
  });

  it("maps the named roles onto real skills", () => {
    const expected = [
      "python-developer",
      "backend-api-engineer",
      "senior-software-engineer",
      "application-architect",
      "solution-architect",
      "principal-engineer",
      "ai-research-engineer",
      "data-engineer",
      "agentic-ai-engineer",
      "ai-engineer",
      "cloud-devops-engineer",
      "job-seeker",
    ];
    const ids = new Set(taxonomy.roles.map((role) => role.id));
    for (const roleId of expected) assert.ok(ids.has(roleId), roleId);
    for (const roleId of ["pega-bsa", "pega-csa", "pega-cssa", "pega-lsa", "pega-developer"]) {
      assert.ok(ids.has(roleId), roleId);
    }
  });

  it("points recommended lessons at published curriculum ids", () => {
    const catalog = loadCatalog();
    const published = new Set(
      catalog.subjects.flatMap((subject) =>
        subject.modules.flatMap((module) =>
          module.lessons.filter((lesson) => lesson.status === "published").map((lesson) => `${lesson.subjectId}/${lesson.id}`),
        ),
      ),
    );
    for (const skill of taxonomy.skills) {
      for (const lesson of skill.recommendedLessons) {
        assert.ok(published.has(`${lesson.subjectId}/${lesson.lessonId}`), `${skill.id} ${lesson.lessonId}`);
      }
    }
    const dbt = taxonomy.skills.find((skill) => skill.id === "dbt");
    assert.ok(dbt && dbt.recommendedLessons.length >= 6);
  });
});

describe("LinkedIn intake", () => {
  it("infers skills from profile text and does not invent unrelated ones", () => {
    const text = [
      "Senior analytics engineer.",
      "Built dbt models and Snowflake warehouses for five years.",
      "Published a paper on LLM agents.",
    ].join(" ");
    const inferred = inferSkills(text, taxonomy.skills);
    const byId = new Map(inferred.map((item) => [item.skillId, item.level]));
    assert.equal(byId.get("dbt"), "senior");
    assert.equal(byId.get("snowflake"), "intermediate");
    assert.equal(byId.get("llm-foundations"), "research");
    assert.equal(byId.get("git"), undefined);
  });

  it("ranks gaps against a target role", () => {
    const role = taxonomy.roles.find((item) => item.id === "data-engineer");
    assert.ok(role);
    const gaps = skillGaps(
      [{ skillId: "sql", level: "beginner", evidence: "sql" }],
      role.skills,
    );
    const sql = gaps.find((gap) => gap.skillId === "sql");
    assert.equal(sql?.targetLevel, "senior");
    assert.equal(sql?.levelsShort, 2);
    assert.ok(gaps.some((gap) => gap.skillId === "dbt" && gap.inferredLevel === null));
  });
});
