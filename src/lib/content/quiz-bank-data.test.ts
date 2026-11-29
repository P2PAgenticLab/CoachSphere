import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("data page quiz bank", () => {
  it("gives the data-model lessons ten questions", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const data = pega?.modules.find((courseModule) => courseModule.id === "data-model");
    assert.ok(data);
    assert.deepEqual(
      data.lessons.map((lesson) => lesson.id),
      ["data-pages", "field-types", "checkpoint-data"],
    );
    for (const lesson of data.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice") && types.has("short_answer"));
    }
  });
});
