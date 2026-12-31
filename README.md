# SKILLUP

[![Live Demo](https://img.shields.io/badge/Vercel-skillup--zeta.vercel.app-000000?logo=vercel&logoColor=white)](https://skillup-zeta.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)

**Train smarter. Play better.**

SKILLUP is a football training web app focused on structured, repeatable sessions across 8 skills and 6 progression levels. The frontend in `Frontend/frontend/` matches the live deployment at [https://skillup-zeta.vercel.app/](https://skillup-zeta.vercel.app/) and tracks XP, levels, daily missions, streaks, and completed drills in local browser storage.

## App Screenshots

All captures below were taken from [https://skillup-zeta.vercel.app/](https://skillup-zeta.vercel.app/) at `1440x900` (full-page capture) and stored under `docs/screenshots/`.

### Home (`/`)

Hero section with tilted player preview card, Why SKILLUP, 8-skill training system, How It Works, free workout preview (`First Touch Builder`), Weekly XP and Daily Streak progress cards, player feedback, full access pricing (`€4.99 one-time`), and FAQ accordion.

<p align="center">
  <img src="docs/screenshots/home.png" alt="SKILLUP Home Page" width="85%" />
</p>

### Program Roadmap (`/program`)

Six-level progression roadmap (`BEGINNER` through `MASTER`). Level 1 is marked `Available` in preview mode; levels 2 to 6 are marked `Locked in preview`.

<p align="center">
  <img src="docs/screenshots/program.png" alt="SKILLUP Program Roadmap" width="85%" />
</p>

### Training Hub / Dashboard (`/dashboard`)

Displays current level, XP progress bar, daily streak, total training minutes, completed workouts count, recommended workout (`First Touch Builder`), interactive daily missions, recent achievements, and quick access links.

<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="SKILLUP Dashboard" width="85%" />
</p>

### Training Library (`/workouts`)

Two-column catalog of all 6 focused sessions with level badge, duration, drill count, and direct link to each workout detail view.

<p align="center">
  <img src="docs/screenshots/workouts.png" alt="SKILLUP Workouts Library" width="85%" />
</p>

### Workout Detail (`/workouts/:slug`)

Example capture of `First Touch Builder` (`/workouts/player-first-touch`). Each exercise shows category, difficulty, target reps/time, XP reward, `How:` instructions, `Goal:`, and a `COMPLETE` button that awards XP and updates progress.

<p align="center">
  <img src="docs/screenshots/workout-detail.png" alt="SKILLUP Workout Detail" width="85%" />
</p>

### Create Profile (`/signup`, `/login`)

Onboarding form where players pick a username, experience level (`BEGINNER`, `PLAYER`, `ADVANCED`), field position (10 positions: `GK` to `ST`), and main training goal.

<p align="center">
  <img src="docs/screenshots/signup.png" alt="SKILLUP Create Profile" width="85%" />
</p>

### Player Profile (`/profile`)

Shows player metadata (`position · experience · goal`), level progress bar, total XP earned, streak days, unlocked badges, and a 14-day activity grid.

<p align="center">
  <img src="docs/screenshots/profile.png" alt="SKILLUP Player Profile" width="85%" />
</p>

### Checkout (`/checkout`)

Full-access summary (`€4.99 one-time`) and payment integration notice. Checkout is intentionally disabled until a real Stripe Checkout session and webhook are connected.

<p align="center">
  <img src="docs/screenshots/checkout.png" alt="SKILLUP Checkout" width="85%" />
</p>

### Help Center (`/faq`)

Expandable FAQ list covering the program, one-time pricing, home training, XP rules, purchase emails, and local progress storage.

<p align="center">
  <img src="docs/screenshots/faq.png" alt="SKILLUP Help Center FAQ" width="85%" />
</p>

### Screenshot Coverage

| Route | Page Component | Screenshot |
|---|---|---|
| `/` | `Frontend/frontend/src/pages/HomePage.jsx` | [`docs/screenshots/home.png`](docs/screenshots/home.png) |
| `/program` | `Frontend/frontend/src/pages/ProgramPage.jsx` | [`docs/screenshots/program.png`](docs/screenshots/program.png) |
| `/dashboard` | `Frontend/frontend/src/pages/DashboardPage.jsx` | [`docs/screenshots/dashboard.png`](docs/screenshots/dashboard.png) |
| `/workouts` | `Frontend/frontend/src/pages/WorkoutsPage.jsx` | [`docs/screenshots/workouts.png`](docs/screenshots/workouts.png) |
| `/workouts/:slug` | `Frontend/frontend/src/pages/WorkoutDetailPage.jsx` | [`docs/screenshots/workout-detail.png`](docs/screenshots/workout-detail.png) |
| `/signup`, `/login` | `Frontend/frontend/src/pages/SignupPage.jsx` | [`docs/screenshots/signup.png`](docs/screenshots/signup.png) |
| `/profile` | `Frontend/frontend/src/pages/ProfilePage.jsx` | [`docs/screenshots/profile.png`](docs/screenshots/profile.png) |
| `/checkout` | `Frontend/frontend/src/pages/CheckoutPage.jsx` | [`docs/screenshots/checkout.png`](docs/screenshots/checkout.png) |
| `/faq` | `Frontend/frontend/src/pages/FaqPage.jsx` | [`docs/screenshots/faq.png`](docs/screenshots/faq.png) |

## How the App Works

### Progression System

- **8 core skills**: Ball Mastery, First Touch, Dribbling, 1v1 Skills, Speed & Agility, Finishing, Weak Foot, Football IQ.
- **6 levels and workouts** (3 exercises each, 18 drills total):
  1. `beginner-ball` — **Ball Control Starter** (Level 1, 14 min, +130 XP, Ball Mastery)
  2. `player-first-touch` — **First Touch Builder** (Level 2, 18 min, +170 XP, First Touch)
  3. `advanced-1v1` — **1v1 Creator** (Level 3, 22 min, +220 XP, 1v1 Skills)
  4. `elite-finishing` — **Elite Finisher** (Level 4, 25 min, +255 XP, Finishing)
  5. `pro-speed` — **Pro Speed Session** (Level 5, 20 min, +270 XP, Speed & Agility)
  6. `master-iq` — **Master The Game** (Level 6, 28 min, +315 XP, Football IQ)

### State, XP, and Persistence

All progression logic is isolated in `Frontend/frontend/src/state/progressStore.js` and persisted via `localStorage` under the key `skillup_player_state_v1` in `Frontend/frontend/src/context/SkillupContext.jsx`:

- **Initial player state**: `username: "Player"`, `experienceLevel: "PLAYER"`, `position: "CM"`, `mainGoal: "Ball mastery"`, `xp: 180`, `streakDays: 3`, `totalMinutes: 42`.
- **Level formula**: `XP_PER_LEVEL = 300`. `level = Math.floor(xp / 300) + 1`, `progressPercent = Math.round(((xp % 300) / 300) * 100)`.
- **Completing drills**: clicking `COMPLETE` on `/workouts/:slug` awards that drill's XP once and disables duplicate claims. When all 3 drills in a workout are finished, the workout slug is added to `completedWorkouts` and its duration is added to `totalMinutes`.
- **Daily missions**: toggling any mission on `/dashboard` adds or removes its XP (`+60`, `+40`, `+50` XP).
- **Onboarding**: submitting `/signup` saves username (blank defaults to `Player`), experience level, position, and main goal, then navigates to `/dashboard`.
- **Payments and auth**: checkout on `/checkout` is intentionally disabled until Stripe Checkout and webhook verification are connected. No fake payments are simulated.

### Responsive Navigation

- **Desktop**: sticky top bar (`Program`, `Dashboard`, `Workouts`, `FAQ`, `START TRAINING` button).
- **Mobile (`<= 820px`)**: bottom tab bar (`Home`, `Program`, `Train`, `Profile`).

## Repository Layout

```text
skillup/
├── Frontend/
│   └── frontend/
│       ├── index.html
│       ├── package.json
│       ├── vercel.json              # SPA rewrites for direct route loads
│       └── src/
│           ├── App.jsx              # Route definitions (9 pages)
│           ├── main.jsx             # BrowserRouter + SkillupProvider
│           ├── index.css            # Dark theme design tokens & responsive layout
│           ├── components/
│           │   └── Layout.jsx       # Navbar, Footer, MobileNav
│           ├── context/
│           │   └── SkillupContext.jsx
│           ├── data/
│           │   └── skillupData.js   # Skills, workouts, drills, missions, FAQs
│           ├── pages/               # HomePage, ProgramPage, DashboardPage, WorkoutsPage,
│           │                        # WorkoutDetailPage, SignupPage, ProfilePage, CheckoutPage, FaqPage
│           └── state/
│               ├── progressStore.js
│               └── progressStore.test.js
├── Backend/                         # Legacy Express + Postgres + Redis backend (unchanged)
└── docs/
    └── screenshots/                 # 9 captures from https://skillup-zeta.vercel.app/
```

## Local Development

### Prerequisites

- Node.js 18+

### Install and Run

```bash
cd Frontend/frontend
npm install
npm run dev
```

### Build, Lint, and Test

```bash
cd Frontend/frontend

# Unit tests (Node built-in test runner)
node --test src/state/progressStore.test.js

# Production build
npm run build

# ESLint on active source files
npx eslint src/App.jsx src/main.jsx src/components/Layout.jsx src/context/SkillupContext.jsx src/data/skillupData.js src/state/progressStore.js src/pages/HomePage.jsx src/pages/ProgramPage.jsx src/pages/DashboardPage.jsx src/pages/WorkoutsPage.jsx src/pages/WorkoutDetailPage.jsx src/pages/SignupPage.jsx src/pages/ProfilePage.jsx src/pages/CheckoutPage.jsx src/pages/FaqPage.jsx
```

## Verification Log

- Live capture: Playwright crawled 14 routes on `https://skillup-zeta.vercel.app/` and saved 9 key screenshots into `docs/screenshots/`.
- Build and tests: `node --test src/state/progressStore.test.js` (`4/4` pass), `npm run build` (clean production bundle), ESLint (`0` errors, `0` warnings on active files).
- Interactive checks via Playwright against `vite preview`: mission toggle (`180 -> 240 XP`), exercise completion (`240 -> 280 XP`, `COMPLETED` state), and `/signup` profile creation (`Welcome back, Alex10.`).

## Authors

- [Brian Bett](https://github.com/BrianBett125)
- [Njenga Mwangi](https://github.com/willykar)
