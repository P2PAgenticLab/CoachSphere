# CoachSphere

CoachSphere is the training desk for P2P Softtek LLC. One coach serves three learner tracks:

- **P2P employees and consultants**, with delivery language and a review bar
- **Client teams**, when P2P sells training as a service
- **Students and job seekers**, with slower pacing and interview-shaped examples

Phase 1 teaches **data engineering with dbt and Snowflake**. The coach knows the learner's track, the open lesson, and their progress. On an exercise it gives hints instead of the finished SQL. Each lesson has a quiz. Multiple choice is graded exactly. Short answers are graded by the model when a key is configured, and by the lesson rubric in demo mode.

Other subjects (agentic AI, cloud and DevOps, interview readiness) and the later analytics-engineering module are **outlines**. Adding them is a content change, not a new app.

## Stack

- Next.js (App Router) and TypeScript
- Tailwind CSS
- Vercel AI SDK (`ai`, `@ai-sdk/react`) with a `ToolLoopAgent` tutor
- Curriculum as JSON and Markdown under `content/`
- Learner profile and progress in `localStorage`, behind `LearnerStore` in `src/lib/progress/profile.ts`

Node.js 22 or newer is required. The AI SDK does not support older Node versions.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Enter a name, pick a track, and open a lesson. With no API key the coach runs in **demo mode**: replies are grounded in the lesson on the page, quizzes still grade, and the coach withholds exercise answers.

## API in Docker

Build the API image and run it on port 8080. `SEED_DEMO=1` creates one learner, Koteswar, with a 4-week Pega BSA plan, an 80 percent final, and a certificate. The password is `super-secret`. This does not deploy to Google Cloud.

```bash
docker build -t coachsphere .
docker run --rm -p 8080:8080 -e SEED_DEMO=1 coachsphere
```

```bash
curl -s http://127.0.0.1:8080/healthz
curl -s -X POST http://127.0.0.1:8080/v1/auth/login \
  -H 'content-type: application/json' \
  -d '{"email":"koteswar@p2psofttek.com","password":"super-secret"}'
```

```bash
npm test
npm run lint
npm run build
```

Pull requests run the same Node tests and lint, plus `python -m pytest` in `backend/`, through `.github/workflows/ci.yml`.

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `LLM_PROVIDER` | `gateway` (default when a gateway credential exists), `openai`, `anthropic`, or `demo`. Unset picks the first available credential, then demo. |
| `LLM_MODEL` | Gateway ids are `provider/model`, for example `openai/gpt-5.4-mini`. OpenAI and Anthropic ids are the provider's own, for example `gpt-5.4-mini` or `claude-haiku-4-5`. A `provider/` prefix is stripped for those two. |
| `AI_GATEWAY_API_KEY` | Vercel AI Gateway key. On Vercel, `VERCEL_OIDC_TOKEN` is enough and this can stay empty. |
| `OPENAI_API_KEY` | Bring-your-own OpenAI key. Used when `LLM_PROVIDER=openai`, or when no gateway credential is set. |
| `ANTHROPIC_API_KEY` | Bring-your-own Anthropic key. Same rule as OpenAI. |
| `GEMINI_API_KEY` | Bring-your-own Gemini key. The API coach uses it when `LLM_PROVIDER=gemini`. |
| `TOKEN_LIMIT_PER_DAY` | Per-learner cap on live coach tokens. Default 40000. Demo mode does not spend it. |

Demo mode is the path with no secrets. Do not commit `.env.local`.

## How the content model works

```
content/
  tracks.json
  subjects/<subject-id>/subject.json
  subjects/<subject-id>/modules/<folder>/module.json
  subjects/<subject-id>/modules/<folder>/lessons/<lesson-id>.md
  subjects/<subject-id>/modules/<folder>/lessons/<lesson-id>.json
```

A published subject lists module folders. A published module lists lesson ids. Each lesson is a markdown body plus a JSON file (objectives, track notes, optional Phase 2 lab, quiz). An outlined subject or module keeps titles and summaries inline and has no lesson page.

Tracks carry the tone and the scenario. Lessons stay track-neutral. The page shows a track lens, and the coach is instructed with that track's tone, so a new audience does not require forked lessons.

The loader in `src/lib/content/load.ts` rejects a published lesson that is a stub, a quiz that is missing either question type, or a body that contains its own short-answer sample.

### Add a track

Add an object to `content/tracks.json` with `id`, `name`, `audience`, `summary`, `tone`, `exampleStyle`, and `scenario`. Then extend the track id union in `src/lib/content/types.ts` and the Zod enums in `src/lib/content/schema.ts` and `src/app/api/chat/route.ts`. Give every published lesson a `trackNotes` entry for the new id.

