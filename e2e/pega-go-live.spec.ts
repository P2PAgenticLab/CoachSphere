import { expect, test } from "@playwright/test";

test("the Go-live readiness for the BSA lesson is published and quizzable", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Release Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/bsa-go-live");
  await expect(page.getByRole("heading", { name: "Go-live readiness for the BSA", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await page.getByRole("tab", { name: "Quiz" }).click();
  await expect(page.getByText(/What does the BSA sign at go-live/)).toBeVisible();
});
