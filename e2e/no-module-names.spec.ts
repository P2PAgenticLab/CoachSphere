import { expect, test, type Locator } from "@playwright/test";

// Folders the lessons were authored in. Learners see role plans and lesson titles instead.
const INTERNAL_MODULE_NAMES = [
  "BSA outcome",
  "BSA scope",
  "BSA stories",
  "BSA studio",
  "BSA checkpoints",
  "BSA final",
  "CSA depth",
  "CSA views",
  "CSA rules",
  "CSA practice",
  "CSA final",
  "CSSA decisions",
  "CSSA guards",
  "CSSA final",
  "LSA reports",
  "LSA boundaries",
  "LSA release choices",
  "LSA final",
  "Python developer days",
  "Python backend days",
  "Beginner fundamentals",
  "Cloud gates",
  "Friday gates",
];

async function expectNoModuleNames(scope: Locator) {
  for (const name of INTERNAL_MODULE_NAMES) {
    await expect(scope.getByText(name, { exact: true }), name).toHaveCount(0);
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    window.localStorage.setItem("coachsphere.intake.v1", JSON.stringify({ roleId: "pega-csa", roleTitle: "Pega CSA" })),
  );
  await page.getByLabel("Name").fill("Role Learner");
  await page.getByRole("button", { name: "Enter the desk" }).click();
  await expect(page.getByRole("link", { name: "Conversation" })).toBeVisible();
});

test("the lessons page lists role plans, not internal modules", async ({ page }) => {
  await page.goto("/learn/pega/bsa-deciding-field");
  const nav = page.getByTestId("role-curriculum");
  await expect(nav).toBeVisible();
  await expect(nav.getByTestId("role-title")).toHaveText([
    "Pega BSA",
    "Pega CSA",
    "Pega CSSA",
    "Pega LSA",
    "Python developer",
    "Python backend",
    "AI engineer",
    "Analytics engineer",
    "Cloud/DevOps",
  ]);
  await expect(nav.getByText("Pega", { exact: true })).toBeVisible();
  await expect(nav.getByText("Python", { exact: true })).toBeVisible();
  await expectNoModuleNames(nav);

  const mine = nav.locator('details[data-role-id="pega-csa"]');
  await expect(mine).toHaveAttribute("open", "");
  await expect(mine.getByText("Your role")).toBeVisible();

  const bsa = nav.locator('details[data-role-id="pega-bsa"]');
  await expect(bsa).toHaveAttribute("open", "");
  await expect(bsa.getByRole("link", { name: /The field that chooses the next stage/ })).toHaveAttribute("aria-current", "page");
});

test("the plan Goal list and progress page show role plans only", async ({ page }) => {
  await page.goto("/plan");
  const goal = page.locator("#plan-goal");
  await expect(goal).toBeVisible();
  await expect(goal).toHaveValue("pega-csa");
  const options = await goal.locator("option").allTextContents();
  expect(options).toEqual([
    "Pega BSA",
    "Pega CSA",
    "Pega CSSA",
    "Pega LSA",
    "Python developer",
    "Python backend",
    "AI engineer",
    "Analytics engineer",
    "Cloud/DevOps",
  ]);
  for (const name of INTERNAL_MODULE_NAMES) expect(options).not.toContain(name);
  expect(await goal.locator("optgroup").evaluateAll((groups) => groups.map((group) => group.getAttribute("label")))).toEqual([
    "Pega",
    "Python",
    "AI",
    "Data",
    "Cloud",
  ]);

  await page.goto("/progress");
  const plans = page.getByTestId("progress-role-plans");
  await expect(plans).toBeVisible();
  await expectNoModuleNames(plans);
});
