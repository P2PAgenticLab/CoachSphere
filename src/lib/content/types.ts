export const TRACK_IDS = ["employee", "client", "student"] as const;

export type TrackId = (typeof TRACK_IDS)[number];

export type Track = {
  id: TrackId;
  name: string;
  audience: string;
  summary: string;
  tone: string;
  exampleStyle: string;
  scenario: string;
};

export type LabPlan = {
  status: "planned";
  runtime: "dbt" | "snowflake";
  summary: string;
};

export type CodingTest = {
  id: string;
  name: string;
  code: string;
};

export type CodingLab = {
  id: string;
  title: string;
  prompt: string;
  starter: string;
  tests: CodingTest[];
};

export type Choice = {
  id: string;
  text: string;
};

export type MultipleChoiceQuestion = {
  id: string;
  type: "multiple_choice";
  prompt: string;
  choices: Choice[];
  correctChoiceId: string;
  explanation: string;
};

export type ScenarioQuestion = Omit<MultipleChoiceQuestion, "type"> & {
  type: "scenario";
  scenario: string;
};

export type MultiSelectQuestion = {
  id: string;
  type: "multi_select";
  prompt: string;
  choices: Choice[];
  correctChoiceIds: string[];
  explanation: string;
};

export type ShortAnswerQuestion = {
  id: string;
  type: "short_answer";
  prompt: string;
  rubric: string;
  sampleAnswer: string;
  keywords: string[];
  explanation: string;
};

export type QuizQuestion = MultipleChoiceQuestion | ScenarioQuestion | MultiSelectQuestion | ShortAnswerQuestion;

export type Quiz = {
  questions: QuizQuestion[];
};

export type LessonBase = {
  id: string;
  title: string;
  summary: string;
  subjectId: string;
  moduleId: string;
  durationMinutes: number;
  exercise: boolean;
  checkpoint?: boolean;
  planMonth?: 1 | 2;
  skillIds?: string[];
  lab?: LabPlan;
  codingLabs?: CodingLab[];
};

export type PublishedLesson = LessonBase & {
  status: "published";
  objectives: string[];
  trackNotes: Record<TrackId, string>;
  body: string;
  quiz: Quiz;
};

export type OutlinedLesson = LessonBase & {
  status: "outlined";
};

export type LessonSummary = LessonBase & {
  status: "published" | "outlined";
  hasWorkedExample?: boolean;
};

export type AnyLesson = PublishedLesson | OutlinedLesson;

export type Module = {
  id: string;
  title: string;
  summary: string;
  status: "published" | "outlined";
  subjectId: string;
  lessons: AnyLesson[];
};

export type Subject = {
  id: string;
  title: string;
  summary: string;
  status: "published" | "outlined";
  level: string;
  order: number;
  featured?: boolean;
  modules: Module[];
};

export type Catalog = {
  tracks: Track[];
  subjects: Subject[];
};

export type PublicQuestion =
  | {
      id: string;
      type: "multiple_choice";
      prompt: string;
      choices: Choice[];
    }
  | {
      id: string;
      type: "scenario";
      prompt: string;
      scenario: string;
      choices: Choice[];
    }
  | {
      id: string;
      type: "multi_select";
      prompt: string;
      choices: Choice[];
    }
  | {
      id: string;
      type: "short_answer";
      prompt: string;
    };

export type PublicLesson = {
  id: string;
  title: string;
  summary: string;
  subjectId: string;
  moduleId: string;
  durationMinutes: number;
  exercise: boolean;
  objectives: string[];
  trackNotes: Record<TrackId, string>;
  body: string;
  lab?: LabPlan;
  codingLabs?: CodingLab[];
  quiz: PublicQuestion[];
};

export type PublicCatalog = {
  tracks: Track[];
  subjects: Array<
    Omit<Subject, "modules"> & {
      modules: Array<
        Omit<Module, "lessons"> & {
          lessons: LessonSummary[];
        }
      >;
    }
  >;
};
