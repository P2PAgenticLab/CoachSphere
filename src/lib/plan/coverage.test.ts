import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { loadTaxonomy } from "../taxonomy/load";
import { CHECKPOINT_DAYS, COVERAGE_ROLES, FINAL_DAYS, LEARN_DAYS, coverRoles, coverageTable } from "./coverage";

describe("role coverage", () => {
  it("compares each role with a 4-week plan", () => {
    const rows = coverRoles(loadCatalog(), loadTaxonomy().roles);
    assert.deepEqual(
      rows.map((row) => row.id),
      COVERAGE_ROLES.map((role) => role.id),
    );
    for (const row of rows) {
      assert.equal(row.learnGap, Math.max(0, LEARN_DAYS - row.learn));
      assert.equal(row.checkpointGap, Math.max(0, CHECKPOINT_DAYS - row.checkpoints));
      assert.equal(row.finalGap, Math.max(0, FINAL_DAYS - row.finals));
      assert.ok(row.learn >= 0);
    }
    assert.match(coverageTable(rows), /Pega BSA/);
    assert.match(coverageTable(rows), /Analytics engineer/);
  });
});
