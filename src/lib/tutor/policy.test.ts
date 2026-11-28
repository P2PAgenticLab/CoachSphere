import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classifyLearnerIntent, shouldWithholdSolution } from "./policy";

describe("tutor hint policy", () => {
  it("classifies quiz, hint, solution, and progress asks", () => {
    assert.equal(classifyLearnerIntent("Can you quiz me on this?"), "quiz");
    assert.equal(classifyLearnerIntent("I'm stuck, give me a hint"), "hint");
    assert.equal(classifyLearnerIntent("Just show me the full SQL"), "solution");
    assert.equal(classifyLearnerIntent("How far am I?"), "progress");
    assert.equal(classifyLearnerIntent("What is a virtual warehouse?"), "explain");
  });

  it("withholds the finished answer only while an exercise is in progress", () => {
    assert.equal(shouldWithholdSolution(true, "solution"), true);
    assert.equal(shouldWithholdSolution(true, "hint"), true);
    assert.equal(shouldWithholdSolution(true, "explain"), false);
    assert.equal(shouldWithholdSolution(false, "solution"), false);
  });
});
