import { expect, test } from "@playwright/test";

test("the functions lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Functions Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/python/functions-and-return");
  await expect(page.getByRole("heading", { name: "Functions and return" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/no return statement/)).toBeVisible();
});
