import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("UI quiz bank", () => {
  it("gives both UI lessons ten questions", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const ui = pega?.modules.find((courseModule) => courseModule.id === "ui");
    assert.ok(ui);
    assert.deepEqual(
      ui.lessons.map((lesson) => lesson.id),
      ["sections-and-constellation", "constellation-views", "checkpoint-ui"],
    );
    for (const lesson of ui.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice") && types.has("short_answer"));
    }
  });
});
