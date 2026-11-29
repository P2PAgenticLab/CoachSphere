# Design 0014: Today links to the plan

ADR: `docs/adr/0014-today-plan.md`.

## UX

When the dashboard has a current day, its title is a link to `/plan`. When nothing is scheduled, the words "Nothing scheduled" stay plain text. The other stats are unchanged.

The dashboard is already a Client Component.

## API

No change.

## Data

No migration.

## Tests

Playwright: sign up, save a plan day for today titled Case design, open the dashboard, follow Case design, and land on `/plan`.

## Accessibility

The link name is the day title. It is not color alone.

## Learning basis

Zimmerman (2002), *Theory Into Practice*. The product makes today's task reachable. It does not claim a measured gain.
