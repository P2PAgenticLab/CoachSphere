import { expect, test } from "@playwright/test";

test("the Sprint review evidence, not opinion lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Sprint Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-sprint-review");
  await expect(page.getByRole("heading", { name: "Sprint review evidence, not opinion", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/counts as evidence in a sprint review/)).toBeVisible();
});
