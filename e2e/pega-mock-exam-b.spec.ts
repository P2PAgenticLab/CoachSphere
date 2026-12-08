import { expect, test } from "@playwright/test";

test("the CPBA mock exam B lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Exam Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-mock-exam-b");
  await expect(page.getByRole("heading", { name: "CPBA mock exam B", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/mock exam B differ from mock exam A/)).toBeVisible();
});
