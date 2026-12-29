# Architecture

```
apps/
  web/                  the site (React, Vite)
    src/features/       start, phone, evening, and the store
    src/art/            the painted flowers and borders, drawn in code
    src/lib/            words of the interface, threads, clock, calls to the API
    tests/e2e/          a browser plays the day
  api/                  the optional count (Fastify, PostgreSQL)
packages/
  story/                the day: types, contacts, ten episodes, and the engine
docs/
```

## Rules

- `story` depends on nothing. It knows no screen and no server.
- A text always has both languages. The type `Text` does not allow one without the other.
- The state is never changed. `move(day, state, next)` gives a new one.
- The site works without the API. It then shows no count.

## The API

| Request | Body | Answer |
| --- | --- | --- |
| `GET /api/health` | | whether the database is there |
| `GET /api/tallies` | | how often each event ended in each way |
| `POST /api/days` | the ending of each of the ten events | the new sums |

The rules for a valid day come from the story itself. A day with an ending that cannot happen is refused with 400.

## What is stored

One table with three columns: event, ending, count. There is no row for a person or a day, no time and no address. The address is only used in memory, to allow 30 requests a minute.

Each day is counted by one statement. Two days at the same moment cannot overwrite each other, and a test with 200 at once proves it.

The site shows a number only when at least 30 days were counted.

## Online

The site runs on Vercel, and the server is one function there. [`api/index.ts`](../api/index.ts) starts the same Fastify app, but the count is in [Supabase](https://supabase.com).

The key in that file is meant to be public. It can only call two functions: read the sums, and add one valid day. The table is in a schema that nobody can reach from outside. The rules are in [`supabase/migrations`](../supabase/migrations), and the tests run them on a real PostgreSQL with the rights of a visitor. Somebody could still add many invented days, so the numbers are a hint, not a study.

Supabase pauses free projects that nobody uses for a while. Then the site works, but shows no count.
