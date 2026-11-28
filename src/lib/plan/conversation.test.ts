import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { walkConversation } from "./conversation";

const profiles = [
  {
    id: "pega-bsa",
    answers: ["Pega Business Architect", "Salesforce 3 years, Pega 0 years", "intermediate", "beginner"],
    goal: "Target role: Pega Business Architect. Technologies: Salesforce for 3 years at intermediate level; Pega for 0 years at beginner level.",
    levelPrompt: "What is your level in Salesforce: beginner, intermediate, or senior?",
  },
  {
    id: "pega-csa",
    answers: ["Pega System Architect", "Pega platform 1 year", "beginner"],
    goal: "Target role: Pega System Architect. Technologies: Pega platform for 1 year at beginner level.",
    levelPrompt: "What is your level in Pega platform: beginner, intermediate, or senior?",
  },
  {
    id: "python-backend",
    answers: ["Python backend engineer", "SQL 2 years, Python 0 years", "intermediate", "beginner"],
    goal: "Target role: Python backend engineer. Technologies: SQL for 2 years at intermediate level; Python for 0 years at beginner level.",
    levelPrompt: "What is your level in SQL: beginner, intermediate, or senior?",
  },
  {
    id: "data-engineer",
    answers: ["Data engineer", "dbt 1 year, Snowflake 4 years", "beginner", "intermediate"],
    goal: "Target role: Data engineer. Technologies: dbt for 1 year at beginner level; Snowflake for 4 years at intermediate level.",
    levelPrompt: "What is your level in dbt: beginner, intermediate, or senior?",
  },
];

describe("conversational intake", () => {
  for (const profile of profiles) {
    it(`walks the ${profile.id} question flow into a plan goal`, () => {
      const walked = walkConversation(profile.answers);
      assert.equal(walked.prompts[0], "What target role should this plan aim at?");
      assert.match(walked.prompts[1], /technologies/i);
      assert.equal(walked.prompts[2], profile.levelPrompt);
      assert.equal(walked.goal, profile.goal);
    });
  }
});
