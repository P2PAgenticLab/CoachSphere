import { expect, test } from "@playwright/test";

test("the lesson coach announces that a signed-out learner cannot send", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Coach Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();

  await page.goto("/learn/pega/csa-build-path");
  await page.getByLabel("Message the coach").fill("Where does a ruleset live?");
  await page.getByRole("button", { name: "Send" }).click();
  const status = page.getByText("Sign in to talk to the coach on this lesson.");
  await expect(status).toBeVisible();
  await expect(status).toHaveAttribute("aria-live", "assertive");
});
