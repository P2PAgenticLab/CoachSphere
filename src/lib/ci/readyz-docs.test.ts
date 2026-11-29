import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("cloud run probes", () => {
  it("keeps liveness on /healthz and documents /readyz", () => {
    const doc = fs.readFileSync(path.join(process.cwd(), "docs", "deploy-cloud-run.md"), "utf8");
    assert.match(doc, /GET \/healthz` returns `\{"status":"ok"\}/);
    assert.match(doc, /GET \/readyz/);
    assert.match(doc, /readiness probe/);
    assert.match(doc, /liveness probe/);
  });
});
