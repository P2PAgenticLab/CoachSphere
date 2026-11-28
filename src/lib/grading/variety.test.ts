import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { gradeQuestion } from "./grade";
import { orderQuestions, questionsForDay } from "./variety";
import type { QuizQuestion } from "../content/types";

const bank = Array.from({ length: 20 }, (_, index) => ({ id: `q${index}` }));

describe("question variety", () => {
  it("orders questions from a seed and changes the order when the seed changes", () => {
    const monday = orderQuestions(bank, "2026-11-30").map((question) => question.id);
    const again = orderQuestions(bank, "2026-11-30").map((question) => question.id);
    const tuesday = orderQuestions(bank, "2026-12-01").map((question) => question.id);
    assert.deepEqual(monday, again);
    assert.notDeepEqual(monday, tuesday);
    assert.equal(new Set(monday).size, bank.length);
  });

  it("does not repeat yesterday's questions when the bank is large enough", () => {
    const monday = questionsForDay(bank, "day-1", [], 10);
    const tuesday = questionsForDay(
      bank,
      "day-2",
      monday.map((question) => question.id),
      10,
    );
    const overlap = tuesday.filter((question) => monday.some((item) => item.id === question.id));
    assert.equal(tuesday.length, 10);
    assert.equal(overlap.length, 0);
  });

  it("grades a scenario and a multi-select question", () => {
    const scenario: QuizQuestion = {
      id: "scene",
      type: "scenario",
      scenario: "A case is waiting on the customer.",
      prompt: "Which status should the report filter on?",
      choices: [
        { id: "a", text: "The status the life cycle writes" },
        { id: "b", text: "A status that was never set" },
      ],
      correctChoiceId: "a",
      explanation: "The report can only filter on a status the case writes.",
    };
    const multi: QuizQuestion = {
      id: "many",
      type: "multi_select",
      prompt: "Which two belong in a decision table?",
      choices: [
        { id: "a", text: "A condition" },
        { id: "b", text: "A result" },
        { id: "c", text: "A password" },
      ],
      correctChoiceIds: ["a", "b"],
      explanation: "A table is conditions and results.",
    };
    assert.equal(gradeQuestion(scenario, "a").correct, true);
    assert.equal(gradeQuestion(scenario, "b").correct, false);
    assert.equal(gradeQuestion(multi, "b,a").correct, true);
    assert.equal(gradeQuestion(multi, "a").correct, false);
    assert.equal(gradeQuestion(multi, "a,b,c").correct, false);
  });
});
