---
name: nextjs-react-architect
description: >-
  use this when architecting or building Next.js/React frontends at
  architect/principal level: App Router, RSC, data fetching, state, performance,
  auth, testing, deploy.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Next.js and React architect

Goal: design and build a Next.js/React front end that is fast, accessible, and straightforward to deploy — including streaming AI chat — without mixing server and client concerns accidentally.

## 1. Rendering, data, and state
- Default to Server Components and server-side data fetching. Use Client Components only for interactivity (forms, chat input, live updates).
- Cache and revalidate deliberately. Do not ship a client water fall if the server can load the data in one place.
- Keep server session and auth checks on the server. The browser talks to the Python API with explicit credentials; do not embed secrets in client bundles.

## 2. Streaming AI chat and product screens
- Stream coach tokens (SSE or a similar incremental protocol) and render them incrementally. Handle reconnects, aborts, and errors without losing the rest of the page.
- Core screens for a learning app: sign-up/sign-in, intake, plan, daily lesson and quiz, dashboard, mentor feedback, certificate. The Goal or role picker should show learner-facing role plans, not internal content folders.
- Support localization (for example English, Telugu, Hindi) without breaking layout or accessibility.

## 3. Performance, accessibility, and quality
- Core Web Vitals: LCP, CLS, INP. Avoid large client graphs, unoptimized images, and layout shift on quiz and dashboard views.
- WCAG 2.2 AA: labels, keyboard access, focus, contrast, sensible headings, and an automated plus manual pass (axe or equivalent).
- Test with unit or component tests and Playwright (or similar) for critical flows, including mobile widths.

## 4. Deploy
- The UI must be containerizable (honors `PORT`, runs as non-root) when the host is Cloud Run, and should also be deployable on Vercel or AWS if that is required.
- Environment-specific API URLs and public origin config; no baked-in machine-local URLs in production builds.
- A production build must succeed in CI. Do not bypass type or lint errors as a long-term strategy.
- Do not put answer keys in the client bundle. A public quiz type stops at the prompt and the choices. The graded response is what may carry the correct text back to the learner.
- If the container build omits end-to-end tests, exclude the Playwright config and the test directory from the app TypeScript program. Otherwise the production build fails on a missing import.
- A page that reads route params must do that read inside `<Suspense>`. Otherwise a client navigation can sit on an empty shell and the controls never appear.
- When a nav link shows a count, put the number in the accessible name (`Reviews (3)`), not only in a colored badge.
- Fetched public content, such as a certificate lookup, announces the result with `aria-live="polite"` when the page was already open.
- Put the live region on the visible status sentence. A hidden duplicate makes text queries match twice.
- A task that has an instruction and a lesson link shows both. Do not replace the instruction with only the link.
- A test for a page heading uses an exact name when a section heading starts with the same words.

## Output
A screen and data-fetching plan, the server/client split, test coverage for the critical paths, and deploy notes for the chosen host.
