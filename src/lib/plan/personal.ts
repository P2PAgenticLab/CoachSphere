import type { PublicCatalog, TrackId } from "../content/types";

export type Intake = {
  profileText: string;
  currentTitle: string;
  targetJob: string;
};

export type SkillLevel = "not mentioned" | "beginner" | "intermediate" | "senior";

export type SkillGap = {
  skill: string;
  current: SkillLevel;
  target: SkillLevel;
};

export type SprintTask = {
  id: string;
  title: string;
  detail: string;
  kind: "lesson" | "quiz" | "practice" | "project" | "checkpoint";
  subjectId?: string;
  lessonId?: string;
  done: boolean;
};

export type Sprint = {
  week: number;
  goal: string;
  tasks: SprintTask[];
  project: string;
  checkpoint: { title: string; prompt: string };
};

export type SprintReview = {
  week: number;
  note: string;
  coachReply: string;
};

export type PersonalPlan = {
  trackId: TrackId;
  weeks: 2 | 4;
  targetRole: string;
  hoursPerWeek: number;
  deadline: string;
  style: string;
  gaps: SkillGap[];
  sprints: Sprint[];
  reviews: SprintReview[];
  createdAt: string;
};

export type InterviewPhase = "become" | "role" | "level" | "hours" | "deadline" | "style" | "done";

export type Interview = {
  intake: Intake;
  phase: InterviewPhase;
  become: string;
  targetRole: string;
  levels: Record<string, SkillLevel>;
  pendingAreas: string[];
  hoursPerWeek?: number;
  deadline: string;
  style: string;
};

type Area = {
  id: string;
  label: string;
  keywords: string[];
  subjectId: string;
};

const AREAS: Area[] = [
  { id: "dbt", label: "dbt", keywords: ["dbt", "analytics engineer"], subjectId: "data-engineering" },
  { id: "snowflake", label: "Snowflake", keywords: ["snowflake", "warehouse"], subjectId: "data-engineering" },
  { id: "sql", label: "SQL", keywords: ["sql"], subjectId: "data-engineering" },
  { id: "python", label: "Python", keywords: ["python", "fastapi", "pandas"], subjectId: "python" },
  { id: "pega", label: "Pega", keywords: ["pega", "case management", "app studio"], subjectId: "pega" },
];

const LEVEL_RANK: Record<SkillLevel, number> = {
  "not mentioned": 0,
  beginner: 1,
  intermediate: 2,
  senior: 3,
};

export function startInterview(intake: Intake): { interview: Interview; prompt: string } {
  const blob = `${intake.profileText}\n${intake.currentTitle}\n${intake.targetJob}`;
  const levels = levelsFromText(blob);
  const pending = detectAreas(`${intake.targetJob}\n${intake.profileText}`)
    .map((area) => area.id)
    .filter((id) => levels[id] === undefined)
    .slice(0, 3);
  const interview: Interview = {
    intake,
    phase: "become",
    become: "",
    targetRole: intake.targetJob.trim(),
    levels,
    pendingAreas: pending,
    deadline: "",
    style: "",
  };
  return { interview, prompt: promptFor(interview) };
}

export function answerInterview(interview: Interview, text: string): { interview: Interview; prompt: string; done: boolean } {
  const reply = text.trim();
  const next: Interview = {
    ...interview,
    levels: { ...interview.levels },
    pendingAreas: [...interview.pendingAreas],
  };

  if (next.phase === "become") {
    next.become = reply;
    next.phase = "role";
  } else if (next.phase === "role") {
    next.targetRole = reply;
    const extra = detectAreas(reply)
      .map((area) => area.id)
      .filter((id) => next.levels[id] === undefined && !next.pendingAreas.includes(id));
    next.pendingAreas = [...next.pendingAreas, ...extra].slice(0, 3);
    next.phase = next.pendingAreas.length ? "level" : "hours";
  } else if (next.phase === "level") {
    const area = next.pendingAreas.shift();
    if (area) next.levels[area] = parseLevel(reply);
    next.phase = next.pendingAreas.length ? "level" : "hours";
  } else if (next.phase === "hours") {
    next.hoursPerWeek = parseHours(reply);
    next.phase = "deadline";
  } else if (next.phase === "deadline") {
    next.deadline = reply;
    next.phase = "style";
  } else if (next.phase === "style") {
    next.style = parseStyle(reply);
    next.phase = "done";
  }

  return { interview: next, prompt: next.phase === "done" ? "" : promptFor(next), done: next.phase === "done" };
}

