import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Quiz } from "../content/types";
import { adaptSchedule, gradeDailyQuiz } from "./daily";

function bank(): Quiz {
  return {
    questions: Array.from({ length: 10 }, (_, index) => ({
      id: `q${index + 1}`,
      type: "multiple_choice" as const,
      prompt: `Question ${index + 1}`,
      choices: [
        { id: "a", text: "right" },
        { id: "b", text: "wrong" },
      ],
      correctChoiceId: "a",
      explanation: `Explanation ${index + 1} names the idea this question checks.`,
    })),
  };
}

function answers(correctCount: number): Record<string, string> {
  const out: Record<string, string> = {};
  for (let index = 1; index <= 10; index += 1) {
    out[`q${index}`] = index <= correctCount ? "a" : "b";
  }
  return out;
}

const days = [
  { day: 1, topic: "Stages", repeated: false },
  { day: 2, topic: "Status", repeated: false },
];

describe("daily quiz grading", () => {
  it("returns an explanation for every question and repeats a topic under 70 percent", () => {
    const grade = gradeDailyQuiz(bank(), answers(6));
    assert.equal(grade.correct, 6);
    assert.equal(grade.total, 10);
    assert.equal(grade.score, 0.6);
    assert.equal(grade.passed, false);
    assert.equal(grade.results.length, 10);
    assert.match(grade.results[0].explanation, /Explanation 1/);
    assert.equal(grade.results[6].correct, false);
    const next = adaptSchedule(days, 1, grade);
    assert.equal(next[1].topic, "Stages");
    assert.equal(next[1].repeated, true);
  });

  it("advances when seven of ten are correct", () => {
    const grade = gradeDailyQuiz(bank(), answers(7));
    assert.equal(grade.passed, true);
    const next = adaptSchedule(days, 1, grade);
    assert.equal(next[1].topic, "Status");
    assert.equal(next[1].repeated, false);
  });
});
