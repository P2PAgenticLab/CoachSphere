import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { describe, it } from "node:test";
import { loadCatalog, loadLesson } from "./load";
import { toPublicLesson } from "./public";
import { buildLabScript, scoreLab } from "../labs/script";

const solution = `def count_words(text):
    if not str(text).strip():
        return 0
    return len(str(text).split())
`;

describe("Python coding labs", () => {
  it("attaches two hidden-test labs to every Python lesson", () => {
    const catalog = loadCatalog();
    const python = catalog.subjects.find((subject) => subject.id === "python");
    assert.ok(python);
    const lessons = python.modules.flatMap((module) => module.lessons);
    assert.ok(lessons.length >= 10);
    for (const lesson of lessons) {
      assert.equal(lesson.status, "published");
      if (lesson.status !== "published") continue;
      assert.equal(lesson.codingLabs?.length, 2, lesson.id);
      for (const lab of lesson.codingLabs ?? []) {
        assert.ok(lab.tests.length >= 2, lab.id);
        assert.equal(lab.prompt.includes(lab.tests[0].code), false);
      }
    }
  });

  it("keeps the test source off the visible prompt and grades a solution in-process", () => {
    const lesson = loadLesson("python", "first-programs");
    assert.ok(lesson);
    const lab = lesson.codingLabs?.[0];
    assert.ok(lab);
    const script = buildLabScript(solution, lab.tests);
    assert.equal(script.includes("exec(_payload"), true);
    const raw = execFileSync("python3", ["-c", "import json,sys\nns={}\nexec(sys.stdin.read(), ns)\nprint(json.dumps(ns['results']))"], {
      input: script,
      encoding: "utf8",
    });
    const results = JSON.parse(raw) as { id: string; ok: boolean }[];
    assert.equal(results.some((result) => result.id === "*"), false);
    const score = scoreLab(results, lab.tests);
    assert.equal(score.passed, score.total);
    const starter = execFileSync("python3", ["-c", "import json,sys\nns={}\nexec(sys.stdin.read(), ns)\nprint(json.dumps(ns['results']))"], {
      input: buildLabScript(lab.starter, lab.tests),
      encoding: "utf8",
    });
    const starterScore = scoreLab(JSON.parse(starter), lab.tests);
    assert.ok(starterScore.passed < starterScore.total);
    const serialized = JSON.stringify(toPublicLesson(lesson));
    assert.equal(serialized.includes("count_words('')"), true);
  });
});
