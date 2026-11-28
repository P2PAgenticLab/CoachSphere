import { expect, test } from "@playwright/test";

test("a Pega BSA mock interview scores from the rubric", async ({ page }) => {
  await page.goto("/interview");
  await page.getByRole("button", { name: "Pega BSA" }).click();
  await expect(page.getByText("A sponsor asks what your workshop will produce")).toBeVisible();
  const boxes = page.locator("textarea");
  await boxes.nth(0).fill("Leave with an outcome and the stages.");
  await boxes.nth(1).fill("As the clerk I file it so that the case can move.");
  await boxes.nth(2).fill("Play the happy path with the worker.");
  await page.getByRole("button", { name: "Score the interview" }).click();
  await expect(page.getByText("Name the outcome and the stages the sponsor can correct.")).toBeVisible();
});
