import fs from "node:fs";
import path from "node:path";
import { levelsFileSchema, roleSchema, skillSchema, type RoleProfile, type Skill } from "./schema";
import { z } from "zod";

const ROOT = path.join(process.cwd(), "content", "taxonomy");

export type Taxonomy = {
  levels: z.infer<typeof levelsFileSchema>;
  skills: Skill[];
  roles: RoleProfile[];
};

export async function getTaxonomy(): Promise<Taxonomy> {
  "use cache";
  return loadTaxonomy();
}

export function loadTaxonomy(): Taxonomy {
  const levels = levelsFileSchema.parse(readJson(path.join(ROOT, "levels.json")));
  const skills = z.array(skillSchema).parse(readJson(path.join(ROOT, "skills.json")));
  const roles = z.array(roleSchema).parse(readJson(path.join(ROOT, "roles.json")));

  const ranks = levels.map((level) => level.rank);
  if (new Set(ranks).size !== ranks.length) {
    throw new Error("Proficiency ranks must be unique");
  }

  const ids = new Set<string>();
  for (const skill of skills) {
    if (ids.has(skill.id)) throw new Error(`Duplicate skill id ${skill.id}`);
    ids.add(skill.id);
  }
  for (const skill of skills) {
    for (const prerequisite of skill.prerequisites) {
      if (!ids.has(prerequisite)) {
        throw new Error(`Skill ${skill.id} depends on unknown skill ${prerequisite}`);
      }
    }
  }

  const roleIds = new Set<string>();
  for (const role of roles) {
    if (roleIds.has(role.id)) throw new Error(`Duplicate role id ${role.id}`);
    roleIds.add(role.id);
    for (const target of role.skills) {
      if (!ids.has(target.id)) {
        throw new Error(`Role ${role.id} targets unknown skill ${target.id}`);
      }
    }
  }

  return { levels, skills, roles };
}

function readJson(file: string): unknown {
  return JSON.parse(fs.readFileSync(file, "utf8")) as unknown;
}
