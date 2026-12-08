import { expect, test } from "@playwright/test";

test("the Acceptance criteria lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Criteria Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-acceptance-criteria");
  await expect(page.getByRole("heading", { name: "Acceptance criteria", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/What makes an acceptance criterion testable/)).toBeVisible();
});
