import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("the dashboard names how many review cards are due", async ({ page, request }) => {
  const email = `e2e-due-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Due Learner");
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
          question_id: "q-due",
          lesson_id: "first-programs",
          prompt: "What should a function return?",
          answer: "A value.",
        },
      ],
    },
  });
  expect(saved.ok()).toBeTruthy();

  await page.goto("/dashboard");
  await expect(page.getByRole("link", { name: "1 card due" })).toBeVisible();
});
