import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("Pega BSA quiz bank", () => {
  it("publishes two BSA lessons with ten questions each", () => {
    const catalog = loadCatalog();
    const pega = catalog.subjects.find((subject) => subject.id === "pega");
    const course = pega?.modules.find((courseModule) => courseModule.id === "bsa");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["bsa-case-and-dco", "checkpoint-bsa", "app-studio-for-bsa", "user-stories-for-bsa", "constellation-for-bsa", "cpba-prep", "requirements-workshop", "dco-practice", "bsa-interview-case", "bsa-interview-scope", "bsa-working-with-lsa", "bsa-interview-defense", "bsa-dco-standard", "bsa-drill-case-design", "bsa-drill-requirements", "bsa-data-requirements", "bsa-microjourneys"],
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
