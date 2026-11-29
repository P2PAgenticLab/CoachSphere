import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("mark all read clears every notification", async ({ page, request }) => {
  const email = `e2e-note-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Note Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  const today = new Date().toISOString().slice(0, 10);
  const saved = await request.post(`${api}/v1/me/plan`, {
    headers: { Authorization: `Bearer ${token}` },
    data: {
      title: "Notice plan",
      days: [{ id: "d1", title: "Case design", topic: "case", date: today, kind: "learn" }],
    },
  });
  expect(saved.ok()).toBeTruthy();

  await page.goto("/notifications");
  await expect(page.getByRole("button", { name: "Mark all read" })).toBeVisible();
  await page.getByRole("button", { name: "Mark all read" }).click();
  await expect(page.getByRole("button", { name: "Mark read" })).toHaveCount(0);
  await expect(page.getByText("Read").first()).toBeVisible();
});
