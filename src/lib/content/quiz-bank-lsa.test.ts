import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";
import { loadTaxonomy } from "../taxonomy/load";

describe("Pega LSA lessons", () => {
  it("publishes three advanced lessons with ten questions mapped to the LSA role", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const course = pega?.modules.find((module) => module.id === "lsa");
    assert.equal(course?.status, "published");
    assert.deepEqual(
      course?.lessons.map((lesson) => lesson.id),
      ["reuse-and-specialization", "enterprise-reporting", "guardrails-and-security"],
    );
    for (const lesson of course?.lessons ?? []) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
    }
    const role = loadTaxonomy().roles.find((item) => item.id === "pega-lsa");
    assert.equal(role?.title, "Pega LSA");
    const reporting = loadTaxonomy().skills.find((skill) => skill.id === "pega-reporting");
    assert.ok(reporting?.recommendedLessons.some((lesson) => lesson.lessonId === "enterprise-reporting"));
  });
});
