import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";

describe("Agentic AI intermediate", () => {
  it("publishes orchestration, tool design, guardrails, and evals with ten questions", () => {
    const catalog = loadCatalog();
    const subject = catalog.subjects.find((item) => item.id === "agentic-ai");
    const course = subject?.modules.find((item) => item.id === "intermediate");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["multi-agent-orchestration", "mcp-tool-design", "guardrails", "evals"],
    );
    for (const lesson of course.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
      assert.ok(lesson.body.includes("Try this"), lesson.id);
    }
    assert.equal(subject?.modules.some((item) => item.id === "starter"), true);
  });
});
