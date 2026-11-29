import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { readOfflineLessons, saveOfflineLesson } from "../pwa/offline";

describe("installable offline lessons", () => {
  it("saves a lesson body that can be read without the network", () => {
    const saved = saveOfflineLesson([], {
      subjectId: "python",
      lessonId: "pandas-sql-etl",
      title: "ETL",
      body: "Join in SQL, then check the row count.",
    });
    const raw = JSON.stringify(saved);
    assert.equal(readOfflineLessons(raw)[0].body.includes("SQL"), true);
    assert.equal(readOfflineLessons("not-json").length, 0);
    const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "manifest.webmanifest"), "utf8"));
    assert.equal(manifest.display, "standalone");
    assert.equal(manifest.start_url, "/");
    const worker = fs.readFileSync(path.join(process.cwd(), "public", "sw.js"), "utf8");
    assert.match(worker, /coachsphere-offline-v1/);
  });
});
