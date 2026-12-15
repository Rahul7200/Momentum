# Momentum — Notebook & Stickers Productivity OS

**Momentum** is a full-stack personal productivity operating system combining a tactile **"Notebook & Stickers"** React interface with a **FastAPI + SQLite (WAL)** modular monolith, an offline **Pandas + Python rule-based intelligence engine**, and optional **Gemini AI** coaching.

---

## Highlights

- **Notebook & Stickers UI:** Paper-light & Midnight Sketchbook dark themes, Washi tape accents, tactile sticker cards, folder tabs, and confetti celebrations.
- **Natural-Language Quick Capture:** Type `Ship FastAPI auth tomorrow !high #Momentum` to auto-parse due dates, priority, and goal tags.
- **Cascading Goal Hierarchy:** Checking off a `WeeklyMilestone` automatically recalculates `MonthlyGoal` and `YearlyGoal` progress percentages.
- **Habit Streaks & Freeze Support:** 14-day contribution heatmaps, current/best streak tracking, and instant consistency rollups.
- **Offline Python Intelligence Engine:** Deterministic rule insights (carryover alerts, mid-month pace checks, streak celebrations, peak focus window, day-of-week dip detection) and Pandas time-series rollups with zero external API calls required.
- **Safe Online SQLite Backups:** One-click **Backup DB** button in the navbar triggers a WAL-compatible `sqlite3.backup()` snapshot into `backups/` (retaining the 7 most recent backups).
- **Optional Gemini AI Coach:** Set `GEMINI_API_KEY` in `.env` for AI goal breakdown & weekly reviews, or run 100% offline with deterministic templates.

---

## Architecture

```
+-------------------------------------------------------------------+
|  Frontend (React 19 + TypeScript + Vite + Tailwind + Recharts)    |
|  http://localhost:5173                                            |
|  - MomentumContext + api.ts (REST + graceful mockData fallback)   |
+---------------------------------+---------------------------------+
                                  | REST / JSON (CORS)
                                  v
+-------------------------------------------------------------------+
|  Backend Modular Monolith (FastAPI + SQLAlchemy 2.0)              |
|  http://localhost:8000/api/v1                                     |
|  +-- API Routers: dashboard, goals, tasks, habits, analytics,     |
|  |                journal, ai, system                             |
|  +-- Services: Quick-capture parser, cascading goals, streaks     |
|  +-- Offline Intelligence: Pandas rollups + Python rule engine    |
|  +-- Optional AI: google-genai client (with offline fallback)     |
+---------------------------------+---------------------------------+
                                  | SQLAlchemy ORM (WAL Mode)
                                  v
+-------------------------------------------------------------------+
|  SQLite Database (`data/momentum.db`) + Backups (`backups/*.db`)  |
+-------------------------------------------------------------------+
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 6, Tailwind CSS 4, Recharts, Lucide Icons, Canvas Confetti |
| **Backend** | Python 3.12, FastAPI, SQLAlchemy 2.0, Pydantic v2, Uvicorn |
| **Analytics & Intelligence** | Pandas 2.2, deterministic Python rule engine |
| **Database** | SQLite with `PRAGMA journal_mode=WAL` & online `sqlite3.backup()` |
| **Optional AI** | Google GenAI SDK (`google-genai`) |
| **Testing** | Pytest + FastAPI `TestClient` (in-memory SQLite `StaticPool`) |

---

## Quick Start

### 1. Backend (FastAPI + SQLite)

**Windows (PowerShell):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**macOS / Linux:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Run backend tests:
```bash
pytest -v
```

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### 3. Docker Compose (Optional)

```bash
docker compose up --build
```

