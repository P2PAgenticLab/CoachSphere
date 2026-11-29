import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("sign up, intake, plan, quiz, dashboard, and certificate", async ({ page, request }) => {
  const email = `e2e-${Date.now()}@p2psofttek.com`;

  await page.goto("/");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/signup");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.goto("/intake/conversation");
  await page.getByLabel("What target role should this plan aim at?").fill("Pega Business Architect");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel(/Which technologies/).fill("Salesforce 3 years, Pega 0 years");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "intermediate" }).click();
  await page.getByRole("button", { name: "beginner" }).click();
  await expect(page.getByRole("heading", { name: "Demo coach plan" })).toBeVisible();

  await page.goto("/learn/pega/csa-build-path");
  await page.getByRole("tab", { name: "Quiz" }).click();
  const blocks = page.locator("fieldset");
  const count = await blocks.count();
  expect(count).toBeGreaterThan(0);
  for (let index = 0; index < count; index += 1) {
    const block = blocks.nth(index);
    const radio = block.locator("input[type=radio]").first();
    const box = block.locator("textarea");
    if (await radio.count()) await radio.check();
    else if (await box.count()) await box.fill("The team's ruleset, and App Studio first.");
  }
  await page.getByRole("button", { name: "Grade quiz" }).click();
  await expect(page.getByText(/of \d+ held/)).toBeVisible();

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  expect(token).toBeTruthy();
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const plan = await request.post(`${api}/v1/me/plan`, {
    headers,
    data: {
      title: "4-week Pega BSA",
      days: [{ id: "d1", title: "Case design", topic: "case", date: "2026-11-30", kind: "learn" }],
    },
  });
  expect(plan.ok()).toBeTruthy();
  const quiz = await request.post(`${api}/v1/me/quizzes`, {
    headers,
    data: { topic: "final", correct: 8, total: 10, day_label: "Final" },
  });
  expect(quiz.ok()).toBeTruthy();

  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "Koteswar" })).toBeVisible();
  await expect(page.getByText("4-week Pega BSA")).toBeVisible();
  await page.getByLabel("Certificate track").selectOption("pega-bsa");
  await page.getByRole("button", { name: "Issue certificate" }).click();
  await expect(page).toHaveURL(/\/verify\//);
  await expect(page.getByRole("heading", { name: "Certificate check" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Pega BSA/ })).toBeVisible();
  await expect(page.getByText("Issued by P2P Softtek LLC")).toBeVisible();
  await expect(page.getByText(/80 percent ·/)).toBeVisible();
});
