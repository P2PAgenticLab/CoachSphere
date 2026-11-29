export type RoleGoalSource = {
  id: string;
  label: string;
  summary: string;
  group: string;
  subjectId: string;
  skillIds: string[];
};

export const LEARNER_ROLES: Omit<RoleGoalSource, "summary" | "skillIds">[] = [
  { id: "pega-bsa", label: "Pega BSA", group: "Pega", subjectId: "pega" },
  { id: "pega-csa", label: "Pega CSA", group: "Pega", subjectId: "pega" },
  { id: "pega-cssa", label: "Pega CSSA", group: "Pega", subjectId: "pega" },
  { id: "pega-lsa", label: "Pega LSA", group: "Pega", subjectId: "pega" },
  { id: "python-developer", label: "Python developer", group: "Python", subjectId: "python" },
  { id: "backend-api-engineer", label: "Python backend", group: "Python", subjectId: "python" },
  { id: "ai-engineer", label: "AI engineer", group: "AI", subjectId: "agentic-ai" },
  { id: "data-engineer", label: "Analytics engineer", group: "Data", subjectId: "data-engineering" },
  { id: "cloud-devops-engineer", label: "Cloud/DevOps", group: "Cloud", subjectId: "cloud-devops" },
];

const GROUP_ORDER = ["Pega", "Python", "AI", "Data", "Cloud"];

const TITLE_TO_ROLE: Record<string, string> = {
  "pega bsa": "pega-bsa",
  "pega business architect": "pega-bsa",
  "business architect": "pega-bsa",
  "pega csa": "pega-csa",
  "pega cssa": "pega-cssa",
  "pega lsa": "pega-lsa",
  "python developer": "python-developer",
  "python backend": "backend-api-engineer",
  "backend / api engineer": "backend-api-engineer",
  "backend api engineer": "backend-api-engineer",
  "ai engineer": "ai-engineer",
  "analytics engineer": "data-engineer",
  "data engineer": "data-engineer",
  "cloud/devops": "cloud-devops-engineer",
  "cloud and devops": "cloud-devops-engineer",
};

export const MONTH1_CERTIFICATE_ROLES: Record<string, string[]> = {
  "P2P Agentic AI — Pega BSA Certificate": ["pega-bsa"],
  "P2P Agentic AI — Python Certificate": ["python-developer", "backend-api-engineer"],
  "P2P Agentic AI — Pega CSA Certificate": ["pega-csa"],
  "P2P Agentic AI — Agentic AI Certificate": ["ai-engineer"],
  "P2P Agentic AI — Pega CSSA Certificate": ["pega-cssa"],
  "P2P Agentic AI — Pega LSA Certificate": ["pega-lsa"],
  "P2P Agentic AI — Cloud and DevOps Certificate": ["cloud-devops-engineer"],
  "P2P Agentic AI — dbt Certificate": ["data-engineer"],
};

export function defaultLearnerGoalId(input: { roleId?: string | null; roleTitle?: string | null }): string {
  if (input.roleId && LEARNER_ROLES.some((role) => role.id === input.roleId)) return input.roleId;
  const title = (input.roleTitle ?? "").trim().toLowerCase();
  return TITLE_TO_ROLE[title] ?? "pega-bsa";
}

export function rolesUnlockedByCertificate(title: string | null | undefined): string[] {
  if (!title) return [];
  return MONTH1_CERTIFICATE_ROLES[title] ?? [];
}

export function orderedGroups(goals: { group?: string }[]): string[] {
  const present = new Set(goals.map((goal) => goal.group).filter((group): group is string => Boolean(group)));
  return GROUP_ORDER.filter((group) => present.has(group));
}

/** True when a saved plan goal is a learner role plan (or its unlocked month 2), not an internal module goal. */
export function isRolePlanGoal(goalId: string, sources: readonly { id: string }[]): boolean {
  const [roleId, suffix, ...rest] = goalId.split(":");
  if (rest.length > 0) return false;
  if (suffix !== undefined && suffix !== "advanced") return false;
  return sources.some((source) => source.id === roleId);
}
