import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

async function fits(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test("intake, lesson, quiz, and dashboard fit a phone", async ({ page }) => {
  const email = `mobile-${Date.now()}@p2psofttek.com`;
  await page.goto("/");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByRole("button", { name: "Enter the desk" }).click();

  await page.goto("/intake/conversation");
  await expect(page.getByLabel(/What target role/)).toBeVisible();
  await fits(page);

  await page.goto("/learn/pega/csa-build-path");
  await expect(page.getByRole("tab", { name: "Lesson" })).toBeVisible();
  await fits(page);
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByRole("heading", { name: "Check this lesson" })).toBeVisible();
  await fits(page);

  await page.goto("/signup");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole("heading", { name: "Koteswar" })).toBeVisible();
  await fits(page);
});