export function promptFor(interview: Interview): string {
  if (interview.phase === "become") return "What do you want to become?";
  if (interview.phase === "role") {
    const hint = interview.targetRole ? ` I saw “${interview.targetRole.slice(0, 80)}” in the description.` : "";
    return `What target role should this plan aim at?${hint}`;
  }
  if (interview.phase === "level") {
    const area = AREAS.find((item) => item.id === interview.pendingAreas[0]);
    return `What is your current level in ${area?.label ?? "this area"}: beginner, intermediate, or senior?`;
  }
  if (interview.phase === "hours") return "How many hours per week can you study?";
  if (interview.phase === "deadline") return "When do you want to be ready? Give a date, or say there is no fixed deadline.";
  if (interview.phase === "style") return "How do you like to learn: examples, reading, hands-on practice, or a mix?";
  return "";
}

export function sampleAnswer(interview: Interview): string {
  if (interview.phase === "become") return interview.targetRole || "An analytics engineer";
  if (interview.phase === "role") return "Analytics engineer using dbt and Snowflake";
  if (interview.phase === "level") return "beginner";
  if (interview.phase === "hours") return "5";
  if (interview.phase === "deadline") return "no fixed deadline";
  if (interview.phase === "style") return "a mix of examples and practice";
  return "";
}

export function analyzeGaps(interview: Interview): SkillGap[] {
  const wanted = detectAreas(`${interview.targetRole}\n${interview.become}\n${interview.intake.targetJob}`);
  const areas = wanted.length ? wanted : AREAS.filter((area) => area.id === "dbt" || area.id === "snowflake");
  return areas.map((area) => {
    const current = interview.levels[area.id] ?? "not mentioned";
    const target: SkillLevel = current === "senior" ? "senior" : "intermediate";
    return { skill: area.label, current, target };
  }).filter((gap) => LEVEL_RANK[gap.current] < LEVEL_RANK[gap.target]);
}

export function chooseWeeks(interview: Interview): 2 | 4 {
  const blob = `${interview.deadline} ${interview.become}`.toLowerCase();
  if (/\b2[-\s]?week/.test(blob) || (interview.hoursPerWeek ?? 5) <= 3) return 2;
  return 4;
}

