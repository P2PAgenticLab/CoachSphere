import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadLesson } from "../content/load";
import type { MultipleChoiceQuestion, ShortAnswerQuestion } from "../content/types";
import { gradeMultipleChoice, gradeQuiz, gradeShortAnswerHeuristic } from "./grade";

const shortQuestion: ShortAnswerQuestion = {
  id: "sample",
  type: "short_answer",
  prompt: "Write the join.",
  rubric: "Use both refs and the customer key.",
  sampleAnswer: "from {{ ref('stg_orders') }} join {{ ref('stg_customers') }} using (customer_id)",
  keywords: ["ref('stg_orders')", "ref('stg_customers')", "customer_id"],
  explanation: "Both parents need ref.",
};

describe("quiz grading", () => {
  it("marks the correct multiple choice and rejects a wrong one", () => {
    const lesson = loadLesson("data-engineering", "what-is-dbt");
    assert.ok(lesson);
    const question = lesson.quiz.questions.find(
      (item): item is MultipleChoiceQuestion => item.type === "multiple_choice",
    );
    assert.ok(question);
    assert.equal(gradeMultipleChoice(question, question.correctChoiceId).correct, true);
    const wrong = question.choices.find((choice) => choice.id !== question.correctChoiceId);
    assert.ok(wrong);
    assert.equal(gradeMultipleChoice(question, wrong.id).correct, false);
    assert.equal(gradeMultipleChoice(question, "missing").score, 0);
  });

  it("scores short answers from required ideas, ignoring case and spacing", () => {
    const blank = gradeShortAnswerHeuristic(shortQuestion, "   ");
    assert.equal(blank.correct, false);
    assert.equal(blank.score, 0);

    const partial = gradeShortAnswerHeuristic(shortQuestion, "I would ref('stg_orders') only");
    assert.equal(partial.correct, false);
    assert.ok(partial.score > 0 && partial.score < 1);
    assert.match(partial.feedback, /missing/i);

    const full = gradeShortAnswerHeuristic(
      shortQuestion,
      "FROM {{ ref( 'stg_orders' ) }} JOIN {{ ref('stg_customers') }} ON customer_id",
    );
    assert.equal(full.correct, true);
    assert.equal(full.score, 1);
  });

  it("passes a lesson quiz at two of three correct", () => {
    const lesson = loadLesson("data-engineering", "warehouses");
    assert.ok(lesson);
    const answers: Record<string, string> = {};
    for (const question of lesson.quiz.questions) {
      answers[question.id] =
        question.type === "multiple_choice" ? question.correctChoiceId : "the jobs would queue and cannot suspend separately";
    }
    const graded = gradeQuiz(lesson.quiz, answers);
    assert.equal(graded.total, 10);
    assert.equal(graded.correct >= 2, true);
    assert.equal(graded.passed, graded.correct / graded.total >= 2 / 3);

    const failed = gradeQuiz(lesson.quiz, {});
    assert.equal(failed.correct, 0);
    assert.equal(failed.passed, false);
  });
});
