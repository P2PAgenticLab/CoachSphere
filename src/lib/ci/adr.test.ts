import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("architecture review", () => {
  it("records the current system, five risks, and the pull request checklist", () => {
    const adr = fs.readFileSync(path.join(process.cwd(), "docs", "adr", "0001-architecture.md"), "utf8");
    const template = fs.readFileSync(path.join(process.cwd(), ".github", "PULL_REQUEST_TEMPLATE.md"), "utf8");
    assert.match(adr, /FastAPI/);
    assert.match(adr, /Next\.js/);
    assert.match(adr, /Cloud Run/);
    assert.match(adr, /Top 5 risks/);
    assert.match(adr, /Cepeda/);
    assert.match(adr, /Bloom/);
    assert.match(adr, /LLM01/);
    assert.match(template, /Senior engineer/);
    assert.match(template, /Architect and principal/);
    assert.match(template, /Agentic and learning app/);
    assert.match(template, /PhD \/ research/);
  });
});
