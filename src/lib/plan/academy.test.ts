import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { assignAcademyCourses, coursesForRole, type AcademyCourse } from "./academy";
import { buildMonthlyPlan } from "./monthly";

const courses = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "content", "catalog", "pega-academy.json"), "utf8"),
) as AcademyCourse[];

describe("Pega Academy catalog", () => {
  it("lists name, url, duration, level, and role, and attaches BSA courses to plan days", () => {
    assert.ok(courses.length >= 4);
    for (const course of courses) {
      assert.ok(course.name.length > 3);
      assert.ok(course.url.startsWith("https://academy.pega.com/"));
      assert.ok(course.durationHours > 0);
      assert.ok(course.level.length > 0);
      assert.ok(course.roles.length > 0);
    }
    const bsa = coursesForRole(courses, "pega-bsa");
    assert.ok(bsa.some((course) => course.name === "Business Architect"));
    const plan = assignAcademyCourses(buildMonthlyPlan(["Case design", "DCO"]), courses, "pega-bsa");
    assert.ok(plan.sessions.every((session) => session.course?.url.startsWith("https://academy.pega.com/")));
    assert.equal(plan.sessions[0].course?.roles.includes("pega-bsa"), true);
  });
});
