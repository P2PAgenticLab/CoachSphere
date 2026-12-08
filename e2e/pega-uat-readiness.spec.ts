import { expect, test } from "@playwright/test";

test("the UAT readiness for the BSA lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Readiness Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-uat-readiness");
  await expect(page.getByRole("heading", { name: "UAT readiness for the BSA", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/makes a case ready for UAT/)).toBeVisible();
});
