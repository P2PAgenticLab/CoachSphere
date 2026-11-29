import { z } from "zod";

export const labSchema = z.object({
  status: z.literal("planned"),
  runtime: z.enum(["dbt", "snowflake"]),
  summary: z.string().min(1),
});

const choiceSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
});

const multipleChoiceSchema = z.object({
  id: z.string().min(1),
  type: z.literal("multiple_choice"),
  prompt: z.string().min(1),
  choices: z.array(choiceSchema).min(2),
  correctChoiceId: z.string().min(1),
  explanation: z.string().min(1),
});

const scenarioSchema = multipleChoiceSchema.extend({
  type: z.literal("scenario"),
  scenario: z.string().min(1),
});

const multiSelectSchema = z.object({
  id: z.string().min(1),
  type: z.literal("multi_select"),
  prompt: z.string().min(1),
  choices: z.array(choiceSchema).min(2),
  correctChoiceIds: z.array(z.string().min(1)).min(2),
  explanation: z.string().min(1),
});

const shortAnswerSchema = z.object({
  id: z.string().min(1),
  type: z.literal("short_answer"),
  prompt: z.string().min(1),
  rubric: z.string().min(1),
  sampleAnswer: z.string().min(1),
  keywords: z.array(z.string().min(1)).min(2),
  explanation: z.string().min(1),
});

const questionSchema = z.discriminatedUnion("type", [
  multipleChoiceSchema,
  scenarioSchema,
  multiSelectSchema,
  shortAnswerSchema,
]);

export const lessonFileSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    summary: z.string().min(1),
    durationMinutes: z.number().int().positive(),
    objectives: z.array(z.string().min(1)).min(2),
    exercise: z.boolean(),
    checkpoint: z.boolean().optional(),
    planMonth: z.union([z.literal(1), z.literal(2)]).optional(),
    skillIds: z.array(z.string().min(1)).min(1).optional(),
    trackNotes: z.object({
      employee: z.string().min(1),
      client: z.string().min(1),
      student: z.string().min(1),
    }),
    lab: labSchema.optional(),
    quiz: z.object({
      questions: z.array(questionSchema).min(3),
    }),
  })
  .superRefine((lesson, context) => {
    const types = new Set(lesson.quiz.questions.map((question) => question.type));
    if (!types.has("multiple_choice") || !types.has("short_answer")) {
      context.addIssue({
        code: "custom",
        message: "Quiz needs at least one multiple choice and one short answer question",
        path: ["quiz"],
      });
    }

    const ids = lesson.quiz.questions.map((question) => question.id);
    if (new Set(ids).size !== ids.length) {
      context.addIssue({
        code: "custom",
        message: "Question ids must be unique inside the lesson",
        path: ["quiz"],
      });
    }

    for (const question of lesson.quiz.questions) {
      if (
        (question.type === "multiple_choice" || question.type === "scenario") &&
        !question.choices.some((choice) => choice.id === question.correctChoiceId)
      ) {
        context.addIssue({
          code: "custom",
          message: `correctChoiceId "${question.correctChoiceId}" is not one of the choices`,
          path: ["quiz", question.id],
        });
      }
      if (question.type === "multi_select") {
        const choiceIds = new Set(question.choices.map((choice) => choice.id));
        for (const choiceId of question.correctChoiceIds) {
          if (!choiceIds.has(choiceId)) {
            context.addIssue({
              code: "custom",
              message: `correctChoiceIds includes "${choiceId}" which is not a choice`,
              path: ["quiz", question.id],
            });
          }
        }
      }
    }
  });

export const outlinedLessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  durationMinutes: z.number().int().positive().optional(),
  exercise: z.boolean().optional(),
  lab: labSchema.optional(),
});

export const moduleFileSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  status: z.enum(["published", "outlined"]),
  lessons: z.array(z.union([z.string().min(1), outlinedLessonSchema])).min(1),
});

export const publishedSubjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  status: z.literal("published"),
  level: z.string().min(1),
  order: z.number().int(),
  featured: z.boolean().optional(),
  modules: z.array(z.string().min(1)).min(1),
});

export const outlinedSubjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  status: z.literal("outlined"),
  level: z.string().min(1),
  order: z.number().int(),
  modules: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        summary: z.string().min(1),
        lessons: z.array(outlinedLessonSchema).min(1),
      }),
    )
    .min(1),
});

export const trackSchema = z.object({
  id: z.enum(["employee", "client", "student"]),
  name: z.string().min(1),
  audience: z.string().min(1),
  summary: z.string().min(1),
  tone: z.string().min(1),
  exampleStyle: z.string().min(1),
  scenario: z.string().min(1),
});

export const tracksFileSchema = z.array(trackSchema).length(3);

export const codingTestSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  code: z.string().min(1),
});

export const codingLabSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  prompt: z.string().min(1),
  starter: z.string().min(1),
  tests: z.array(codingTestSchema).min(2),
});

export const codingLabsFileSchema = z.record(z.string(), z.array(codingLabSchema).min(2));

export type LessonFile = z.infer<typeof lessonFileSchema>;
export type ModuleFile = z.infer<typeof moduleFileSchema>;
