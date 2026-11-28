import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inferSkills } from "../taxonomy/infer";
import { loadTaxonomy } from "../taxonomy/load";
import { planLevelsFromInferences, startFromIntake } from "./from-intake";
import { promptFor, startInterview } from "./personal";

const taxonomy = loadTaxonomy();

describe("intake skips questions the profile already answered", () => {
  it("does not ask the target role or a level that the paste already rates", () => {
    const profileText = "Senior analytics engineer. Built dbt models and Snowflake warehouses for five years.";
    const inferences = inferSkills(profileText, taxonomy.skills);
    const knownLevels = planLevelsFromInferences(inferences);
    assert.equal(knownLevels.dbt, "senior");
    assert.equal(knownLevels.snowflake, "intermediate");

    const cold = startInterview({
      profileText,
      currentTitle: "Analytics engineer",
      targetJob: "Data Engineer",
    });
    const warm = startFromIntake({
      profileText,
      currentTitle: "Analytics engineer",
      targetRole: "Data Engineer",
      knownLevels,
    });

    assert.equal(cold.prompt, "What do you want to become?");
    assert.notEqual(warm.prompt, "What do you want to become?");
    assert.equal(warm.prompt, promptFor(warm.interview));
    assert.equal(warm.interview.phase, "hours");
    assert.equal(warm.interview.targetRole, "Data Engineer");
  });
});
