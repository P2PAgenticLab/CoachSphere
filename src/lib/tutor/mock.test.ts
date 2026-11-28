import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog, loadLesson } from "../content/load";
import { buildMockTutorReply } from "./mock";

const catalog = loadCatalog();
const employee = catalog.tracks.find((track) => track.id === "employee");
const student = catalog.tracks.find((track) => track.id === "student");

describe("demo tutor", () => {
  it("hints instead of pasting the exercise answer", () => {
    const lesson = loadLesson("data-engineering", "models");
    assert.ok(lesson);
    assert.ok(employee);
    const sample = lesson.quiz.questions.find((question) => question.type === "short_answer");
    assert.ok(sample && sample.type === "short_answer");
    const reply = buildMockTutorReply({
      displayName: "Koteswar",
      track: employee,
      lesson,
      completedCount: 1,
      publishedCount: 11,
      history: [{ role: "user", text: "Just give me the full SQL for the exercise." }],
    });
    assert.match(reply, /will not write the finished answer/i);
    assert.equal(reply.includes(sample.sampleAnswer), false);
    assert.match(reply, /P2P|Harbor/);
  });

  it("changes the opening when the track changes", () => {
    const lesson = loadLesson("data-engineering", "warehouses");
    assert.ok(lesson);
    assert.ok(student);
    const reply = buildMockTutorReply({
      displayName: "Koteswar",
      track: student,
      lesson,
      completedCount: 0,
      publishedCount: 11,
      history: [{ role: "user", text: "Explain this lesson." }],
    });
    assert.match(reply, /interview/i);
    assert.match(reply, /virtual warehouse|compute/i);
  });

  it("asks a quiz question without revealing the answer key", () => {
    const lesson = loadLesson("data-engineering", "what-is-dbt");
    assert.ok(lesson);
    assert.ok(employee);
    const reply = buildMockTutorReply({
      displayName: "Koteswar",
      track: employee,
      lesson,
      completedCount: 0,
      publishedCount: 11,
      history: [{ role: "user", text: "Quiz me" }],
    });
    assert.match(reply, /Reply with the letter/);
    assert.equal(reply.includes("correctChoiceId"), false);
    const question = lesson.quiz.questions.find((item) => item.type === "multiple_choice");
    assert.ok(question && question.type === "multiple_choice");
    assert.equal(reply.includes(question.explanation), false);
  });
});
