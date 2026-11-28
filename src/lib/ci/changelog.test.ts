import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("changelog", () => {
  it("does not contain unresolved merge conflict markers", () => {
    const text = fs.readFileSync(path.join(process.cwd(), "CHANGELOG.md"), "utf8");
    assert.equal(text.includes("<<<<<<<"), false);
    assert.equal(text.includes(">>>>>>>"), false);
    assert.match(text, /Python fundamentals/);
  });
});
