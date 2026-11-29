import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("the lesson nav shows how many review cards are due", async ({ page, request }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Nav Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  const email = `e2e-nav-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Nav Learner");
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
          question_id: "q-nav",
          lesson_id: "first-programs",
          prompt: "What should a function return?",
          answer: "A value.",
        },
      ],
    },
  });
  expect(saved.ok()).toBeTruthy();

  await page.goto("/learn/pega/csa-build-path");
  await expect(page.getByRole("link", { name: "Reviews (1)" })).toBeVisible();
});
