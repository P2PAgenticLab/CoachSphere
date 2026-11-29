import { expect, test } from "@playwright/test";

test("a pasted resume shows gaps and can feed the plan", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await page.goto("/gaps");
  await page.getByLabel("Target role").selectOption("data-engineer");
  await page.getByLabel("Resume", { exact: true }).fill("Built dbt models for five years.");
  await page.getByRole("button", { name: "Analyze" }).click();
  await expect(page.getByRole("heading", { name: /Data Engineer/ })).toBeVisible();
  await expect(page.getByText("SQL:")).toBeVisible();
  await page.getByRole("link", { name: "Use these gaps in the plan" }).click();
  await expect(page).toHaveURL(/\/plan/);
  await expect(page.getByLabel("Resume or LinkedIn summary")).toHaveValue(/dbt models/);
  const goal = page.getByLabel("Goal");
  await expect(goal).toHaveValue("data-engineer");
  const labels = await goal.locator("option").allTextContents();
  expect(labels).toContain("Analytics engineer");
  expect(labels).toContain("Pega BSA");
  expect(labels.join("\n")).not.toMatch(/BSA outcome|BSA scope|BSA stories|BSA studio|month 2/i);
  expect(labels.some((label) => label.includes("advanced"))).toBe(false);
});
