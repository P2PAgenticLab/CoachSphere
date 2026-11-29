import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog, loadLesson } from "./load";
import { toPublicLesson } from "./public";

const catalog = loadCatalog();
const dataEngineering = catalog.subjects.find((subject) => subject.id === "data-engineering");

describe("curriculum catalog", () => {
  it("loads the four subjects in teaching order", () => {
    assert.deepEqual(
      catalog.subjects.map((subject) => subject.id),
      ["pega", "python", "data-engineering", "agentic-ai", "cloud-devops", "interview-readiness"],
    );
  });

  it("ships three learner tracks", () => {
    assert.deepEqual(
      catalog.tracks.map((track) => track.id),
      ["employee", "client", "student"],
    );
    const student = catalog.tracks.find((track) => track.id === "student");
    assert.match(student?.scenario ?? "", /interview/i);
    const employee = catalog.tracks.find((track) => track.id === "employee");
    assert.match(employee?.scenario ?? "", /P2P|Harbor/);
  });

  it("publishes the dbt and Snowflake lessons and outlines the rest", () => {
    assert.ok(dataEngineering);
    assert.deepEqual(
      dataEngineering.modules.map((module) => [module.id, module.status]),
      [
        ["dbt-fundamentals", "published"],
        ["snowflake-fundamentals", "published"],
        ["analytics-engineering", "published"],
        ["analytics-final", "published"],
        ["snowflake-practice", "published"],
        ["analytics-month2", "published"],
      ],
    );
    assert.equal(
      dataEngineering.modules
        .filter((module) => module.status === "published")
        .reduce((count, module) => count + module.lessons.length, 0),
      40,
    );
    assert.equal(catalog.subjects.filter((subject) => subject.status === "outlined").length, 1);
  });

  it("gives every published lesson a body, both question types, and track notes", () => {
    const published = dataEngineering!.modules.flatMap((module) =>
      module.lessons.filter((lesson) => lesson.status === "published"),
    );
    assert.equal(published.length, 40);
    for (const lesson of published) {
      assert.ok(lesson.body.length > 1000, lesson.id);
      const types = new Set(lesson.quiz.questions.map((question) => question.type));
      assert.ok(types.has("multiple_choice"), lesson.id);
      assert.ok(types.has("short_answer"), lesson.id);
      assert.ok(lesson.trackNotes.employee);
      assert.ok(lesson.trackNotes.client);
      assert.ok(lesson.trackNotes.student);
    }
  });

  it("does not put answer keys on the public lesson", () => {
    const lesson = loadLesson("data-engineering", "models");
    assert.ok(lesson);
    const serialized = JSON.stringify(toPublicLesson(lesson));
    assert.equal(serialized.includes("correctChoiceId"), false);
    assert.equal(serialized.includes("sampleAnswer"), false);
    assert.equal(serialized.includes("user_id as customer_id"), false);
  });

  it("returns null for an outlined lesson", () => {
    const walkthrough = loadLesson("data-engineering", "project-walkthrough");
    assert.equal(walkthrough?.quiz.questions.length, 10);
    assert.equal(loadLesson("agentic-ai", "tool-design"), null);
  });
});
