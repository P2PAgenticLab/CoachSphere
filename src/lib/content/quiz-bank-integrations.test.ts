import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("integrations quiz bank", () => {
  it("gives the integration lessons ten questions", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const course = pega?.modules.find((courseModule) => courseModule.id === "integrations");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["rest-connectors", "checkpoint-integrations", "connector-failure-practice", "queue-processors", "job-schedulers"],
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
