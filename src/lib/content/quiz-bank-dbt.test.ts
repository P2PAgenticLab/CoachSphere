import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("dbt and Snowflake track", () => {
  it("gives every published lesson a 10-question bank and a skill", () => {
    const catalog = loadCatalog();
    const subject = catalog.subjects.find((item) => item.id === "data-engineering");
    assert.ok(subject);
    const lessons = subject.modules.flatMap((module) => module.lessons);
    assert.equal(lessons.length, 40);
    for (const lesson of lessons) {
      assert.equal(lesson.status, "published", lesson.id);
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      assert.ok(lesson.skillIds && lesson.skillIds.length > 0, lesson.id);
    }
    const practice = subject.modules.find((module) => module.id === "analytics-engineering");
    assert.equal(practice?.status, "published");
    assert.deepEqual(
      practice?.lessons.map((lesson) => lesson.id),
      ["staging-intermediate-marts", "incremental-models", "snapshots", "warehouse-cost", "project-walkthrough"],
    );
  });
});
