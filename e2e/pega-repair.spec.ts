import { expect, test } from "@playwright/test";

test("the Repairing a broken case design lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Repair Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-repair");
  await expect(page.getByRole("heading", { name: "Repairing a broken case design", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/first step in repairing/)).toBeVisible();
});
