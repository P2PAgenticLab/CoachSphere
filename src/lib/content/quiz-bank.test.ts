import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("ten-question quiz banks", () => {
  it("gives both Pega platform lessons a 10-question bank with both question types", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const basics = pega?.modules.find((courseModule) => courseModule.id === "platform-basics");
    assert.ok(basics);
    assert.deepEqual(
      basics.lessons.map((lesson) => lesson.id),
      ["what-pega-is", "checkpoint-platform"],
    );
    for (const lesson of basics.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice"), lesson.id);
      assert.ok(types.has("short_answer"), lesson.id);
      const ids = lesson.quiz.questions.map((question) => question.id);
      assert.equal(new Set(ids).size, ids.length, lesson.id);
    }
  });
});
