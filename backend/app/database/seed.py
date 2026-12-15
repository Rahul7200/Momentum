from datetime import date, datetime, timedelta
import uuid
from sqlalchemy.orm import Session
from app.models import (
    DailySnapshot,
    FocusSession,
    Habit,
    HabitLog,
    JournalEntry,
    MonthlyGoal,
    Task,
    WeeklyMilestone,
    YearlyGoal,
)
from app.services.momentum_service import recalculate_habit_stats


def seed_initial_data(db: Session) -> None:
    """Seeds initial Notebook & Stickers sample data if the database is empty."""
    if db.query(YearlyGoal).count() > 0 or db.query(Task).count() > 0:
        return

    today = date.today()
    today_str = today.isoformat()
    yesterday_str = (today - timedelta(days=1)).isoformat()

    # 1. Yearly Goals
    yg1 = YearlyGoal(
        id="yg-1",
        title="Ship Momentum v1.0 & Grow to 1,000 Active Makers",
        description="Build a tactile, joyful productivity OS and launch publicly with strong community retention.",
        category="Career",
        quarter="Q4 2026",
        year=2026,
        progress=50,
    )
    yg2 = YearlyGoal(
        id="yg-2",
        title="Run Half-Marathon Under 1h 50m",
        description="Stay consistent with 4x/week aerobic base runs, strength training, and mobility.",
        category="Health",
        quarter="Q4 2026",
        year=2026,
        progress=50,
    )
    yg3 = YearlyGoal(
        id="yg-3",
        title="Master Applied Systems & AI Engineering",
        description="Complete 6 deep-dive architecture projects and publish technical notes.",
        category="Learning",
        quarter="Q4 2026",
        year=2026,
        progress=0,
    )
    db.add_all([yg1, yg2, yg3])

    # 2. Monthly Goals
    mg1 = MonthlyGoal(
        id="mg-1",
        yearly_goal_id="yg-1",
        title="Finalize Momentum Full-Stack & Sticker Design System",
        month="December",
        category="Career",
        status="on_track",
        progress=50,
    )
    mg2 = MonthlyGoal(
        id="mg-2",
        yearly_goal_id="yg-2",
        title="Log 110 km Winter Base Mileage",
        month="December",
        category="Health",
        status="on_track",
        progress=50,
    )
    mg3 = MonthlyGoal(
        id="mg-3",
        yearly_goal_id="yg-3",
        title="Publish FastAPI + Async Worker Benchmark Notes",
        month="December",
        category="Learning",
        status="at_risk",
        progress=0,
    )
    db.add_all([mg1, mg2, mg3])

    # 3. Weekly Milestones
    milestones = [
        WeeklyMilestone(
            id="wm-1",
            monthly_goal_id="mg-1",
            title="Complete Notebook & Stickers UI primitives + AppShell",
            week_label="Week 50",
            completed=True,
        ),
        WeeklyMilestone(
            id="wm-2",
            monthly_goal_id="mg-1",
            title="Wire FastAPI SQLite persistence & pytest suite",
            week_label="Week 50",
            completed=False,
        ),
        WeeklyMilestone(
            id="wm-3",
            monthly_goal_id="mg-2",
            title="Complete 28 km across 4 morning runs",
            week_label="Week 50",
            completed=True,
        ),
        WeeklyMilestone(
            id="wm-4",
            monthly_goal_id="mg-2",
            title="Hit 2 mobility & strength sessions",
            week_label="Week 50",
            completed=False,
        ),
        WeeklyMilestone(
            id="wm-5",
            monthly_goal_id="mg-3",
            title="Draft latency comparison charts & code snippets",
            week_label="Week 50",
            completed=False,
        ),
    ]
    db.add_all(milestones)

    # 4. Tasks
    tasks = [
        Task(
            id="t-1",
            title="Wire FastAPI endpoints to Momentum React frontend",
            notes="Verify CORS, fallback behavior, and live SQLite persistence.",
            priority="high",
            status="in_progress",
            due_date=today_str,
            tag="Momentum",
            goal_id="mg-1",
            time_estimate_min=60,
            time_logged_min=25,
        ),
        Task(
            id="t-2",
            title="Run 7 km easy aerobic base loop",
            notes="Keep heart rate in Zone 2.",
            priority="med",
            status="done",
            due_date=today_str,
            tag="Health",
            goal_id="mg-2",
            time_estimate_min=45,
            time_logged_min=45,
            completed_at=datetime.utcnow(),
        ),
        Task(
            id="t-3",
            title="Review analytics Pandas rollup edge cases",
            notes="Check empty focus_sessions fallback.",
            priority="med",
            status="todo",
            due_date=today_str,
            tag="Deep Work",
            goal_id="mg-3",
            time_estimate_min=30,
            time_logged_min=0,
        ),
        Task(
            id="t-4",
            title="Clean up GitHub README & architecture diagram",
            notes="Carryover from yesterday.",
            priority="low",
            status="todo",
            due_date=yesterday_str,
            tag="Momentum",
            goal_id="mg-1",
            time_estimate_min=30,
            time_logged_min=0,
        ),
    ]
    db.add_all(tasks)

    # 5. Habits & 14-day Logs
    habit_specs = [
        ("h-1", "Deep Work 45m", "Focus", 10),
        ("h-2", "Morning Run / Mobility", "Health", 8),
        ("h-3", "Read 20 Pages", "Learning", 9),
        ("h-4", "Evening Shutdown Note", "Mindfulness", 7),
    ]
    for hid, name, cat, days_hit in habit_specs:
        habit = Habit(id=hid, name=name, category=cat)
        db.add(habit)
        db.flush()
        for offset in range(1, days_hit + 1):
            log_d = (today - timedelta(days=offset)).isoformat()
            db.add(
                HabitLog(
                    id=str(uuid.uuid4()),
                    habit_id=hid,
                    log_date=log_d,
                    status="completed",
                )
            )
        db.flush()
        recalculate_habit_stats(db, habit)

    # 6. Focus Sessions (for Peak Focus Window & category chart)
    now = datetime.utcnow().replace(hour=9, minute=30, second=0, microsecond=0)
    db.add_all(
        [
            FocusSession(id="fs-1", task_id="t-1", category="Momentum", duration_min=25, started_at=now - timedelta(days=2)),
            FocusSession(id="fs-2", task_id="t-2", category="Health", duration_min=45, started_at=now - timedelta(days=1)),
            FocusSession(id="fs-3", task_id="t-1", category="Deep Work", duration_min=25, started_at=now),
        ]
    )

    # 7. Historical DailySnapshots (last 10 days)
    sample_scores = [64, 70, 58, 76, 82, 79, 68, 85, 88, 74]
    for i, sc in enumerate(sample_scores):
        d_str = (today - timedelta(days=10 - i)).isoformat()
        db.add(
            DailySnapshot(
                date=d_str,
                momentum_score=sc,
                tasks_completed=2 + (i % 3),
                habits_completed=3 + (i % 2),
                focus_minutes=25 + (i % 3) * 20,
            )
        )

    # 8. Journal Entries
    db.add(
        JournalEntry(
            id="j-1",
            entry_date=yesterday_str,
            mood="focused",
            win="Finished the Notebook & Stickers visual system and got all charts rendering cleanly.",
            blocker="Need to finish wiring frontend state to FastAPI SQLite.",
            tomorrow_priority="Complete full-stack wiring and run end-to-end verification.",
            notes="Morning 9:30 AM block was super productive.",
        )
    )

    db.commit()

