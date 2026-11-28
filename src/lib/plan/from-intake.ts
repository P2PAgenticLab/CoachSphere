import { answerInterview, startInterview, type Interview, type SkillLevel } from "./personal";

const PLAN_SKILL_IDS = new Set(["dbt", "snowflake", "sql", "python"]);

export type StoredInference = {
  skillId: string;
  level: string;
};

export function planLevelsFromInferences(inferences: StoredInference[]): Record<string, SkillLevel> {
  const levels: Record<string, SkillLevel> = {};
  for (const item of inferences) {
    const level = toPlanLevel(item.level);
    if (PLAN_SKILL_IDS.has(item.skillId)) {
      levels[item.skillId] = higher(levels[item.skillId], level);
    }
    if (item.skillId.startsWith("pega-")) {
      levels.pega = higher(levels.pega, level);
    }
  }
  return levels;
}

export function startFromIntake(input: {
  profileText: string;
  currentTitle: string;
  targetRole: string;
  knownLevels: Record<string, SkillLevel>;
}): { interview: Interview; prompt: string; done: boolean } {
  const started = startInterview({
    profileText: input.profileText,
    currentTitle: input.currentTitle,
    targetJob: input.targetRole,
  });
  let step = answerInterview(started.interview, input.targetRole);
  if (!step.done) step = answerInterview(step.interview, input.targetRole);
  while (!step.done && step.interview.phase === "level") {
    const area = step.interview.pendingAreas[0];
    const known = area ? input.knownLevels[area] : undefined;
    if (!known) break;
    step = answerInterview(step.interview, known);
  }
  return step;
}

function toPlanLevel(level: string): SkillLevel {
  if (level === "senior" || level === "principal" || level === "research") return "senior";
  if (level === "intermediate") return "intermediate";
  return "beginner";
}

function higher(current: SkillLevel | undefined, next: SkillLevel): SkillLevel {
  const rank: Record<SkillLevel, number> = {
    "not mentioned": 0,
    beginner: 1,
    intermediate: 2,
    senior: 3,
  };
  if (!current || rank[next] > rank[current]) return next;
  return current;
}
