import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("Python fundamentals quiz bank", () => {
  it("gives the beginner lessons ten questions", () => {
    const catalog = loadCatalog();
    const python = catalog.subjects.find((subject) => subject.id === "python");
    const basics = python?.modules.find((courseModule) => courseModule.id === "fundamentals");
    assert.ok(basics);
    assert.deepEqual(
      basics.lessons.map((lesson) => lesson.id),
      ["first-programs", "exceptions-and-with", "functions-and-return", "checkpoint-fundamentals", "lists-dicts-sets"],
    );
    for (const lesson of basics.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice") && types.has("short_answer"));
    }
  });
});
