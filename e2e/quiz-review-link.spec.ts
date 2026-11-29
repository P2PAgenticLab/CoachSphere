import { expect, test } from "@playwright/test";

test("a missed quiz question links to the review deck", async ({ page }) => {
  const email = `e2e-miss-${Date.now()}@p2psofttek.com`;
  await page.goto("/");
  await page.getByLabel("Name").fill("Miss Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/signup");
  await page.getByLabel("Name").fill("Miss Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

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
    else if (await box.count()) await box.fill("not the idea this question wants");
  }
  await page.getByRole("button", { name: "Grade quiz" }).click();
  const review = page.getByRole("link", { name: "Review the questions you missed" });
  await expect(review).toBeVisible();
  await review.click();
  await expect(page).toHaveURL(/\/reviews/);
});