export function buildPersonalPlan(input: {
  catalog: PublicCatalog;
  interview: Interview;
  trackId: TrackId;
  weeks?: 2 | 4;
  createdAt?: string;
}): PersonalPlan {
  const weeks = input.weeks ?? chooseWeeks(input.interview);
  const gaps = analyzeGaps(input.interview);
  const lessons = lessonsForGaps(input.catalog, gaps);
  const perSprint = (input.interview.hoursPerWeek ?? 5) <= 3 ? 1 : 2;
  const style = input.interview.style || "mix";
  const sprints: Sprint[] = [];

  for (let week = 1; week <= weeks; week += 1) {
    const slice = lessons.slice((week - 1) * perSprint, week * perSprint);
    const chosen = slice.length ? slice : lessons.slice(0, perSprint);
    const focus = chosen[0]?.title ?? gaps[0]?.skill ?? "the core skill";
    const tasks: SprintTask[] = [];
    for (const lesson of chosen) {
      tasks.push({
        id: `w${week}-lesson-${lesson.lessonId}`,
        title: lesson.title,
        detail: `${lesson.durationMinutes} minutes. ${
          lesson.hasWorkedExample
            ? "Read the worked example on this page, then take its quiz."
            : "Study the CoachSphere lesson and take its quiz."
        }`,
        kind: "lesson",
        subjectId: lesson.subjectId,
        lessonId: lesson.lessonId,
        done: false,
      });
      tasks.push({
        id: `w${week}-quiz-${lesson.lessonId}`,
        title: `Quiz: ${lesson.title}`,
        detail: lesson.hasWorkedExample
          ? "Take the quiz after you have read the worked example."
          : "Complete the lesson quiz before the sprint review.",
        kind: "quiz",
        subjectId: lesson.subjectId,
        lessonId: lesson.lessonId,
        done: false,
      });
    }
    tasks.push({
      id: `w${week}-practice`,
      title: "Outside practice",
      detail: practiceLine(style, focus),
      kind: "practice",
      done: false,
    });
    const project = projectLine(input.trackId, input.interview.targetRole || input.interview.become, week);
    tasks.push({
      id: `w${week}-project`,
      title: "Mini project",
      detail: project,
      kind: "project",
      done: false,
    });
    tasks.push({
      id: `w${week}-checkpoint`,
      title: `Sprint ${week} review quiz`,
      detail: "Answer the checkpoint in your own words, then tell the coach what felt hard.",
      kind: "checkpoint",
      done: false,
    });
    sprints.push({
      week,
      goal: `Be able to explain and practice ${focus}.`,
      tasks,
      project,
      checkpoint: {
        title: `Sprint ${week} checkpoint`,
        prompt: `Without notes, explain ${focus} and name one mistake you would catch in a review.`,
      },
    });
  }

  return {
    trackId: input.trackId,
    weeks,
    targetRole: input.interview.targetRole || input.interview.become || "the target role",
    hoursPerWeek: input.interview.hoursPerWeek ?? 5,
    deadline: input.interview.deadline || "no fixed deadline",
    style,
    gaps,
    sprints,
    reviews: [],
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}

export function sprintProgress(sprint: Sprint): { done: number; total: number } {
  return { done: sprint.tasks.filter((task) => task.done).length, total: sprint.tasks.length };
}

export function markTask(plan: PersonalPlan, taskId: string, done: boolean): PersonalPlan {
  return {
    ...plan,
    sprints: plan.sprints.map((sprint) => ({
      ...sprint,
      tasks: sprint.tasks.map((task) => (task.id === taskId ? { ...task, done } : task)),
    })),
  };
}

export function reviewSprint(plan: PersonalPlan, week: number, note: string): { plan: PersonalPlan; coachReply: string } {
  const text = note.toLowerCase();
  const slow = /too fast|hard|struggled|lost|confused/.test(text);
  const easy = /easy|ready|more/.test(text);
  let coachReply = "I will keep next sprint as planned. Bring one concrete example to the review.";
  let sprints = plan.sprints;
  const next = sprints.find((sprint) => sprint.week === week + 1);
  if (next && slow) {
    coachReply = "Next sprint slows down. I moved a repeat practice to the front so the weak spot gets another pass before new material.";
    sprints = sprints.map((sprint) => {
      if (sprint.week !== next.week) return sprint;
      return {
        ...sprint,
        goal: `Slow down: ${sprint.goal}`,
        tasks: [
          {
            id: `w${sprint.week}-repeat`,
            title: "Repeat the weak spot",
            detail: "Redo last week's lesson quiz before starting the new lesson.",
            kind: "practice",
            done: false,
          },
          ...sprint.tasks,
        ],
      };
    });
  } else if (next && easy) {
    coachReply = "Next sprint adds one extra practice task. You are ready for a little more volume.";
    sprints = sprints.map((sprint) => {
      if (sprint.week !== next.week) return sprint;
      return {
        ...sprint,
        tasks: [
          ...sprint.tasks,
          {
            id: `w${sprint.week}-extra`,
            title: "Extra practice",
            detail: "Add one example from your own work or a public dataset.",
            kind: "practice",
            done: false,
          },
        ],
      };
    });
  }
  return {
    coachReply,
    plan: {
      ...plan,
      sprints,
      reviews: [...plan.reviews.filter((review) => review.week !== week), { week, note, coachReply }],
    },
  };
}

export function planToMarkdown(plan: PersonalPlan): string {
  const lines = [
    `# ${plan.weeks}-week plan: ${plan.targetRole}`,
    "",
    `Track: ${plan.trackId}. ${plan.hoursPerWeek} hours per week. Deadline: ${plan.deadline}.`,
    "",
    "## Gaps",
    ...plan.gaps.map((gap) => `- ${gap.skill}: ${gap.current} -> ${gap.target}`),
    "",
  ];
  for (const sprint of plan.sprints) {
    lines.push(`## Sprint ${sprint.week}: ${sprint.goal}`, "");
    for (const task of sprint.tasks) {
      lines.push(`- [${task.done ? "x" : " "}] ${task.title}. ${task.detail}`);
    }
    lines.push("", `Project: ${sprint.project}`, "", `Checkpoint: ${sprint.checkpoint.prompt}`, "");
  }
  return lines.join("\n");
}

function lessonsForGaps(catalog: PublicCatalog, gaps: SkillGap[]) {
  const subjectIds = new Set(
    gaps
      .map((gap) => AREAS.find((area) => area.label === gap.skill)?.subjectId)
      .filter((id): id is string => Boolean(id)),
  );
  if (subjectIds.size === 0) subjectIds.add("data-engineering");
  const lessons = [];
  for (const subject of catalog.subjects) {
    if (!subjectIds.has(subject.id)) continue;
    for (const courseModule of subject.modules) {
      for (const lesson of courseModule.lessons) {
        if (lesson.status !== "published") continue;
        lessons.push({
          subjectId: subject.id,
          lessonId: lesson.id,
          title: lesson.title,
          durationMinutes: lesson.durationMinutes,
          hasWorkedExample: lesson.hasWorkedExample === true,
        });
      }
    }
  }
  return lessons;
}

function practiceLine(style: string, skill: string): string {
  if (style.includes("reading")) return `Read one page of docs on ${skill} and write three sentences in your own words.`;
  if (style.includes("example")) return `Copy one small example about ${skill}, then change a name and explain what broke.`;
  return `Do one untimed exercise on ${skill} away from the lesson page, then note what you had to look up.`;
}

function projectLine(trackId: TrackId, role: string, week: number): string {
  if (trackId === "employee") {
    return `Week ${week} deliverable for a P2P review: a one-page note a teammate could drop into a design doc for ${role}.`;
  }
  if (trackId === "client") {
    return `Week ${week} deliverable: a short walkthrough your team could repeat on your own tables or cases for ${role}.`;
  }
  return `Week ${week} portfolio piece: a README section that shows ${role} work a hiring manager can skim.`;
}

function detectAreas(text: string): Area[] {
  const value = text.toLowerCase();
  return AREAS.filter((area) => area.keywords.some((keyword) => value.includes(keyword)));
}

function levelsFromText(text: string): Record<string, SkillLevel> {
  const levels: Record<string, SkillLevel> = {};
  const value = text.toLowerCase();
  for (const area of AREAS) {
    if (!area.keywords.some((keyword) => value.includes(keyword))) continue;
    const level = explicitLevel(snippetAround(value, area.keywords));
    if (level) levels[area.id] = level;
  }
  return levels;
}

function snippetAround(text: string, keywords: string[]): string {
  for (const keyword of keywords) {
    const index = text.indexOf(keyword);
    if (index >= 0) return text.slice(Math.max(0, index - 40), index + keyword.length + 40);
  }
  return text;
}

function explicitLevel(text: string): SkillLevel | undefined {
  const value = text.toLowerCase();
  if (/\bsenior\b|\badvanced\b/.test(value)) return "senior";
  if (/\bintermediate\b|\bworking\b/.test(value)) return "intermediate";
  if (/\bbeginner\b|\bnone\b|\bnever\b|\bno experience\b/.test(value)) return "beginner";
  return undefined;
}

function parseLevel(text: string): SkillLevel {
  return explicitLevel(text) ?? "beginner";
}

function parseHours(text: string): number {
  const match = text.match(/(\d+(?:\.\d+)?)/);
  const hours = match ? Number(match[1]) : 5;
  return Math.min(20, Math.max(1, hours));
}

function parseStyle(text: string): string {
  const value = text.toLowerCase();
  if (value.includes("mix")) return "mix";
  if (value.includes("read")) return "reading";
  if (value.includes("example")) return "examples";
  if (value.includes("practice") || value.includes("hands")) return "practice";
  return "mix";
}
