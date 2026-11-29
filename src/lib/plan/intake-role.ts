export const INTAKE_KEY = "coachsphere.intake.v1";

export type IntakeRole = { roleId?: string; roleTitle?: string };

/** Reads the target role the learner picked at intake. Safe on the server (returns an empty role). */
export function readIntakeRole(): IntakeRole {
  if (typeof window === "undefined") return {};
  try {
    const data = JSON.parse(window.localStorage.getItem(INTAKE_KEY) ?? "null") as IntakeRole | null;
    return { roleId: data?.roleId, roleTitle: data?.roleTitle };
  } catch {
    return {};
  }
}
