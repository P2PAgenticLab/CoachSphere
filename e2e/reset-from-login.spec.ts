import { expect, test } from "@playwright/test";

test("sign-in opens the reset link and a new password signs in", async ({ page }) => {
  const email = `forgot-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Forgot Learner");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  const signupResponse = page.waitForResponse(
    (response) => response.url().includes("/v1/auth/signup") && response.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Create account" }).click();
  const created = (await (await signupResponse).json()) as { devVerificationUrl?: string };
  await page.waitForURL("**/dashboard");
  expect(created.devVerificationUrl).toContain("/verify-email?token=");
  await page.goto(created.devVerificationUrl!);
  await expect(page.getByRole("heading", { name: "Email verified" })).toBeVisible();

  await page.goto("/login");
  await page.getByRole("link", { name: "Forgot password" }).click();
  await page.waitForURL("**/forgot");
  await expect(page.getByRole("heading", { name: "Reset your password" })).toBeVisible();
  await page.locator("#forgot-email").fill(email);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await page.getByRole("link", { name: "Open the reset link" }).click();
  await page.getByLabel("New password").fill("another-secret");
  await page.getByRole("button", { name: "Update password" }).click();
  await expect(page.getByRole("heading", { name: "Password updated" })).toBeVisible();

  await page.getByRole("link", { name: "Sign in" }).click();
  await page.waitForURL("**/login");
  const login = page.locator("form").filter({ has: page.getByRole("button", { name: "Sign in" }) });
  await login.getByLabel("Email").fill(email);
  await login.getByLabel("Password").fill("another-secret");
  await login.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL("**/dashboard");
});
