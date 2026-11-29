import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const workflow = fs.readFileSync(path.join(process.cwd(), ".github", "workflows", "ci.yml"), "utf8");

describe("pull request CI", () => {
  it("runs the Node suite, lint, and the API tests on every pull request", () => {
    assert.match(workflow, /pull_request:/);
    assert.match(workflow, /npm test/);
    assert.match(workflow, /Content quality gate/);
    assert.match(workflow, /Role coverage/);
    assert.match(workflow, /scripts\/coverage-report\.ts/);
    assert.match(workflow, /src\/lib\/content\/quality\.test\.ts/);
    assert.match(workflow, /npm run lint/);
    assert.match(workflow, /python -m pytest/);
    assert.match(workflow, /node-version: 22/);
    assert.match(workflow, /python-version: "3.12"/);
    assert.match(workflow, /image: postgres:16/);
    assert.match(workflow, /postgresql\+asyncpg:\/\//);
    assert.match(workflow, /npm run test:e2e/);
    assert.match(workflow, /name: Web build/);
    assert.match(workflow, /npm run build/);
    assert.match(workflow, /npm audit --audit-level=high/);
    assert.match(workflow, /pip-audit/);
    assert.match(workflow, /bandit -r backend\/app/);
    assert.match(workflow, /python -m app.secret_scan/);
    const dependabot = fs.readFileSync(path.join(process.cwd(), ".github", "dependabot.yml"), "utf8");
    assert.match(dependabot, /package-ecosystem: npm/);
    assert.match(dependabot, /package-ecosystem: pip/);
    assert.match(dependabot, /package-ecosystem: github-actions/);
    assert.match(dependabot, /version-update:semver-major/);
    assert.match(dependabot, /npm-minor-patch/);
    assert.match(dependabot, /pip-minor-patch/);
    assert.match(dependabot, /github-actions-minor-patch/);
    assert.match(dependabot, /update-types:\n          - "minor"\n          - "patch"/);
  });
});
