import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("a revealed card shows the stored explanation", async ({ page, request }) => {
  const email = `e2e-why-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Why Learner");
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
          question_id: "q-why",
          lesson_id: "first-programs",
          prompt: "What should a function return?",
          answer: "A value the caller can use.",
          explanation: "The caller can use the returned value.",
        },
      ],
    },
  });
  expect(saved.ok()).toBeTruthy();

  await page.goto("/reviews");
  await page.getByRole("button", { name: "Show due cards" }).click();
  await page.getByRole("button", { name: "Show the answer" }).click();
  await expect(page.getByText("Why: The caller can use the returned value.")).toBeVisible();
});
