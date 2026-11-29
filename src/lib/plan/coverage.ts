import { loadCatalog } from "../content/load";
import { loadTaxonomy } from "../taxonomy/load";
import type { Catalog } from "../content/types";
import type { RoleProfile } from "../taxonomy/schema";

export const LEARN_DAYS = 16;
export const CHECKPOINT_DAYS = 4;
export const FINAL_DAYS = 1;

export const COVERAGE_ROLES = [
  { id: "pega-bsa", label: "Pega BSA" },
  { id: "pega-csa", label: "Pega CSA" },
  { id: "pega-cssa", label: "Pega CSSA" },
  { id: "pega-lsa", label: "Pega LSA" },
  { id: "python-developer", label: "Python developer" },
  { id: "backend-api-engineer", label: "Python backend" },
  { id: "ai-engineer", label: "AI engineer" },
  { id: "cloud-devops-engineer", label: "Cloud/DevOps" },
  { id: "data-engineer", label: "Analytics engineer" },
] as const;

export const MONTH2_ROLES = [
  { id: "pega-bsa", label: "Pega BSA" },
  { id: "python-developer", label: "Python developer" },
  { id: "pega-csa", label: "Pega CSA" },
  { id: "backend-api-engineer", label: "Python backend" },
  { id: "ai-engineer", label: "AI engineer" },
  { id: "pega-cssa", label: "Pega CSSA" },
  { id: "pega-lsa", label: "Pega LSA" },
  { id: "cloud-devops-engineer", label: "Cloud/DevOps" },
  { id: "data-engineer", label: "Analytics engineer" },
] as const;

export type RoleCoverage = {
  id: string;
  label: string;
  learn: number;
  checkpoints: number;
  finals: number;
  learnGap: number;
  checkpointGap: number;
  finalGap: number;
};

type TaggedLesson = { id: string; title: string; checkpoint: boolean; skillIds: string[]; planMonth: 1 | 2 };

function isFinal(lesson: TaggedLesson): boolean {
  return /\bfinal\b/i.test(lesson.id) || /\bfinal\b/i.test(lesson.title);
}

export function coverRoles(
  catalog: Catalog,
  roles: RoleProfile[],
  wanted: readonly { id: string; label: string }[] = COVERAGE_ROLES,
  month: 1 | 2 = 1,
): RoleCoverage[] {
  const lessons: TaggedLesson[] = [];
  for (const subject of catalog.subjects) {
    if (subject.status !== "published") continue;
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) {
        if (lesson.status !== "published") continue;
        lessons.push({
          id: `${subject.id}/${lesson.id}`,
          title: lesson.title,
          checkpoint: Boolean(lesson.checkpoint),
          skillIds: lesson.skillIds ?? [],
          planMonth: lesson.planMonth === 2 ? 2 : 1,
        });
      }
    }
  }
  return wanted.map((item) => {
    const role = roles.find((candidate) => candidate.id === item.id);
    const skills = new Set(role?.skills.map((skill) => skill.id) ?? []);
    const matched = lessons.filter(
      (lesson) => lesson.planMonth === month && lesson.skillIds.some((id) => skills.has(id)),
    );
    const finals = matched.filter((lesson) => isFinal(lesson) && !lesson.checkpoint);
    const checkpoints = matched.filter((lesson) => lesson.checkpoint);
    const learn = matched.filter((lesson) => !lesson.checkpoint && !isFinal(lesson));
    return {
      id: item.id,
      label: item.label,
      learn: learn.length,
      checkpoints: checkpoints.length,
      finals: finals.length,
      learnGap: Math.max(0, LEARN_DAYS - learn.length),
      checkpointGap: Math.max(0, CHECKPOINT_DAYS - checkpoints.length),
      finalGap: Math.max(0, FINAL_DAYS - finals.length),
    };
  });
}

export function coverageTable(rows: RoleCoverage[]): string {
  const header = "| Role | Learn days | Need 16 | Checkpoints | Need 4 | Final | Need 1 |";
  const rule = "| --- | ---: | ---: | ---: | ---: | ---: | ---: |";
  const lines = rows.map(
    (row) =>
      `| ${row.label} | ${row.learn} | ${row.learnGap} | ${row.checkpoints} | ${row.checkpointGap} | ${row.finals} | ${row.finalGap} |`,
  );
  return [header, rule, ...lines].join("\n");
}

export function reportCoverage(): string {
  const catalog = loadCatalog();
  const roles = loadTaxonomy().roles;
  const month1 = coverageTable(coverRoles(catalog, roles));
  const month2 = coverageTable(coverRoles(catalog, roles, MONTH2_ROLES, 2));
  return `${month1}\n\nMonth 2 advanced, after the month 1 certificate\n${month2}`;
}
