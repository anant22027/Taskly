# ✦ Taskly — My Personal Task Manager

A task board I built to manage my day-to-day work which include job applications, side projects, learning goals, and daily todos. It's intentionally simple: three stages, priority flags, and clean UI that doesn't get in my way.

---

## Why I built it this way

I'm actively searching for opportunities while working on side projects, and I needed something I'd **actually use daily** , not a showcase app. The workflow I follow:

1. **Morning**: Dump everything into `Todo` with priorities set
2. **During the day**: Move cards to `In Progress` as I pick them up
3. **Evening**: Review `Done` (it's satisfying to see progress)

I chose a dark, minimal aesthetic because I stare at this screen for hours. No clutter, no noise.

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Frontend | React + TypeScript | My primary stack; type safety matters |
| Styling | Pure CSS with variables | No Tailwind bloat for a focused app |
| Backend | FastAPI (Python) | Fast to write, auto-docs, async-ready |
| Database | SQLite | Zero setup; good enough for personal use |
| Auth | JWT (python-jose + passlib) | Stateless, easy to extend |

---

## Features

- **Auth**: Register/Login with JWT - sessions last 7 days
- **Kanban Board**: Three columns - Todo, In Progress, Done
- **Task management**: Create, edit, delete, move between stages
- **Priorities**: High / Medium / Low with visual indicators
- **Progress bar**: Shows % of tasks completed at a glance
- **Filters**: Filter by priority across the whole board
- **Loading & error states**: Handled throughout

---

## Project Structure

```
taskmanager/
├── backend/
│   ├── main.py          # FastAPI app, all routes
│   ├── database.py      # SQLAlchemy models + session
│   ├── auth.py          # JWT utils, password hashing
│   ├── schemas.py       # Pydantic request/response models
│   └── requirements.txt
└── frontend/
    └── src/
        ├── App.tsx          # Root, auth gate
        ├── AuthContext.tsx  # Auth state + localStorage
        ├── AuthPage.tsx     # Login + Register UI
        ├── Board.tsx        # Main kanban dashboard
        ├── TaskCard.tsx     # Individual task card (edit inline)
        ├── AddTaskModal.tsx # New task modal
        └── api.ts           # Axios client + typed API calls
```

---

## Running locally

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API docs available at `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
REACT_APP_API_URL=http://localhost:8000 npm start
```

---

## API Endpoints

```
POST /auth/register    Register new user
POST /auth/login       Login, returns JWT
GET  /auth/me          Get current user

GET    /tasks          List all tasks (optional ?stage= filter)
POST   /tasks          Create task
PATCH  /tasks/:id      Update task (title, desc, stage, priority)
DELETE /tasks/:id      Delete task

GET /health            Health check
```

---

## Assumptions & Tradeoffs

**SQLite over PostgreSQL** — This is a personal tool. SQLite is zero-config and file-based. I'd switch to Postgres if I ever make this multi-tenant or deploy at scale.

**No drag-and-drop** — I deliberately skipped DnD (even though I installed `@dnd-kit`). Moving tasks via the context menu is faster when you're on a laptop. I'd add DnD for a team-facing version.

**JWT stored in localStorage** — Not ideal for high-security apps, but fine for a personal tool. HttpOnly cookies would be the production choice.

**No pagination** — I don't expect to have thousands of tasks. If I did, I'd add `limit/offset` to the GET /tasks endpoint.

**7-day JWT expiry** — Long enough to not be annoying, short enough to eventually expire.

**CORS set to `*`** — Acceptable for personal use; would be locked to specific origins in production.
