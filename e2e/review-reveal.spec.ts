import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("a due card stays closed until the learner asks for the answer", async ({ page, request }) => {
  const email = `e2e-review-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Review Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  expect(token).toBeTruthy();
  const saved = await request.post(`${api}/v1/me/quizzes`, {
    headers: { Authorization: `Bearer ${token}` },
    data: {
      topic: "functions",
      correct: 0,
      total: 1,
      day_label: "Day 1",
      missed: [
        {
          question_id: "q-return",
          lesson_id: "first-programs",
          prompt: "What should a function return?",
          answer: "A value the caller can use.",
        },
      ],
    },
  });
  expect(saved.ok()).toBeTruthy();

  await page.goto("/reviews");
  await page.getByRole("button", { name: "Show due cards" }).click();
  await expect(page.getByText("What should a function return?")).toBeVisible();
  await expect(page.getByRole("button", { name: "Again" })).toHaveCount(0);
  await page.getByRole("button", { name: "Show the answer" }).click();
  await expect(page.getByText("A value the caller can use.")).toBeVisible();
  await page.getByRole("button", { name: "Good" }).click();
  await expect(page.getByText("Nothing is due.")).toBeVisible();
  await expect(page.getByText("This card returns in 2 days.")).toBeVisible();
});
