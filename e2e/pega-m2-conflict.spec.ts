import { expect, test } from "@playwright/test";

test("the Stakeholder conflict drill lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Conflict Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-conflict");
  await expect(page.getByRole("heading", { name: "Stakeholder conflict drill", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/first move in a stakeholder conflict/)).toBeVisible();
});
