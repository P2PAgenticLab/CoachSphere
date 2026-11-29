import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const root = process.cwd();

describe("supervisor DAG", () => {
  it("names six roles, the skill folder, and the ledger columns", () => {
    const dag = fs.readFileSync(path.join(root, "docs/supervisor/dag.md"), "utf8");
    assert.match(dag, /Solution architect/);
    assert.match(dag, /Senior designer/);
    assert.match(dag, /Implementer/);
    assert.match(dag, /Reviewer/);
    assert.match(dag, /Supervisor/);
    assert.match(dag, /Stop/);
    assert.match(dag, /docs\/supervisor\/skills\/README\.md/);
    assert.match(dag, /retro-NN\.md/);
    const ledger = fs.readFileSync(path.join(root, "docs/supervisor/features.md"), "utf8");
    for (const column of ["Feature", "ADR", "PRs", "Review", "Tests added", "Deploy run", "Live", "Skills used"]) {
      assert.match(ledger, new RegExp(column));
    }
    const architect = fs.readFileSync(path.join(root, "docs/supervisor/roles/01-solution-architect.md"), "utf8");
    assert.match(architect, /principal-application-architect\.md/);
    assert.match(architect, /agentic-app-architect\.md/);
    assert.match(architect, /agentic-learning-app-builder\.md/);
    assert.match(architect, /llm-api-cloud-run-production\.md/);
    const designer = fs.readFileSync(path.join(root, "docs/supervisor/roles/02-senior-designer.md"), "utf8");
    assert.match(designer, /ai-research-phd-level\.md/);
    const implementer = fs.readFileSync(path.join(root, "docs/supervisor/roles/03-implementer.md"), "utf8");
    assert.match(implementer, /senior-software-engineer\.md/);
    const reviewer = fs.readFileSync(path.join(root, "docs/supervisor/roles/04-reviewer-tester.md"), "utf8");
    assert.match(reviewer, /E2E_WEB_URL/);
    const supervisor = fs.readFileSync(path.join(root, "docs/supervisor/roles/05-supervisor.md"), "utf8");
    assert.match(supervisor, /CHANGELOG\.md/);
    const stop = fs.readFileSync(path.join(root, "docs/supervisor/roles/06-stop.md"), "utf8");
    assert.match(stop, /1 through 100/);
  });
});
