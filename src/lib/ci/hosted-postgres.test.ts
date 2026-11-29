import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("hosted postgres docs", () => {
  it("documents Neon and Supabase with sslmode, a small pool, and a $0 budget", () => {
    const doc = fs.readFileSync(path.join(process.cwd(), "docs", "deploy-cloud-run.md"), "utf8");
    assert.match(doc, /Neon/);
    assert.match(doc, /Supabase/);
    assert.match(doc, /sslmode=require/);
    assert.match(doc, /DB_POOL_SIZE/);
    assert.match(doc, /DB_MAX_OVERFLOW/);
    assert.match(doc, /pool_pre_ping/);
    assert.match(doc, /--min-instances 0/);
    assert.match(doc, /\$0/);
    assert.match(doc, /--budget-amount=0USD/);
  });
});
