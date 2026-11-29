import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("ops docs", () => {
  it("separates staging from production and documents a confirmed Cloud SQL backup", () => {
    const root = process.cwd();
    const environments = fs.readFileSync(path.join(root, "docs", "environments.md"), "utf8");
    const backup = fs.readFileSync(path.join(root, "docs", "cloud-sql-backup.md"), "utf8");
    const script = fs.readFileSync(path.join(root, "scripts", "cloud_sql_backup.sh"), "utf8");
    assert.match(environments, /staging/);
    assert.match(environments, /production/);
    assert.match(environments, /SEED_DEMO/);
    assert.match(backup, /gcloud sql export sql/);
    assert.match(backup, /gcloud sql import sql/);
    assert.match(script, /BACKUP_CONFIRM/);
    assert.match(script, /gcloud sql export sql/);
    assert.match(script, /gcloud sql import sql/);
  });
});
