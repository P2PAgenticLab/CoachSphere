import { expect, test } from "@playwright/test";

test("the Negotiating scope in the room lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Scope Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-negotiation");
  await expect(page.getByRole("heading", { name: "Negotiating scope in the room", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/rule for a new item entering scope/)).toBeVisible();
});
