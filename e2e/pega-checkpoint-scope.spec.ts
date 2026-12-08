import { expect, test } from "@playwright/test";

test("the Checkpoint: scope lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Scope Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/checkpoint-bsa-scope");
  await expect(page.getByRole("heading", { name: "Checkpoint: scope", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/scope checkpoint read first/)).toBeVisible();
});
