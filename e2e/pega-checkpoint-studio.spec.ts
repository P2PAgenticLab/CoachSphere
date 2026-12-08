import { expect, test } from "@playwright/test";

test("the Checkpoint: App Studio lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Studio Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/checkpoint-bsa-studio");
  await expect(page.getByRole("heading", { name: "Checkpoint: App Studio", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/App Studio checkpoint open first/)).toBeVisible();
});
