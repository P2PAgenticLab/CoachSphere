import { expect, test } from "@playwright/test";

test("the Handling sponsor objections with evidence lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Sponsor Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-objections");
  await expect(page.getByRole("heading", { name: "Handling sponsor objections with evidence", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/first step in answering a sponsor objection/)).toBeVisible();
});
