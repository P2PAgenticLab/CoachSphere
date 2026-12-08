import { expect, test } from "@playwright/test";

test("the Friday checkpoint: the capstone clinic lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Capstone Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-friday-capstone");
  await expect(page.getByRole("heading", { name: "Friday checkpoint: the capstone clinic", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/What does the Friday capstone clinic put on the table/)).toBeVisible();
});