### Add a subject

Create `content/subjects/<id>/subject.json`. Use `"status": "outlined"` and inline modules while the writing is not done. Use `"status": "published"` and a `modules` array of folder names when lessons exist. Set `order` to control the desk.

### Add a lesson

1. Add the lesson id to the module's `lessons` array.
2. Write `lessons/<id>.md` (real teaching, not a stub). Exercise lessons include a `Try this` section and do not include the quiz's sample answer.
3. Write `lessons/<id>.json` with objectives, `trackNotes` for every track, and a quiz that has at least one multiple choice question and one short answer. Short answers need a rubric, a sample answer, and keywords the demo grader can see.
4. Optional `lab` object, `{ "status": "planned", "runtime": "dbt" | "snowflake", "summary": "..." }`, reserves a Phase 2 lab without turning it on.

`npm test` loads the whole catalog and will fail if the new files do not match the schema.

## Personalized skill plan

Open **Plan**. Paste a resume or LinkedIn summary, your current title, and a target job description. The coach then asks follow-up questions one at a time: what you want to become, the target role if it is still vague, your level in the areas the job needs, hours per week, a deadline, and how you like to learn. That interview does not need a model API key. Demo answers are available on each question.

The result is a 4-week plan, or 2 weeks if you choose the short option or say you have about three hours a week. Each sprint has a goal, linked lessons and quizzes, an outside practice task, a mini project, and a checkpoint. Mark tasks done, then send a sprint review. If you say the week was too fast, the coach puts a repeat at the front of the next sprint. Export writes markdown, and Print uses the browser print dialog. The project wording follows the employee, client, or student track.

## Learner accounts

The API in `backend/` stores accounts in SQLite for local use and can point at Postgres with `DATABASE_URL`. See [docs/storage.md](docs/storage.md). Cloud Run's disk is ephemeral, so production must use Cloud SQL Postgres before real learners sign up.

```bash
cd backend
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --port 8080
```

Sign up at `/signup`. The dashboard is `/dashboard`. Admins are the emails in `ADMIN_EMAILS` and use `/admin`. Passwords are hashed with Argon2. The API returns a JWT and also sets an HttpOnly cookie.

LinkedIn sign-in is optional. Set `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, and `LINKEDIN_REDIRECT_URI` from a LinkedIn developer app that has Sign In with LinkedIn using OpenID Connect. The app requests only name, email, and photo. If those variables are empty, `/login` tells the learner to paste a profile on **Intake** and does not call LinkedIn.

```bash
cd backend && python -m pytest
```

## Skills taxonomy and LinkedIn intake

`content/taxonomy/` holds the skills library as data: `levels.json`, `skills.json`, and `roles.json`. Each skill has an area, a description, prerequisites, resources, recommended lessons, and observable criteria at five levels: beginner, intermediate, senior, architect/principal, and research. Roles map to a target level on each skill. Areas include data engineering, AI and agentic AI, cloud and DevOps, interview readiness, coding, senior engineering, application architecture, solution architecture, principal work, and research.

Open **Intake**, paste LinkedIn About and experience text, and pick a target role. The match stays in the browser. CoachSphere does not call LinkedIn. `npm test` checks the schema, role links, lesson ids, and a sample profile.

## Skill plan

Open **Plan**, pick a goal (the full data engineering path, or one module), and build a plan. The plan is stored in this browser next to the learner profile. The coach reads the current step. Outlined lessons stay on the plan as later steps and are not marked current.

## Progress

Phase 1 stores the learner profile in the browser under `coachsphere.learner.v1`. `createBrowserLearnerStore` and `createMemoryLearnerStore` implement the same `LearnerStore` interface. A later database-backed store can replace the browser one without changing lessons or the coach.

## Phase 2 labs

Phase 2 is hands-on work on a real dbt project and a real Snowflake account. The content model already carries an optional `lab` on a lesson (`runtime` of `dbt` or `snowflake`, status `planned`). The UI shows that chip and does not pretend a lab can run.

When labs land, the same lesson and quiz records should gain an execution result: compile or run the learner's model in a sandbox, compare the relation's grain and row checks to the rubric, and keep hint-only coaching while the attempt is open. Suggested shape:

- A sandbox runner behind the existing grade API, so multiple choice, short answers, and lab checks return one result.
- Credentials for the sandbox stay in the deployment environment, never in a lesson file.
- dbt runs from a template project selected by `lab.runtime` and the lesson id.
- Progress stores the lab status next to the quiz score on `LearnerProfile`.

Outlined modules such as incremental models and the project walkthrough are the first lab candidates. They are listed in the analytics engineering outline so the catalog does not have to be redesigned when the runner exists.
