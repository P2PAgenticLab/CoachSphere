import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const pages = ["/", "/login", "/signup", "/interview-track"];

function month2BySubject(): Map<string, string[]> {
  const root = path.join(process.cwd(), "content", "subjects");
  const grouped = new Map<string, string[]>();
  for (const subject of fs.readdirSync(root)) {
    const subjectDir = path.join(root, subject);
    if (!fs.statSync(subjectDir).isDirectory()) continue;
    const routes: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".json") && full.includes(`${path.sep}lessons${path.sep}`)) {
          const raw = fs.readFileSync(full, "utf8");
          if (/"planMonth"\s*:\s*2/.test(raw)) routes.push(`/learn/${subject}/${path.basename(entry.name, ".json")}`);
        }
      }
    };
    walk(subjectDir);
    if (routes.length) grouped.set(subject, routes.sort());
  }
  return grouped;
}

async function expectNoSeriousViolations(page: Page, label: string) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((item) => item.impact === "serious" || item.impact === "critical");
  expect(serious, `${label}\n${JSON.stringify(serious, null, 2)}`).toEqual([]);
}

for (const route of pages) {
  test(`${route} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(route);
    await expectNoSeriousViolations(page, route);
  });
}

for (const [subject, routes] of month2BySubject()) {
  test(`${subject} month 2 lessons have no serious accessibility violations`, async ({ page }) => {
    test.setTimeout(Math.max(120_000, routes.length * 20_000));
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "coachsphere.learner.v1",
        JSON.stringify({
          displayName: "Aria",
          trackId: "employee",
          completedLessonIds: [],
          quizResults: {},
        }),
      );
    });
    expect(routes.length).toBeGreaterThan(0);
    for (const route of routes) {
      await page.goto(route);
      await expect(page.getByRole("button", { name: "Save for offline" })).toBeVisible();
      await expectNoSeriousViolations(page, route);
    }
  });
}
