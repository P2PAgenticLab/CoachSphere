import { expect, test } from "@playwright/test";

test("The DCO facilitation standard lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Dco Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-dco-standard");
  await expect(page.getByRole("heading", { name: "The DCO facilitation standard", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/first rule of the DCO facilitation standard/)).toBeVisible();
});
