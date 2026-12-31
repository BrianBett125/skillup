# SkillUp

[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-4_client-DC382D?logo=redis&logoColor=white)](https://redis.io/)

SkillUp is a full-stack course marketplace with separate Express (`Backend/`) and React + Vite (`Frontend/frontend/`) applications, backed by PostgreSQL (Sequelize) and Redis.

This is a **living README**. Update it and `docs/screenshots/` whenever routes, models, env vars, known issues, or UI states change.

## App Screenshots

Current captures live in `docs/screenshots/`. Both were taken against the Vite dev server and reflect the current UI, including placeholder copy and sample counters.

### Home Page (`/`)

`docs/screenshots/home.png` (1920x4949, full-page capture): top navigation bar, hero section, stats strip, "Why Choose Us" section, app store badges, and footer.

<p align="center">
  <img src="docs/screenshots/home.png" alt="SkillUp Home Page" width="85%" />
</p>

### About Page (`/about`)

`docs/screenshots/about.png` (1920x1126): navigation bar, About section with `react-countup` metrics, and footer. Note: currently displays placeholder lorem ipsum and unrelated sample metrics (for example "Patient Around World").

<p align="center">
  <img src="docs/screenshots/about.png" alt="SkillUp About Page" width="85%" />
</p>

### Screenshot Coverage

| Route | Component | Capture | Status |
|---|---|---|---|
| `/` | `Frontend/frontend/src/pages/Home/Home.jsx` | [`docs/screenshots/home.png`](docs/screenshots/home.png) | Captured |
| `/about` | `Frontend/frontend/src/pages/About/About.jsx` | [`docs/screenshots/about.png`](docs/screenshots/about.png) | Captured |
| `/login` | `Frontend/frontend/src/components/Login/Login.jsx` | None | Missing |
| `/register` | `Frontend/frontend/src/components/Register/Register.jsx` | None | Missing |
| `/cart` | `Frontend/frontend/src/pages/Cart/Cart.jsx` | None | Unrouted in `App.jsx` |

## Current Status

The backend implements most of the core domain API (auth, course creation, admin review, learner discovery, cart, and order processing). The frontend is currently a landing-page shell with partially wired auth dialogs and unfinished commerce views.

### Known Blockers and Broken Wiring

**Backend**
- `Backend/src/controllers/FileController.js:11` imports `../utils/similarityTest.js`, which is gitignored (`Backend/.gitignore:6`) and absent from the repo. Node will fail to load `FileController.js` until that module is added or the import is removed.
- `Backend/src/storage/synchronizeDb.js` does not import `Backend/src/modules/expertPurchasedCourses.js`, so `sequelize.sync({ alter: true })` will not create the `expert_purchased_courses` table.
- `Backend/src/middlewares/cors.js` and `Backend/src/controllers/UsersController.js` are empty. No CORS middleware is registered in `Backend/server.js`.
- `Backend/src/routes/videoRoutes.js` is not mounted in `Backend/server.js` and imports missing `videoController` and `authMiddleware` files.
- `Backend/src/controllers/cartController.js:29-35`: `addToCart` reads `course.status` before checking `if (!course)`.
- `Backend/src/controllers/FileController.js:317-322`: `deleteLesson` queries `status: 'draft'`, making the later `rejected` check unreachable.
- `POST /process-order` in `Backend/src/controllers/cartController.js` accepts `{ orderId, paid }` without authentication and uses simulated payment data from `Backend/src/utils/processPayment.js`.
- `GET /learner/courses/:courseId/lessons` in `Backend/src/controllers/LearnerController.js` checks login only, not whether the learner purchased the course.
- `Backend/package.json` has no test suite (`npm test` exits with error).

**Frontend**
- `Frontend/frontend/src/components/Register/Register.jsx` posts `{ first_name, second_name, email, password, roles }` and checks `res.data.status === "Success"`. The backend expects `{ firstName, lastName, email, password, password2, role }` (plus payment fields for experts) and returns `{ learnerId }` or `{ expertId }`.
- `Frontend/frontend/src/components/Login/Login.jsx` omits `role`, sends `withCredentials: true`, and checks `res.data.status === "Success"`. The backend requires `role` and returns `{ message, <role>Id, 'X-Token' }`.
- `Frontend/frontend/src/StoreContext.jsx` is commented out.
- `Frontend/frontend/src/pages/Cart/Cart.jsx` and `Frontend/frontend/src/pages/PlaceOrder/PlaceOrder.jsx` (syntax error on line 12) are unfinished and not routed in `Frontend/frontend/src/App.jsx`, even though `Navbar.jsx` links to `/cart`.
- API base URL `http://localhost:5000` is hardcoded in `Login.jsx:18` and `Register.jsx:22`.
- `Frontend/dashboard.jsx` is empty.

## Repository Layout

```text
skillup/
├── Backend/
│   ├── server.js                  # Express entry point (mounts 5 routers)
│   ├── package.json               # ES modules, npm run start-server
│   └── src/
│       ├── controllers/           # App, Auth, File, cart, CourseReview, Learner, Users (empty)
│       ├── middlewares/           # inputValidation, creatingCourse, addLessonValidation, updatLessonValidation, cors (empty)
│       ├── modules/               # Sequelize models (9 files)
│       ├── routes/                # auth, courseCreation, cart, courseReview, learner, video (unmounted)
│       ├── storage/               # db.js (Postgres), redis.js, synchronizeDb.js
│       └── utils/                 # orderIdCreation, processPayment (simulated), expertOrderProcessor, parseForm, customWelcome
├── Frontend/
│   ├── dashboard.jsx              # Empty placeholder
│   └── frontend/                  # React 18 + Vite 5 client
│       ├── public/                # Static images
│       └── src/
│           ├── components/        # Navbar, Header, Wrapper, Choice, PlayStore, Footer, Login, Register, etc.
│           ├── pages/             # Home, About, Cart (incomplete), PlaceOrder (incomplete)
│           ├── App.jsx            # Route definitions
│           └── StoreContext.jsx   # Commented out
└── docs/
    └── screenshots/               # home.png, about.png
```

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 5, React Router 6, Axios, Bootstrap 5, Reactstrap 9, `react-icons`, `react-countup` |
| Backend | Node.js (ES modules), Express 4 |
| Database | PostgreSQL via Sequelize 6 (`pg`, `pg-hstore`) |
| Sessions | Redis (`redis` v4) storing UUID tokens under `auth_<token>` |
| Auth & Uploads | `bcrypt`, `multer`, `formidable`, `uuid`, `nanoid` |

Note: `jsonwebtoken` is installed in `Backend/package.json` and imported in `Backend/src/controllers/AuthController.js:5`, but login currently issues Redis-stored UUIDs sent in the `X-Token` header, not JWTs.

## Data Model

| Model file | Table | Key fields & notes |
|---|---|---|
| `Backend/src/modules/users.js` | `learners` | UUID `id`, `firstName`, `lastName`, unique `email`, `password`, `role` (`learner`) |
| `Backend/src/modules/expert.js` | `experts` | UUID `id`, `firstName`, `lastName`, `email`, `password`, `paymentMethod` (`mpesa`/`bank`), bank/mpesa fields, `role` (`expert`) |
| `Backend/src/modules/admin.js` | `admins` | UUID `id`, `firstName`, `lastName`, unique `email`, `password`, `role` (`admin`), `category` |
| `Backend/src/modules/course.js` | `courses` | UUID `id`, `expertId`, `topic`, `description`, `category` (9 enum values), `price`, `status` (`draft`, `pending approval`, `approved`, `rejected`) |
| `Backend/src/modules/lesson.js` | `lessons` | UUID `id`, `courseId` (cascade delete), `title`, `description`, `contentPath`, `videoPath` |
| `Backend/src/modules/Cart.js` | `carts` | UUID `id`, `userId`, `courseId` |
| `Backend/src/modules/order.js` | `orders` | 6-char `id` (`nanoid`), `userId`, `totalAmount`, `status` (`pending`, `completed`, `failed`, `canceled`, `refund-requested`), `paymentDetails` (JSONB), `courseIds` |
| `Backend/src/modules/purchasedCourse.js` | `user_purchased_courses` | UUID `id`, `userId`, `courseId`, `purchaseDate` |
| `Backend/src/modules/expertPurchasedCourses.js` | `expert_purchased_courses` | UUID `id`, `expertId`, `courseId`, `amount` (80% of course price), `paymentStatus` (`not disbursed`/`disbursed`). Not yet imported in `synchronizeDb.js`. |

## API Reference

Mounted in `Backend/server.js`. Protected endpoints read the session token from the `X-Token` request header (TTL: 2h admin, 5h expert, 24h learner).

### Auth and Health (`Backend/src/routes/authRoutes.js`)

| Method | Path | Handler |
|---|---|---|
| `GET` | `/status` | `AppController.getStatus` (Postgres + Redis status) |
| `POST` | `/register` | `validateRegistration`, `register` |
| `POST` | `/login` | `login` |
| `POST` | `/logout` | `logout` |

### Expert Courses and Lessons (`Backend/src/routes/courseCreationRouters.js`)

| Method | Path | Handler |
|---|---|---|
| `GET` | `/expert/welcome-note` | `FileController.getWelcomeNote` |
| `POST` | `/courses` | `validateCourseCreation`, `FileController.createNewCourse` |
| `GET` | `/courses` | `FileController.getExpertCourses` |
| `GET` | `/expert-paid-courses` | `FileController.getExpertPaidCourses` |
| `DELETE` | `/courses/:courseId` | `FileController.deleteCourse` |
| `POST` | `/courses/:courseId/submit` | `FileController.submitCourse` |
| `POST` | `/courses/:courseId/lessons` | `uploadFiles`, `validateLesson`, `FileController.addLesson` |
| `GET` | `/expert/courses/:courseId/lessons` | `FileController.getLessonsByCourse` |
| `PUT` | `/courses/:courseId/lessons/:lessonId` | `FileController.updateLesson` |
| `DELETE` | `/courses/:courseId/lessons/:lessonId` | `FileController.deleteLesson` |

### Admin Review (`Backend/src/routes/courseReview.js`)

| Method | Path | Handler |
|---|---|---|
| `GET` | `/admin/welcome-note` | `CourseReviewController.getWelcomeNote` |
| `GET` | `/admin/courses` | `CourseReviewController.getCoursesOfAdminExpertise` |
| `POST` | `/admin/courses/:courseId/approve` | `CourseReviewController.approveCourse` |
| `POST` | `/admin/courses/:courseId/reject` | `CourseReviewController.rejectCourse` |

### Learner Discovery (`Backend/src/routes/learnerRoutes.js`)

| Method | Path | Handler |
|---|---|---|
| `GET` | `/learner/welcome-note` | `LearnerController.getWelcomeNote` |
| `GET` | `/learner/available-courses` | `LearnerController.getAvailableCourses` |
| `GET` | `/learner/search` | `LearnerController.searchCourse` |
| `GET` | `/learner/purchased-courses` | `LearnerController.getLearnerPurchasedCourses` |
| `GET` | `/learner/courses/:courseId/lessons` | `LearnerController.getLessonsBasedOnCourseId` |

### Cart and Orders (`Backend/src/routes/cartRoute.js`)

| Method | Path | Handler |
|---|---|---|
| `POST` | `/cart/:courseId` | `addToCart` |
| `GET` | `/cart` | `viewCart` |
| `DELETE` | `/cart/:courseId` | `removeFromCart` |
| `POST` | `/checkout` | `checkout` |
| `POST` | `/process-order` | `processOrder` (simulated payment in `processPayment.js`) |

Unmounted: `Backend/src/routes/videoRoutes.js` defines `POST /create` and `GET /purchased` referencing missing modules.

## Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL
- Redis running at `redis://localhost:6379` (hardcoded in `Backend/src/storage/redis.js:5`)

### Backend Environment

Create `Backend/.env` with the variables read by `Backend/server.js:10` and `Backend/src/storage/db.js:8-12`:

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your-password
DB_NAME=skillup
```

Do not commit `.env` (already ignored by `Backend/.gitignore`).

### Install and Run

Backend:

```bash
cd Backend
npm install
npm run start-server
```

Frontend:

```bash
cd Frontend/frontend
npm install
npm run dev
```

Frontend build and lint:

```bash
cd Frontend/frontend
npm run build
npm run lint
```

## Updating Screenshots

1. Start the frontend (`cd Frontend/frontend && npm run dev`).
2. Capture updated views and save PNG files under `docs/screenshots/`.
3. Update the **App Screenshots** section and **Screenshot Coverage** table above in the same commit.

## Verification Log

Checked against commit `da11948` (base `origin/master`):
- Pass 1: Read `Backend/server.js`, all files in `Backend/src/routes/`, `Backend/src/modules/`, `Backend/src/controllers/`, `Backend/src/storage/`, `Backend/src/middlewares/`, and `Backend/src/utils/`.
- Pass 2: Verified `process.env.*` usage, hardcoded `localhost:5000` URLs, route declarations, and `Backend/.gitignore` via grep/shell commands.
- Pass 3: Inspected `docs/screenshots/home.png` (1920x4949) and `docs/screenshots/about.png` (1920x1126) directly as images.
- Unverified: Runtime execution of backend startup, frontend `npm run dev` / `npm run build`, and live API requests (dependencies are not installed and Postgres/Redis were not started in this docs-only pass).

## Authors

- [Brian Bett](https://github.com/BrianBett125)
- [Njenga Mwangi](https://github.com/willykar)
