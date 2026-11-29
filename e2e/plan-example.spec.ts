import { expect, test } from "@playwright/test";

test("the personal plan says to read the worked example first", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Plan Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/plan");
  await page.getByRole("button", { name: "Fill the demo profile" }).click();
  await page.getByRole("button", { name: "Start the interview" }).click();

  for (let step = 0; step < 8; step += 1) {
    const demo = page.getByRole("button", { name: "Use the demo answer" });
    if (!(await demo.isVisible().catch(() => false))) break;
    await demo.click();
    await page.getByRole("button", { name: "Send" }).click();
  }

  await expect(page.getByText("Read the worked example on this page, then take its quiz.")).toBeVisible();
});
