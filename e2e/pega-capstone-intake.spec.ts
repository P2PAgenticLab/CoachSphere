import { expect, test } from "@playwright/test";

test("the Capstone: an intake case end to end lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Intake Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-capstone-intake");
  await expect(page.getByRole("heading", { name: "Capstone: an intake case end to end", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/What does a capstone pass over a case start with/)).toBeVisible();
});
