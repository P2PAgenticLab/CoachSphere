import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("Python data engineering", () => {
  it("publishes ETL and pipeline-test lessons with ten questions", () => {
    const catalog = loadCatalog();
    const python = catalog.subjects.find((subject) => subject.id === "python");
    const course = python?.modules.find((courseModule) => courseModule.id === "data-engineering");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["pandas-sql-etl", "testing-pipelines"],
    );
    for (const lesson of course.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
    }
  });
});
