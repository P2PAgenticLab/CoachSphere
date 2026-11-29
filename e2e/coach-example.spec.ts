import { expect, test } from "@playwright/test";

test("the lesson coach walks a worked example only when the page has one", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Example Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  const email = `e2e-example-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Example Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.goto("/learn/python/first-programs");
  await page.getByLabel("Message the coach").fill("Show me a worked example");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("does not have a worked example section yet")).toBeVisible();
});
