import { PLAN_EVENT, PLAN_STORAGE_KEY, type SkillPlan } from "./build";

export function parsePlan(raw: string | null): SkillPlan | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as SkillPlan;
    if (!data || typeof data.goalId !== "string" || !Array.isArray(data.steps)) return null;
    return data;
  } catch {
    return null;
  }
}

export function createBrowserPlanStore() {
  return {
    read: () => parsePlan(window.localStorage.getItem(PLAN_STORAGE_KEY)),
    write: (plan: SkillPlan) => {
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
      window.dispatchEvent(new Event(PLAN_EVENT));
    },
    clear: () => {
      window.localStorage.removeItem(PLAN_STORAGE_KEY);
      window.dispatchEvent(new Event(PLAN_EVENT));
    },
  };
}
