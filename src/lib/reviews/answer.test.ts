import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { reviewAnswer } from "./answer";

describe("review answer", () => {
  it("uses the correct choice, every selected choice, or the sample", () => {
    assert.equal(
      reviewAnswer({
        id: "q1",
        type: "multiple_choice",
        prompt: "Where?",
        choices: [
          { id: "a", text: "App Studio" },
          { id: "b", text: "Dev Studio" },
        ],
        correctChoiceId: "b",
        explanation: "Dev Studio holds the ruleset.",
      }),
      "Dev Studio",
    );
    assert.equal(
      reviewAnswer({
        id: "q2",
        type: "multi_select",
        prompt: "Which?",
        choices: [
          { id: "a", text: "One" },
          { id: "b", text: "Two" },
        ],
        correctChoiceIds: ["a", "b"],
        explanation: "Both.",
      }),
      "One; Two",
    );
    assert.equal(
      reviewAnswer({
        id: "q3",
        type: "short_answer",
        prompt: "Why?",
        rubric: "Name the reason.",
        sampleAnswer: "Because the case owns the data.",
        keywords: ["case"],
        explanation: "Ownership.",
      }),
      "Because the case owns the data.",
    );
  });
});
