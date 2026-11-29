import { expect, test } from "@playwright/test";

test("a learner verifies email and resets a password from the dev link", async ({ page }) => {
  const email = `recover-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Recover Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  const signupResponse = page.waitForResponse(
    (response) => response.url().includes("/v1/auth/signup") && response.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Create account" }).click();
  const created = (await (await signupResponse).json()) as { devVerificationUrl?: string };
  await page.waitForURL("**/dashboard");
  expect(created.devVerificationUrl).toBeTruthy();
  await page.goto(created.devVerificationUrl!);
  await expect(page.getByRole("heading", { name: "Email verified" })).toBeVisible();

  await page.goto("/forgot");
  await page.getByLabel("Email").fill(email);
  const forgotResponse = page.waitForResponse(
    (response) => response.url().includes("/v1/auth/forgot") && response.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Send reset link" }).click();
  const forgot = (await (await forgotResponse).json()) as { devResetUrl?: string };
  await expect(page.getByRole("link", { name: "Open the reset link" })).toBeVisible();
  expect(forgot.devResetUrl).toBeTruthy();
  await page.goto(forgot.devResetUrl!);
  await page.getByLabel("New password").fill("another-secret");
  await page.getByRole("button", { name: "Update password" }).click();
  await expect(page.getByRole("heading", { name: "Password updated" })).toBeVisible();

  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("another-secret");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL("**/dashboard");
});
