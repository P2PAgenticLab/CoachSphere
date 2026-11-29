import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("Cloud Run production", () => {
  it("publishes revisions, secrets, and observability with ten questions", () => {
    const catalog = loadCatalog();
    const subject = catalog.subjects.find((item) => item.id === "cloud-devops");
    const course = subject?.modules.find((item) => item.id === "production");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["revisions-and-traffic", "secrets-and-service-accounts", "production-observability"],
    );
    for (const lesson of course.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
    }
  });
});
