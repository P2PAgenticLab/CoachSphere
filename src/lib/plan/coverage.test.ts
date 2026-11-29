import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { loadTaxonomy } from "../taxonomy/load";
import { CHECKPOINT_DAYS, COVERAGE_ROLES, FINAL_DAYS, LEARN_DAYS, MONTH2_ROLES, coverRoles, coverageTable, reportCoverage } from "./coverage";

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

  it("counts month 2 lessons apart from month 1", () => {
    const catalog = {
      subjects: [
        {
          status: "published" as const,
          id: "pega",
          modules: [
            {
              id: "one",
              lessons: [
                { status: "published" as const, id: "day", title: "Day", checkpoint: false, skillIds: ["pega-case-design"], planMonth: 1 as const },
                { status: "published" as const, id: "adv", title: "Advanced day", checkpoint: false, skillIds: ["pega-case-design"], planMonth: 2 as const },
                { status: "published" as const, id: "adv-check", title: "Advanced check", checkpoint: true, skillIds: ["pega-cpba"], planMonth: 2 as const },
                { status: "published" as const, id: "pega-bsa-advanced-final", title: "Pega BSA advanced final", checkpoint: false, skillIds: ["pega-cpba"], planMonth: 2 as const },
              ],
            },
          ],
        },
      ],
    };
    const roles = [{ id: "pega-bsa", skills: [{ id: "pega-case-design" }, { id: "pega-cpba" }] }];
    const month1 = coverRoles(catalog as never, roles as never, MONTH2_ROLES, 1);
    const month2 = coverRoles(catalog as never, roles as never, MONTH2_ROLES, 2);
    assert.equal(month1[0].learn, 1);
    assert.equal(month1[0].finals, 0);
    assert.equal(month2[0].learn, 1);
    assert.equal(month2[0].checkpoints, 1);
    assert.equal(month2[0].finals, 1);
    assert.equal(month2[0].learnGap, 15);
    assert.match(reportCoverage(), /Month 2 advanced/);
  });
});
