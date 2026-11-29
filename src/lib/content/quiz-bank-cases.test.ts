import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("case lifecycle quiz bank", () => {
  it("gives the case-management lessons ten questions", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const cases = pega?.modules.find((courseModule) => courseModule.id === "case-management");
    assert.ok(cases);
    assert.deepEqual(
      cases.lessons.map((lesson) => lesson.id),
      ["case-lifecycle", "service-levels", "routing-and-queues", "case-locking", "checkpoint-cases"],
    );
    for (const lesson of cases.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice") && types.has("short_answer"));
    }
  });
});
