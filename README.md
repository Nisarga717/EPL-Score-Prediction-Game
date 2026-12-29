# EPL Prediction Game

A Premier League score-prediction game. Sign in, predict fixture scorelines and goal scorers before kickoff, earn points after matches are scored, and compare your performance on the leaderboard.

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Technology stack](#technology-stack)
- [User flow](#user-flow)
- [Project structure](#project-structure)
- [Local development](#local-development)
- [Match scoring operations](#match-scoring-operations)
- [Quality checks and production](#quality-checks-and-production)
- [Data model and access control](#data-model-and-access-control)

## Features

- **Authentication and profiles** — email/password sign-up, sign-in, sign-out, password recovery, and a profile created automatically for each new account.
- **Fixture browsing** — view fixtures by gameweek, with team details, kickoff times, and prediction status.
- **Score and scorer predictions** — submit a scoreline and assign the predicted goals to players from the participating squads. Scorer goal totals must match the predicted scoreline.
- **Kickoff lock** — predictions can be saved or updated before kickoff and are locked afterward. Database row-level security enforces ownership and kickoff rules.
- **Points and results** — scorelines and scorer picks are evaluated after matches finish.
- **Player dashboard** — see matches predicted, points, correct and incorrect match results, success rate, leaderboard rank, points by gameweek, and recent picks.
- **Leaderboard and player history** — compare players and review their available prediction history.
- **Premier League data import** — scripts load teams, players, and fixtures from the public Fantasy Premier League (FPL) API.

## Screenshots

Replace these two image paths with screenshots captured from the running app:

| Player dashboard | Fixtures and predictions |
| --- | --- |
| ![Player dashboard screenshot placeholder](./docs/screenshots/dashboard.png) | ![Fixtures and predictions screenshot placeholder](./docs/screenshots/fixtures-and-predictions.png) |

## Technology stack

| Area | Technology |
| --- | --- |
| Web framework and routing | Next.js 16 App Router |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, Geist fonts |
| Authentication and database | Supabase Auth, PostgreSQL, `@supabase/ssr`, Supabase JavaScript client |
| Football data | Fantasy Premier League public API |
| Validation and utilities | ESLint, `clsx`, `tailwind-merge` |

The app uses Next.js Cache Components and partial prerendering. Authenticated and request-specific content is streamed behind Suspense boundaries.

## User flow

1. **Create an account or sign in.** Sign-up creates a matching player profile in Supabase.
2. **Browse fixtures.** Open the current gameweek or navigate to another gameweek.
3. **Make a prediction.** Select a fixture, enter the home and away score, and assign goals to players. The assigned scorer goals must add up to each team's predicted score.
4. **Save before kickoff.** Predictions remain editable until kickoff. After kickoff, the UI and database policies prevent changes.
5. **Review results.** After a match finishes, the scoring job updates the final score, actual scorers, prediction points, and player totals.
6. **Track performance.** The dashboard summarizes season stats and recent predictions; the leaderboard shows global ranking, and player pages show prediction history.

### Points rules

- Exact scoreline: **5 points**.
- Correct result and exact goal difference, but not the exact scoreline: **3 points**.
- Correct match result with a different goal difference: **2 points**.
- For a non-exact scoreline, earn **1 point per team** when that team's predicted goal count is within one of the actual count.
- Earn **3 points per correctly predicted scorer goal**, up to the number of goals that player actually scored.
- Earn a further **2-point multi-goal bonus** when at least two goals were predicted for a player who scored at least two.

On the dashboard, “correct” and “incorrect” refer to predicting the match result (home win, draw, or away win), not the exact score. Success rate is calculated from scored predictions.

## Project structure

```text
.
├── public/                     # Static assets
├── scripts/
│   ├── seed-fpl.ts             # Import teams, players, and fixtures
│   └── score-fixtures.ts       # Update results and calculate points
├── src/
│   ├── app/
│   │   ├── (app)/              # Authenticated game routes and shared layout
│   │   │   ├── dashboard/      # Player stats and performance
│   │   │   ├── gameweeks/[gw]/ # Gameweek fixture board
│   │   │   ├── leaderboard/    # Global rankings
│   │   │   ├── players/[userId]/ # Player history
│   │   │   └── page.tsx        # Current fixtures
│   │   ├── (auth)/             # Login, sign-up, and password recovery
│   │   ├── api/health/         # Health-check endpoint
│   │   └── auth/callback/      # Supabase authentication callback
│   ├── components/             # Reusable UI grouped by domain
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── fixtures/
│   │   ├── layout/
│   │   ├── leaderboard/
│   │   ├── predictions/
│   │   └── ui/
│   ├── features/               # Domain queries, server actions, and state
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── fixtures/
│   │   └── predictions/
│   ├── lib/                    # Supabase/FPL clients, scoring, and utilities
│   └── types/                  # Database, FPL, and prediction types
├── supabase/
│   └── 001_init_epl_prediction.sql # Tables, RLS policies, profile trigger, leaderboard view
├── .env.example
├── next.config.ts
└── package.json
```

### Main routes

| Route | Purpose |
| --- | --- |
| `/` | Current gameweek fixtures and prediction entry |
| `/gameweeks/[gw]` | Fixtures for a selected gameweek |
| `/dashboard` | Signed-in player's statistics and recent predictions |
| `/leaderboard` | Global player rankings |
| `/players/[userId]` | A player's profile and prediction history |
| `/login`, `/signup` | Authentication |
| `/forgot-password`, `/reset-password` | Password recovery |

## Local development

### Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project

### 1. Install dependencies

```bash
npm ci
```

### 2. Configure Supabase

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/001_init_epl_prediction.sql`](./supabase/001_init_epl_prediction.sql).
3. Copy `.env.example` to `.env` and set your project values. On PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Set the following variables:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_or_publishable_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_or_secret_key
   ```

   `SUPABASE_SERVICE_ROLE_KEY` is required by the import and scoring scripts. Keep it secret; never expose it in browser code or commit it. The web app uses the public URL and anon/publishable key with Supabase row-level security.

4. Configure Supabase Auth's site URL and redirect allowlist for your deployment. For local development, allow the callback URL `http://localhost:3000/auth/callback` (including the query string used by password recovery). If the app runs at a different origin, set `NEXT_PUBLIC_SITE_URL` to that origin for password-reset redirects.

### 3. Import Premier League data

The web app reads fixtures, teams, and players from Supabase. Populate them from the FPL API:

```bash
npx tsx scripts/seed-fpl.ts
```

This script upserts teams, players, and fixtures and requires the Supabase service-role key. Run it again to refresh the data.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Match scoring operations

After finished results are available from the FPL API, run:

```bash
npx tsx scripts/score-fixtures.ts
```

The script updates finished fixtures and actual scorers, scores predictions, and recomputes affected player totals. It can be run manually or scheduled by your deployment/operations environment; this repository does not configure a scheduler.

## Quality checks and production

```bash
npm run lint
npm run build
npm start
```

Configure the same Supabase environment variables and Auth redirect URLs in the production environment. Provide `SUPABASE_SERVICE_ROLE_KEY` only to trusted server-side jobs that execute the import or scoring scripts.

## Data model and access control

The Supabase migration creates profiles, teams, players, fixtures, predictions, predicted scorers, and actual scorers, plus a leaderboard view. Row-level security lets users manage their own predictions before kickoff and restricts access to other users' picks until kickoff. Public catalog and leaderboard data are readable according to the migration's policies.
