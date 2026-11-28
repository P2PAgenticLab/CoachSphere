import type { LevelId, Skill } from "./schema";

export const LEVEL_RANK: Record<LevelId, number> = {
  beginner: 1,
  intermediate: 2,
  senior: 3,
  principal: 4,
  research: 5,
};

export type SkillInference = {
  skillId: string;
  level: LevelId;
  evidence: string;
};

export type SkillGap = {
  skillId: string;
  targetLevel: LevelId;
  inferredLevel: LevelId | null;
  levelsShort: number;
};

export function inferSkills(text: string, skills: Skill[]): SkillInference[] {
  const sentences = text
    .split(/[\n.]+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  const found = new Map<string, SkillInference>();
  for (const sentence of sentences) {
    const level = cueLevel(sentence);
    const lowered = sentence.toLowerCase();
    for (const skill of skills) {
      const alias = skill.aliases
        .slice()
        .sort((left, right) => right.length - left.length)
        .find((item) => containsAlias(lowered, item.toLowerCase()));
      if (!alias) continue;
      const current = found.get(skill.id);
      if (!current || LEVEL_RANK[level] > LEVEL_RANK[current.level]) {
        found.set(skill.id, { skillId: skill.id, level, evidence: sentence });
      }
    }
  }
  return [...found.values()].sort((left, right) => left.skillId.localeCompare(right.skillId));
}

export function skillGaps(
  inferences: SkillInference[],
  targets: Array<{ id: string; targetLevel: LevelId }>,
): SkillGap[] {
  const inferred = new Map(inferences.map((item) => [item.skillId, item.level]));
  return targets
    .map((target) => {
      const inferredLevel = inferred.get(target.id) ?? null;
      const inferredRank = inferredLevel ? LEVEL_RANK[inferredLevel] : 0;
      return {
        skillId: target.id,
        targetLevel: target.targetLevel,
        inferredLevel,
        levelsShort: Math.max(0, LEVEL_RANK[target.targetLevel] - inferredRank),
      };
    })
    .filter((gap) => gap.levelsShort > 0)
    .sort((left, right) => right.levelsShort - left.levelsShort || left.skillId.localeCompare(right.skillId));
}

function cueLevel(sentence: string): LevelId {
  const value = sentence.toLowerCase();
  if (/\b(ph\.?d|dissertation|peer-reviewed|published a paper|arxiv)\b/.test(value)) return "research";
  if (/\b(principal|staff engineer|architect|head of engineering)\b/.test(value)) return "principal";
  if (/\b(senior|tech lead|\blead\b)\b/.test(value)) return "senior";
  if (/\b(built|designed|owned|shipped|\byears\b)\b/.test(value)) return "intermediate";
  return "beginner";
}

function containsAlias(sentence: string, alias: string): boolean {
  const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(sentence);
}
