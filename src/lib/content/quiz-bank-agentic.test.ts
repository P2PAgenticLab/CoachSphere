import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "./load";
import { loadTaxonomy } from "../taxonomy/load";

describe("Agentic AI starter", () => {
  it("publishes five lessons with ten questions and maps them to the AI engineer role", () => {
    const catalog = loadCatalog();
    const subject = catalog.subjects.find((item) => item.id === "agentic-ai");
    assert.equal(subject?.status, "published");
    const course = subject?.modules.find((item) => item.id === "starter");
    assert.ok(course);
    assert.deepEqual(
      course.lessons.map((lesson) => lesson.id),
      ["llm-basics", "rag", "tool-use", "agents", "evaluation"],
    );
    for (const lesson of course.lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.quiz.questions.length, 10, lesson.id);
    }
    const role = loadTaxonomy().roles.find((item) => item.id === "ai-engineer");
    assert.equal(role?.title, "AI engineer");
    const skillIds = new Set(role?.skills.map((skill) => skill.id));
    assert.ok(skillIds.has("llm-foundations"));
    assert.ok(skillIds.has("agentic-systems"));
    assert.ok(skillIds.has("evals-and-guardrails"));
  });
});
