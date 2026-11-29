import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { findOperation } from "../api/generated";

describe("generated API client", () => {
  it("matches the published OpenAPI document for health", () => {
    const spec = JSON.parse(fs.readFileSync(path.join(process.cwd(), "docs", "openapi.json"), "utf8")) as {
      paths: Record<string, Record<string, { operationId?: string }>>;
    };
    const health = findOperation("healthz_healthz_get");
    assert.equal(health.method, "GET");
    assert.equal(health.path, "/healthz");
    assert.equal(spec.paths["/healthz"].get.operationId, "healthz_healthz_get");
    assert.ok(spec.paths["/v1/me/profile"]);
  });
});
