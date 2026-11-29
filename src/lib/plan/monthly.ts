export const FINAL_PASS_RATIO = 0.8;

export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri";

export type MonthSession = {
  id: string;
  week: number;
  weekday: Weekday;
  kind: "learn" | "checkpoint";
  topic: string;
  title: string;
};

export type FinalAssessment = {
  id: "final";
  title: string;
  passRatio: number;
  topics: string[];
};

export type MonthlyPlan = {
  weeks: 4;
  sessions: MonthSession[];
  final: FinalAssessment;
};

const WEEKDAYS: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export function buildMonthlyPlan(topics: string[]): MonthlyPlan {
  const focus = topics.map((topic) => topic.trim()).filter(Boolean);
  if (focus.length === 0) {
    throw new Error("A monthly plan needs at least one topic");
  }
  const sessions: MonthSession[] = [];
  const learnDays = 16;
  const enoughLessons = focus.length >= learnDays;
  const enoughForCheckpoints = focus.length >= learnDays + 4;
  let learnIndex = 0;
  let checkpointIndex = 0;
  for (let week = 1; week <= 4; week += 1) {
    for (const weekday of WEEKDAYS) {
      const checkpoint = weekday === "Fri";
      let topic: string;
      if (!checkpoint && enoughLessons) {
        topic = focus[learnIndex];
        learnIndex += 1;
      } else if (checkpoint && enoughForCheckpoints) {
        topic = focus[learnDays + checkpointIndex];
        checkpointIndex += 1;
      } else {
        topic = focus[(sessions.length + week) % focus.length];
      }
      sessions.push({
        id: `w${week}-${weekday.toLowerCase()}`,
        week,
        weekday,
        kind: checkpoint ? "checkpoint" : "learn",
        topic,
        title: checkpoint ? `Week ${week} checkpoint: ${topic}` : `${topic}`,
      });
    }
  }
  return {
    weeks: 4,
    sessions,
    final: {
      id: "final",
      title: "Final assessment",
      passRatio: FINAL_PASS_RATIO,
      topics: focus,
    },
  };
}

export function gradeFinal(correct: number, total: number): { score: number; passed: boolean } {
  if (total <= 0 || correct < 0 || correct > total) {
    throw new Error("Final score needs a total and a correct count inside it");
  }
  const score = correct / total;
  return { score, passed: score >= FINAL_PASS_RATIO };
}
