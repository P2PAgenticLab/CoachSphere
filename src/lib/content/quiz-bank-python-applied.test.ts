import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("Python applied quiz bank", () => {
  it("gives both applied lessons ten questions", () => {
    const catalog = loadCatalog();
    const python = catalog.subjects.find((subject) => subject.id === "python");
    const course = python?.modules.find((courseModule) => courseModule.id === "applied");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["fastapi-pandas-agents", "checkpoint-applied", "data-with-pandas"],
    );
    for (const lesson of course.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice") && types.has("short_answer"));
    }
  });
});
