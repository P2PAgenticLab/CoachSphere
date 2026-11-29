import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("due cards appear when the review page opens", async ({ page, request }) => {
  const email = `e2e-auto-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Auto Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  const saved = await request.post(`${api}/v1/me/quizzes`, {
    headers: { Authorization: `Bearer ${token}` },
    data: {
      topic: "functions",
      correct: 0,
      total: 1,
      day_label: "Day 1",
      missed: [
        {
          question_id: "q-auto",
          lesson_id: "first-programs",
          prompt: "When does a loop stop?",
          answer: "When the condition is false.",
        },
      ],
    },
  });
  expect(saved.ok()).toBeTruthy();

  await page.goto("/reviews");
  await expect(page.getByText("When does a loop stop?")).toBeVisible();
  await expect(page.getByRole("button", { name: "Show the answer" })).toBeVisible();
});
