import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { CATALOG_CACHE_CONTROL } from "./http-cache";

describe("catalog cache", () => {
  it("tells browsers and the CDN to reuse catalog responses", () => {
    assert.equal(CATALOG_CACHE_CONTROL, "public, max-age=300");
    const catalog = fs.readFileSync(path.join(process.cwd(), "src/app/api/catalog/route.ts"), "utf8");
    const lesson = fs.readFileSync(
      path.join(process.cwd(), "src/app/api/lessons/[subjectId]/[lessonId]/route.ts"),
      "utf8",
    );
    assert.match(catalog, /CATALOG_CACHE_CONTROL/);
    assert.match(lesson, /CATALOG_CACHE_CONTROL/);
    assert.match(fs.readFileSync(path.join(process.cwd(), "src/lib/content/cached.ts"), "utf8"), /use cache/);
  });
});
