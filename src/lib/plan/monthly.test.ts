import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildMonthlyPlan, gradeFinal } from "./monthly";

describe("monthly plan", () => {
  it("builds four weeks with a Friday checkpoint and a final that needs 80 percent", () => {
    const plan = buildMonthlyPlan(["Case design", "DCO", "App Studio"]);
    assert.equal(plan.weeks, 4);
    assert.equal(plan.sessions.length, 20);
    for (let week = 1; week <= 4; week += 1) {
      const days = plan.sessions.filter((session) => session.week === week);
      assert.deepEqual(
        days.map((session) => session.weekday),
        ["Mon", "Tue", "Wed", "Thu", "Fri"],
      );
      assert.equal(days[4].kind, "checkpoint");
      assert.match(days[4].title, /checkpoint/i);
      assert.ok(days.slice(0, 4).every((session) => session.kind === "learn"));
    }
    assert.equal(plan.final.passRatio, 0.8);
    assert.deepEqual(plan.final.topics, ["Case design", "DCO", "App Studio"]);
    assert.equal(gradeFinal(8, 10).passed, true);
    assert.equal(gradeFinal(7, 10).passed, false);
  });
});
