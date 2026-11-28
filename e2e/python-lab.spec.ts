import { expect, test } from "@playwright/test";

test("a Python lesson shows a browser lab and does not send code to the server", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await page.goto("/learn/python/first-programs");
  await expect(page.getByRole("heading", { name: "Browser lab" })).toBeVisible();
  await expect(page.getByText("The server does not execute this code.")).toBeVisible();
  await expect(page.getByLabel("Count words code")).toHaveValue(/def count_words/);
  await expect(page.getByText("assert count_words")).toHaveCount(0);
});
