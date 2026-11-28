import { z } from "zod";

export const LEVEL_IDS = ["beginner", "intermediate", "senior", "principal", "research"] as const;
export type LevelId = (typeof LEVEL_IDS)[number];

export const AREA_IDS = [
  "data-engineering",
  "ai",
  "cloud-devops",
  "interview",
  "coding",
  "senior-engineer",
  "application-architecture",
  "solution-architecture",
  "principal",
  "research",
] as const;

export const levelSchema = z.enum(LEVEL_IDS);

export const skillSchema = z.object({
  id: z.string().min(1),
  area: z.enum(AREA_IDS),
  title: z.string().min(1),
  description: z.string().min(40),
  prerequisites: z.array(z.string().min(1)),
  aliases: z.array(z.string().min(1)).min(1),
  recommendedLessons: z.array(
    z.object({
      subjectId: z.string().min(1),
      lessonId: z.string().min(1),
    }),
  ),
  resources: z.array(z.string().min(8)).min(1),
  levels: z.object({
    beginner: z.array(z.string().min(20)).min(1),
    intermediate: z.array(z.string().min(20)).min(1),
    senior: z.array(z.string().min(20)).min(1),
    principal: z.array(z.string().min(20)).min(1),
    research: z.array(z.string().min(20)).min(1),
  }),
});

export const roleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(20),
  skills: z
    .array(
      z.object({
        id: z.string().min(1),
        targetLevel: levelSchema,
      }),
    )
    .min(1),
});

export const levelsFileSchema = z.array(
  z.object({
    id: levelSchema,
    label: z.string().min(1),
    rank: z.number().int().positive(),
  }),
);

export type Skill = z.infer<typeof skillSchema>;
export type RoleProfile = z.infer<typeof roleSchema>;
