import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";
import { quizBankErrors } from "./quality";

describe("month 2 content quality", () => {
  it("loads every month 2 lesson through the same gate as the rest of the catalog", () => {
    const catalog = loadCatalog();
    const month2 = catalog.subjects.flatMap((subject) =>
      subject.modules.flatMap((courseModule) => courseModule.lessons.filter((lesson) => lesson.planMonth === 2)),
    );
    assert.ok(month2.length >= 100);
    for (const lesson of month2) {
      assert.equal(lesson.status, "published");
      assert.equal(lesson.quiz.questions.length, 10);
    }
    assert.deepEqual(quizBankErrors(), []);
  });
});
