import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

describe("sqlite to postgres docs", () => {
  it("documents a dry run and a row-count check", () => {
    const doc = fs.readFileSync(path.join(process.cwd(), "docs", "sqlite-to-postgres.md"), "utf8");
    const script = fs.readFileSync(path.join(process.cwd(), "backend", "app", "sqlite_migrate.py"), "utf8");
    assert.match(doc, /dry-run/);
    assert.match(doc, /row count/);
    assert.match(doc, /MIGRATE_CONFIRM=yes/);
    assert.match(doc, /postgresql\+psycopg:\/\//);
    assert.match(script, /dry_run/);
    assert.match(script, /alembic_version/);
  });
});
