import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

function questions() {
  const rows = [];
  for (let index = 1; index <= 10; index += 1) {
    if (index === 10) {
      rows.push({
        id: `q${index}`,
        type: "short_answer",
        prompt: `Why does check ${index} matter?`,
        keywords: ["warehouse", "test"],
        explanation: "The check fails the run when the rows are wrong.",
      });
    } else {
      rows.push({
        id: `q${index}`,
        type: "multiple_choice",
        prompt: `Where does step ${index} run?`,
        choices: ["In the warehouse", "In the git commit"],
        answer: "a",
        explanation: "The warehouse executes the SQL.",
      });
    }
  }
  return rows;
}

test("month 2 stays locked until the certificate", async ({ page, request }) => {
  const email = `e2e-month2-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Month Two");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.getByLabel("Month 2 role").selectOption("pega-bsa");
  await page.getByRole("button", { name: "Start month 2" }).click();
  await expect(page.getByText("Month 2 opens after the month 1 certificate")).toBeVisible();

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const quiz = await request.post(`${api}/v1/me/quizzes`, {
    headers,
    data: { topic: "final", correct: 8, total: 10, day_label: "Final" },
  });
  expect(quiz.ok()).toBeTruthy();
  const issued = await request.post(`${api}/v1/me/certificates`, {
    headers,
    data: { track: "pega-bsa" },
  });
  expect(issued.ok()).toBeTruthy();

  await page.getByRole("button", { name: "Start month 2" }).click();
  await expect(page.getByText("Month 2 — Pega BSA").first()).toBeVisible();
});

test("the interview track scores a STAR answer", async ({ page }) => {
  await page.goto("/interview-track");
  await page.getByRole("button", { name: "Show the two-week plan" }).click();
  await expect(page.getByText("Week 1 Mon · mock")).toBeVisible();
  await page.getByLabel("STAR answer").fill("The sponsor asked for an outcome. I played back the path. We agreed the scope.");
  await page.getByRole("button", { name: "Score with the rubric" }).click();
  await expect(page.getByText("The four beats are present.")).toBeVisible();
  await expect(page.getByText("situation: Heard situation.")).toBeVisible();
});

test("a draft is reviewed before it can be published", async ({ page }) => {
  const email = "e2e-admin@p2psofttek.com";
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Review Admin");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  const body = `${"A staging model keeps raw names out of the mart. ".repeat(40)}`;
  const document = [
    "id: e2e-review-orders",
    "title: E2E review orders",
    "summary: One staging model for the orders grain.",
    `body: ${JSON.stringify(body)}`,
    "questions:",
    ...questions().flatMap((question) => {
      if (question.type === "short_answer") {
        return [
          `  - id: ${question.id}`,
          "    type: short_answer",
          `    prompt: ${question.prompt}`,
          "    keywords: [warehouse, test]",
          `    explanation: ${question.explanation}`,
        ];
      }
      return [
        `  - id: ${question.id}`,
        "    type: multiple_choice",
        `    prompt: ${question.prompt}`,
        "    choices: [In the warehouse, In the git commit]",
        "    answer: a",
        `    explanation: ${question.explanation}`,
      ];
    }),
  ].join("\n");

  await page.goto("/admin/content");
  await page.locator("#import-document").fill(document);
  await page.getByRole("button", { name: "Import" }).click();
  await expect(page.getByText("Saved as a draft for review.")).toBeVisible();
  await page.getByRole("button", { name: "Refresh drafts" }).click();
  const draft = page.getByText("E2E review orders · draft");
  await expect(draft).toBeVisible();
  await draft.locator("xpath=..").getByRole("button", { name: "Publish" }).click();
  await expect(page.getByText("That review step was rejected.")).toBeVisible();
  await draft.locator("xpath=..").getByRole("button", { name: "Mark reviewed" }).click();
  await expect(page.getByText("Marked reviewed.")).toBeVisible();
  const reviewed = page.getByText("E2E review orders · reviewed");
  await expect(reviewed).toBeVisible();
  await reviewed.locator("xpath=..").getByRole("button", { name: "Publish" }).click();
  await expect(page.getByText("Marked published.")).toBeVisible();
  await expect(page.getByText("E2E review orders · reviewed")).toHaveCount(0);
});
