import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { academyUrlError, academyUrlErrors, quizBankErrors } from "./quality";

describe("content quality gate", () => {
  it("requires a ten-question bank with unique prompts, keys, and explanations", () => {
    assert.deepEqual(quizBankErrors(), []);
  });

  it("accepts only well-formed Pega Academy URLs", () => {
    assert.equal(academyUrlError("https://academy.pega.com/mission/business-architect/v4"), null);
    assert.equal(academyUrlError("https://academy.pega.com/"), null);
    assert.match(academyUrlError("http://academy.pega.com/mission") ?? "", /not well formed/);
    assert.match(academyUrlError("https://academy.pega.com/mission with space") ?? "", /not well formed/);
    assert.deepEqual(academyUrlErrors(), []);
  });
});
