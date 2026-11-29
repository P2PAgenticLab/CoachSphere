import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("playwright targets", () => {
  it("uses E2E_WEB_URL and E2E_API_URL and does not hardcode the local API", () => {
    const root = process.cwd();
    const config = fs.readFileSync(path.join(root, "playwright.config.ts"), "utf8");
    const targets = fs.readFileSync(path.join(root, "e2e", "targets.ts"), "utf8");
    assert.match(config, /againstDeployment/);
    assert.match(targets, /E2E_API_URL/);
    assert.match(targets, /E2E_WEB_URL/);
    assert.equal(config.includes("127.0.0.1:8092"), false);
    for (const file of fs.readdirSync(path.join(root, "e2e"))) {
      if (!file.endsWith(".ts")) continue;
      const text = fs.readFileSync(path.join(root, "e2e", file), "utf8");
      assert.equal(text.includes("127.0.0.1:8092"), false, file);
    }
  });
});
