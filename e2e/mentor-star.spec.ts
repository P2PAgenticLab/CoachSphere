import { expect, test } from "@playwright/test";

test("a mentor grade waits for situation, task, action, and result", async ({ page }) => {
  await page.goto("/mentor");
  await page.getByRole("button", { name: "Save grade" }).click();
  await expect(page.getByText("Fill situation, task, action, and result before you save.")).toBeVisible();
});
