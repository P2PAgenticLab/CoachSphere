import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("an admin opens a learner's progress dashboard from the list", async ({ page, request }) => {
  const email = `e2e-progress-${Date.now()}@p2psofttek.com`;
  const signup = await request.post(`${api}/v1/auth/signup`, {
    data: { email, password: "super-secret", display_name: "Progress Learner" },
  });
  expect(signup.ok()).toBeTruthy();
  const learner = (await signup.json()) as { token: string };
  const headers = { Authorization: `Bearer ${learner.token}`, "Content-Type": "application/json" };

  const plan = await request.post(`${api}/v1/me/plan`, {
    headers,
    data: {
      title: "4-week Pega BSA",
      days: [
        { id: "d1", title: "Case design", topic: "case design", date: "2026-11-27", kind: "learn", completed: true },
        { id: "d2", title: "DCO", topic: "dco", date: "2026-11-28", kind: "learn", completed: false },
      ],
    },
  });
  expect(plan.ok()).toBeTruthy();
  const quiz = await request.post(`${api}/v1/me/quizzes`, {
    headers,
    data: { topic: "case design", correct: 2, total: 10, day_label: "Week 1 Tuesday" },
  });
  expect(quiz.ok()).toBeTruthy();

  await page.goto("/signup");
  await page.getByLabel("Name").fill("Progress Admin");
  await page.getByLabel("Email").fill("e2e-progress-admin@p2psofttek.com");
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.goto("/admin");
  const row = page.getByRole("row", { name: new RegExp(email) });
  await expect(row).toBeVisible();
  await expect(row).toContainText("4-week Pega BSA");
  await row.getByRole("button", { name: "View" }).click();

  const panel = page.getByLabel("Progress for Progress Learner");
  await expect(panel).toBeVisible();
  await expect(panel).toContainText("4-week Pega BSA");
  await expect(panel).toContainText("case design");
  await expect(panel.getByRole("button", { name: "Close" })).toBeVisible();
});
