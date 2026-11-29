import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("a public certificate announces the title and names the PDF", async ({ page, request }) => {
  const email = `e2e-cert-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Cert Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  const headers = { Authorization: `Bearer ${token}` };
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
  const body = (await issued.json()) as { id: string; title: string };
  await page.goto(`/verify/${body.id}`);
  await expect(page.getByRole("heading", { name: body.title })).toBeVisible();
  await expect(page.getByRole("link", { name: `Download the PDF ${body.title}` })).toBeVisible();
  await expect(page.getByRole("button", { name: "Add to LinkedIn, opens a new tab" })).toBeVisible();
});
