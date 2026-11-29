import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

test("a learner can export data and delete the account", async ({ page, request }) => {
  const email = `privacy-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole("button", { name: "Download my data" })).toBeVisible();

  const token = await page.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  const exported = await request.get(`${api}/v1/me/export`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(exported.ok()).toBeTruthy();
  const body = await exported.json();
  expect(body.learner.email).toBe(email);
  expect(JSON.stringify(body)).not.toContain("password");

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete account" }).click();
  await expect(page).toHaveURL(/\/$/);
  const gone = await request.get(`${api}/v1/me/export`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(gone.status()).toBe(401);
});
