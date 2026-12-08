import { expect, test } from "@playwright/test";

test("the Friday mixed drill across the BSA path lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Drill Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-friday-drill");
  await expect(page.getByRole("heading", { name: "Friday mixed drill across the BSA path", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/keep as its unit/)).toBeVisible();
});
