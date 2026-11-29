import { loadTaxonomy } from "../taxonomy/load";
import { LEARNER_ROLES, type RoleGoalSource } from "./role-goals";

/** Server-only: joins the learner-facing role list with the taxonomy skills that pick each role's lessons. */
export function loadRoleSources(): RoleGoalSource[] {
  const roles = loadTaxonomy().roles;
  return LEARNER_ROLES.map((role) => {
    const found = roles.find((item) => item.id === role.id);
    return {
      ...role,
      summary: found?.summary ?? "",
      skillIds: found?.skills.map((skill) => skill.id) ?? [],
    };
  });
}
