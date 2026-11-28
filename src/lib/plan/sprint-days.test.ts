import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { AcademyCourse } from "./academy";
import type { PersonalPlan } from "./personal";
import { buildSprintDays, dashboardQuizBody, nextDayReview, roleIdFromTitle } from "./sprint-days";

const courses: AcademyCourse[] = [
  {
    id: "business-architect",
    name: "Business Architect",
    url: "https://academy.pega.com/mission/business-architect/v4",
    durationHours: 18,
    level: "intermediate",
    roles: ["pega-bsa"],
  },
];

function plan(): PersonalPlan {
  return {
    trackId: "employee",
    weeks: 2,
    targetRole: "Pega BSA",
    hoursPerWeek: 5,
    deadline: "none",
    style: "mix",
    gaps: [],
    reviews: [],
    createdAt: "2026-11-28T00:00:00.000Z",
    sprints: [
      {
        week: 1,
        goal: "Case design",
        project: "A note",
        checkpoint: { title: "Checkpoint", prompt: "Explain it." },
        tasks: [
          {
            id: "w1-lesson-bsa-case-and-dco",
            title: "Case design and DCO",
            detail: "Study it.",
            kind: "lesson",
            subjectId: "pega",
            lessonId: "bsa-case-and-dco",
            done: false,
          },
          {
            id: "w1-quiz",
            title: "Quiz",
            detail: "Quiz",
            kind: "quiz",
            subjectId: "pega",
            lessonId: "bsa-case-and-dco",
            done: false,
          },
        ],
      },
      {
        week: 2,
        goal: "App Studio",
        project: "A note",
        checkpoint: { title: "Checkpoint", prompt: "Explain it." },
        tasks: [
          {
            id: "w2-lesson-app-studio",
            title: "App Studio for a business architect",
            detail: "Study it.",
            kind: "lesson",
            subjectId: "pega",
            lessonId: "app-studio-for-bsa",
            done: false,
          },
        ],
      },
    ],
  };
}

describe("sprint days", () => {
  it("shows the lesson, the Academy course, and up to ten quiz questions", () => {
    assert.equal(roleIdFromTitle("Pega BSA"), "pega-bsa");
    const questions = Array.from({ length: 12 }, (_, index) => ({
      id: `q${index}`,
      type: "short_answer" as const,
      prompt: `Prompt ${index}`,
    }));
    const days = buildSprintDays(plan(), courses, {
      "pega/bsa-case-and-dco": questions,
      "pega/app-studio-for-bsa": questions.slice(0, 2),
    });
    assert.equal(days.length, 2);
    assert.equal(days[0].lessonHref, "/learn/pega/bsa-case-and-dco");
    assert.equal(days[0].course?.name, "Business Architect");
    assert.equal(days[0].questions.length, 10);
    assert.equal(days[1].week, 2);
    assert.deepEqual(dashboardQuizBody(days[0], 6, 10), {
      topic: "Case design and DCO",
      correct: 6,
      total: 10,
      day_label: "Sprint 1 day 1",
    });
  });

  it("repeats a weak topic the next day and moves on at 70 percent", () => {
    const days = [
      { day: 1, topic: "Case design and DCO", repeated: false },
      { day: 2, topic: "App Studio for a business architect", repeated: false },
    ];
    const weak = nextDayReview(days, 1, 6, 10);
    assert.match(weak.message, /Tomorrow reviews Case design and DCO again/);
    assert.equal(weak.days[1].repeated, true);
    const strong = nextDayReview(days, 1, 7, 10);
    assert.match(strong.message, /Tomorrow moves on to App Studio/);
    assert.equal(strong.days[1].topic, "App Studio for a business architect");
  });
});
