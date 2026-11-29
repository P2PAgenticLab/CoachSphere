import { expect, test } from "@playwright/test";
import { apiBase as api } from "./targets";

async function signUp(page: import("@playwright/test").Page, email: string, name: string) {
  await page.goto("/signup");
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);
}

test("a mentor grade shows the rubric on the learner dashboard", async ({ browser }) => {
  const stamp = Date.now();
  const mentorEmail = `e2e-mentor-${stamp}@p2psofttek.com`;
  const learnerEmail = `e2e-learner-${stamp}@p2psofttek.com`;
  const admin = await browser.newContext();
  const mentor = await browser.newContext();
  const learner = await browser.newContext();
  const adminPage = await admin.newPage();
  const mentorPage = await mentor.newPage();
  const learnerPage = await learner.newPage();

  await signUp(adminPage, "e2e-grade-admin@p2psofttek.com", "Grade Admin");
  await signUp(mentorPage, mentorEmail, "Mentor");
  await signUp(learnerPage, learnerEmail, "Learner");

  const token = await adminPage.evaluate(() => window.localStorage.getItem("coachsphere.token"));
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const granted = await adminPage.request.post(`${api}/v1/admin/mentors`, {
    headers,
    data: { email: mentorEmail },
  });
  expect(granted.ok()).toBeTruthy();
  const assigned = await adminPage.request.post(`${api}/v1/admin/assignments`, {
    headers,
    data: { mentor_email: mentorEmail, learner_email: learnerEmail },
  });
  expect(assigned.ok()).toBeTruthy();

  await mentorPage.goto("/mentor");
  await mentorPage.getByLabel("Learner email").fill(learnerEmail);
  await mentorPage.getByLabel("What you are grading").selectOption("interview");
  await mentorPage.getByLabel("Situation").fill("The sponsor asked for one case.");
  await mentorPage.getByLabel("Task").fill("Name the outcome.");
  await mentorPage.getByLabel("Action").fill("Played the path back.");
  await mentorPage.getByLabel("Result").fill("The scope was agreed.");
  await mentorPage.getByLabel("Comment").fill("The four beats are present.");
  await mentorPage.getByRole("button", { name: "Save grade" }).click();
  await expect(mentorPage.getByText("Graded: The four beats are present.")).toBeVisible();

  await learnerPage.goto("/dashboard");
  await expect(learnerPage.getByRole("heading", { name: "Mentor feedback" })).toBeVisible();
  await expect(learnerPage.getByText("Situation: The sponsor asked for one case.")).toBeVisible();
  await expect(learnerPage.getByText("The four beats are present.")).toBeVisible();

  await admin.close();
  await mentor.close();
  await learner.close();
});

test("Telugu and Hindi render on intake and the dashboard", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  const email = `e2e-lang-${Date.now()}@p2psofttek.com`;
  await page.goto("/signup");
  await page.getByLabel("Name").fill("Koteswar");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("super-secret");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.goto("/intake/conversation");
  await page.getByLabel("Language").selectOption("te");
  await expect(page.getByRole("heading", { name: "ముందు పాత్ర చెప్పండి, తర్వాత సాంకేతికతలు." })).toBeVisible();
  await page.getByLabel("భాష").selectOption("hi");
  await expect(page.getByRole("heading", { name: "पहले भूमिका बताइए, फिर तकनीकें." })).toBeVisible();

  await page.goto("/dashboard");
  await expect(page.getByLabel("प्रमाणपत्र ट्रैक")).toBeVisible();
});
