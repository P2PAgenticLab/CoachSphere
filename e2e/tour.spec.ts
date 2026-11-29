import { expect, test } from "@playwright/test";

test("the landing names the certificates and the tour can be skipped", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Tracks and certificates" })).toBeVisible();
  await expect(page.getByText(/P2P Softtek certificate/)).toBeVisible();
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("complementary", { name: "Guided tour" })).toBeVisible();
  await page.getByRole("button", { name: "Skip tour" }).click();
  await expect(page.getByRole("complementary", { name: "Guided tour" })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("complementary", { name: "Guided tour" })).toHaveCount(0);
});
