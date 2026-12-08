import { expect, test } from "@playwright/test";

test("the CPBA mock exam A lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Exam Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-mock-exam-a");
  await expect(page.getByRole("heading", { name: "CPBA mock exam A", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/CPBA mock exam A run/)).toBeVisible();
});
