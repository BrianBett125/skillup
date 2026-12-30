# SkillUp

[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)

**SkillUp** is a full-stack course marketplace for discovering courses, enrolling learners, managing course content, and processing purchases. The repository contains separate React and Express applications with a PostgreSQL data layer and Redis-backed support.

> **Living documentation:** this README reflects the repository as it exists today. Keep it and `docs/screenshots/` updated as routes, services, and UI states change.

## Preview

| Home page | About page |
|---|---|
| ![SkillUp home page](docs/screenshots/home.png) | ![SkillUp about page](docs/screenshots/about.png) |

## Core capabilities

- Role-based learner and instructor accounts
- Course discovery and detailed course pages
- Course, lesson, cart, and enrollment management
- Course reviews and paid-course records
- User authentication with JWT support
- PostgreSQL persistence with Sequelize models
- Redis connection support
- Responsive React UI and reusable component sections

## Architecture

```text
skillup/
├── Frontend/
│   └── frontend/           # React 18 + Vite client
│       ├── public/         # Static product imagery
│       └── src/
│           ├── components/ # Navigation, hero, content, login, and footer UI
│           └── pages/      # Home, About, Cart, and order views
└── Backend/
    ├── server.js           # Express entry point
    └── src/
        ├── controllers/    # Authentication, courses, cart, and learner operations
        ├── middlewares/    # Request validation
        ├── modules/        # Sequelize models
        ├── routes/         # Public and protected API route definitions
        ├── storage/        # PostgreSQL and Redis configuration
        └── utils/          # Payment, upload, and order helpers
```

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, Bootstrap, Reactstrap |
| Backend | Node.js, Express 4 |
| Database | PostgreSQL, Sequelize |
| Cache/session | Redis |
| Authentication | JWT and bcrypt |
| Media/uploads | Multer and formidable |

## API surface

| Resource | Example routes |
|---|---|
| Authentication | `GET /status`, `POST /register`, `POST /login`, `POST /logout` |
| Courses | `GET /courses`, `POST /courses`, `DELETE /courses/:courseId`, `POST /courses/:courseId/submit` |
| Lessons | `POST /courses/:courseId/lessons`, `GET /expert/courses/:courseId/lessons`, `PUT .../lessons/:lessonId`, `DELETE .../lessons/:lessonId` |
| Cart | `POST /cart/:courseId`, `GET /cart`, `DELETE /cart/:courseId`, `POST /checkout`, `POST /process-order` |
| Learner | Learner routes are defined in `Backend/src/routes/learnerRoutes.js` |
| Reviews | Review routes are defined in `Backend/src/routes/courseReview.js` |

## Local development

### Prerequisites

- Node.js 18 or newer
- npm
- PostgreSQL
- Redis

### 1. Start PostgreSQL and Redis

Ensure PostgreSQL is running and create the database named by `DB_NAME`. Redis should be available at `redis://localhost:6379`.

### 2. Configure the backend

Create `Backend/.env`:

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your-password
DB_NAME=skillup
JWT_SECRET=replace-with-a-long-random-secret
```

Keep real secrets out of Git and never commit `.env`.

### 3. Install and start the backend

```bash
cd Backend
npm install
npm run start-server
```

The API listens on `http://localhost:5000` by default.

### 4. Install and start the frontend

```bash
cd Frontend/frontend
npm install
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

### 5. Production build

```bash
cd Frontend/frontend
npm run build
npm run preview
```

The build output is generated in `Frontend/frontend/dist/`.

## Environment and service notes

- The frontend calls the API at `http://localhost:5000` in login and registration components.
- Sequelize synchronizes and alters configured database tables during backend startup.
- Redis is optional for startup but may be required for features that use cache/session helpers.
- Configure CORS origins before deploying the frontend and API to separate domains.
- Several frontend sections still contain placeholder copy.

## Updating screenshots

1. Start the frontend with `npm run dev`.
2. Open the application at the Vite URL.
3. Capture desktop and mobile views.
4. Save optimized PNG files under `docs/screenshots/`.
5. Update this section whenever routes or primary UI states change.

Recommended captures:

- Home page
- Login dialog
- Registration page
- Course/cart flow
- About page
- Mobile home and navigation

## Project status

- Replace placeholder marketing copy and sample counters
- Add or complete course and cart UI flows
- Centralize the API base URL in the frontend
- Add automated tests and API documentation
- Add production deployment configuration

## Contributing

1. Create a feature branch.
2. Make focused frontend or backend changes.
3. Run the relevant build or lint command.
4. Add or refresh screenshots for visible UI changes.
5. Open a pull request with setup or migration notes.

## Authors

- [Brian Bett](https://github.com/BrianBett125)
- [Njenga Mwangi](https://github.com/willykar)
