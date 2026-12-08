import { expect, test } from "@playwright/test";

test("the Outcome measures lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Measure Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-outcome-measures");
  await expect(page.getByRole("heading", { name: "Outcome measures", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/What does an outcome measure need/)).toBeVisible();
});
