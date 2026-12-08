import { expect, test } from "@playwright/test";

test("the Turning demo feedback into stories lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Demo Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-m2-demo-feedback");
  await expect(page.getByRole("heading", { name: "Turning demo feedback into stories", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/first step in converting demo feedback/)).toBeVisible();
});
