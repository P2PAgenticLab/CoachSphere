import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadCatalog } from "../content/load";
import { toPublicCatalog } from "../content/public";
import {
  analyzeGaps,
  answerInterview,
  buildPersonalPlan,
  markTask,
  planToMarkdown,
  reviewSprint,
  sampleAnswer,
  sprintProgress,
  startInterview,
  type Interview,
} from "./personal";

const catalog = toPublicCatalog(loadCatalog());

function finishInterview(intake: { profileText: string; currentTitle: string; targetJob: string }): Interview {
  let step: { interview: Interview; prompt: string; done: boolean } = { ...startInterview(intake), done: false };
  let guard = 0;
  while (!step.done && step.prompt && guard < 10) {
    const answered = answerInterview(step.interview, sampleAnswer(step.interview));
    step = { interview: answered.interview, prompt: answered.prompt, done: answered.done };
    guard += 1;
  }
  assert.equal(step.done, true);
  assert.ok(guard >= 5 && guard <= 8);
  return step.interview;
}

describe("personalized skill plan", () => {
  it("asks one adaptive question at a time and stays within 5 to 8 questions", () => {
    const started = startInterview({
      profileText: "Student. Spreadsheets only. No warehouse work.",
      currentTitle: "Student",
      targetJob: "Analytics engineer using dbt and Snowflake",
    });
    assert.equal(started.prompt, "What do you want to become?");
    const interview = finishInterview({
      profileText: "Student. Spreadsheets only. No warehouse work.",
      currentTitle: "Student",
      targetJob: "Analytics engineer using dbt and Snowflake",
    });
    assert.equal(interview.hoursPerWeek, 5);
    assert.match(interview.style, /mix/);
  });

  it("points a lesson task at the worked example when the page has one", () => {
    const interview = finishInterview({
      profileText: "Consultant who has not used dbt.",
      currentTitle: "Consultant",
      targetJob: "Analytics engineer using dbt and Snowflake",
    });
    const marked = structuredClone(catalog);
    const subject = marked.subjects.find((item) => item.id === "data-engineering");
    assert.ok(subject);
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) lesson.hasWorkedExample = true;
    }
    const plan = buildPersonalPlan({
      catalog: marked,
      interview,
      trackId: "student",
      weeks: 4,
      createdAt: "2026-11-28T00:00:00.000Z",
    });
    const lessonTask = plan.sprints.flatMap((sprint) => sprint.tasks).find((task) => task.kind === "lesson");
    const quizTask = plan.sprints.flatMap((sprint) => sprint.tasks).find((task) => task.kind === "quiz");
    assert.ok(lessonTask);
    assert.ok(quizTask);
    assert.match(lessonTask.detail, /worked example/);
    assert.match(quizTask.detail, /worked example/);
  });

  it("builds a four-sprint plan with lessons, practice, a project, and a checkpoint", () => {
    const interview = finishInterview({
      profileText: "Consultant who has not used dbt.",
      currentTitle: "Consultant",
      targetJob: "Analytics engineer using dbt and Snowflake",
    });
    for (const trackId of ["employee", "client", "student"] as const) {
      const plan = buildPersonalPlan({ catalog, interview, trackId, weeks: 4, createdAt: "2026-11-28T00:00:00.000Z" });
      assert.equal(plan.sprints.length, 4);
      assert.ok(plan.gaps.length > 0);
      for (const sprint of plan.sprints) {
        assert.ok(sprint.goal.length > 0);
        const lessonTask = sprint.tasks.find((task) => task.kind === "lesson" && task.lessonId);
        assert.ok(lessonTask);
        assert.match(lessonTask.detail, /^\d+ minutes\./);
        assert.ok(sprint.tasks.some((task) => task.kind === "quiz"));
        assert.ok(sprint.tasks.some((task) => task.kind === "practice"));
        assert.ok(sprint.project.length > 10);
        assert.ok(sprint.checkpoint.prompt.length > 10);
      }
    }
  });

  it("supports a two-week plan and a sprint review that changes the next week", () => {
    const interview = finishInterview({
      profileText: "I know SQL at a beginner level.",
      currentTitle: "Analyst",
      targetJob: "dbt developer",
    });
    const gaps = analyzeGaps(interview);
    assert.ok(gaps.some((gap) => gap.skill === "dbt"));
    let plan = buildPersonalPlan({ catalog, interview, trackId: "student", weeks: 2, createdAt: "2026-11-28T00:00:00.000Z" });
    assert.equal(plan.sprints.length, 2);
    const first = plan.sprints[0].tasks[0];
    plan = markTask(plan, first.id, true);
    assert.equal(sprintProgress(plan.sprints[0]).done, 1);
    const reviewed = reviewSprint(plan, 1, "This was too fast and I struggled.");
    assert.match(reviewed.coachReply, /slow/i);
    assert.ok(reviewed.plan.sprints[1].tasks.some((task) => task.title === "Repeat the weak spot"));
    assert.match(planToMarkdown(reviewed.plan), /Sprint 1/);
  });
});
