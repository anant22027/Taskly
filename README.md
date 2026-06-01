# Taskly - My Personal Task Manager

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
