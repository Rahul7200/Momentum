from datetime import date, datetime, timedelta
import sqlite3
import uuid

from app.config import settings
from app.models import DailySnapshot, FocusSession, Habit, HabitLog, Task


def test_health_endpoint(client):
    res = client.get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "healthy"
    assert body["app"] == settings.app_name


def test_quick_capture_and_rollover(client, db_session):
    tomorrow_str = (date.today() + timedelta(days=1)).isoformat()
    res = client.post(
        "/api/v1/tasks/quick-capture",
        json={"rawInput": "Ship FastAPI auth tomorrow !high #Momentum"},
    )
    assert res.status_code == 200
    task = res.json()
    assert task["title"] == "Ship FastAPI auth"
    assert task["priority"] == "high"
    assert task["tag"] == "Momentum"
    assert task["dueDate"] == tomorrow_str

    # Insert an overdue task from 2 days ago
    overdue_date = (date.today() - timedelta(days=2)).isoformat()
    overdue_task = Task(
        id=str(uuid.uuid4()),
        title="Overdue task",
        priority="med",
        status="todo",
        due_date=overdue_date,
        tag="General",
    )
    db_session.add(overdue_task)
    db_session.commit()

    rollover_res = client.post("/api/v1/tasks/rollover")
    assert rollover_res.status_code == 200
    rolled = rollover_res.json()
    today_str = date.today().isoformat()
    assert any(t["id"] == overdue_task.id and t["dueDate"] == today_str for t in rolled)


def test_cascading_goal_progress(client):
    yg_res = client.post(
        "/api/v1/goals/yearly",
        json={"title": "Launch Momentum", "category": "Career", "year": 2026},
    )
    assert yg_res.status_code == 200
    yg_id = yg_res.json()["id"]

    mg_res = client.post(
        "/api/v1/goals/monthly",
        json={
            "title": "Finish Backend API",
            "month": "December",
            "category": "Career",
            "yearlyGoalId": yg_id,
        },
    )
    assert mg_res.status_code == 200
    mg_id = mg_res.json()["id"]

    ms1_res = client.post(
        "/api/v1/goals/milestones",
        json={"title": "Build models", "weekLabel": "Week 50", "monthlyGoalId": mg_id},
    )
    ms2_res = client.post(
        "/api/v1/goals/milestones",
        json={"title": "Write pytest suite", "weekLabel": "Week 50", "monthlyGoalId": mg_id},
    )
    assert ms1_res.status_code == 200
    assert ms2_res.status_code == 200
    ms1_id = ms1_res.json()["id"]

    # Toggle first of two milestones -> MonthlyGoal 50%, YearlyGoal 50%
    toggle_res = client.patch(f"/api/v1/goals/milestones/{ms1_id}/toggle")
    assert toggle_res.status_code == 200
    assert toggle_res.json()["completed"] is True

    monthly_list = client.get("/api/v1/goals/monthly").json()
    mg = next(m for m in monthly_list if m["id"] == mg_id)
    assert mg["progress"] == 50

    yearly_list = client.get("/api/v1/goals/yearly").json()
    yg = next(y for y in yearly_list if y["id"] == yg_id)
    assert yg["progress"] == 50


def test_habit_toggle_and_streak_recalculation(client, db_session):
    habit_res = client.post(
        "/api/v1/habits",
        json={"name": "Deep Work 45m", "category": "Focus"},
    )
    assert habit_res.status_code == 200
    habit_id = habit_res.json()["id"]

    # Seed yesterday's completion so toggling today gives a 2-day streak
    yesterday_str = (date.today() - timedelta(days=1)).isoformat()
    db_session.add(
        HabitLog(
            id=str(uuid.uuid4()),
            habit_id=habit_id,
            log_date=yesterday_str,
            status="completed",
        )
    )
    db_session.commit()

    toggle_res = client.post(f"/api/v1/habits/{habit_id}/toggle", json={})
    assert toggle_res.status_code == 200
    updated = toggle_res.json()
    assert updated["completedToday"] is True
    assert updated["streak"] == 2
    assert updated["bestStreak"] == 2
    assert updated["consistencyPct"] == round((2 / 14) * 100)

    # Toggling again today removes today's completion and drops streak back to 1
    untoggle_res = client.post(f"/api/v1/habits/{habit_id}/toggle", json={})
    assert untoggle_res.status_code == 200
    reverted = untoggle_res.json()
    assert reverted["completedToday"] is False
    assert reverted["streak"] == 1


def test_analytics_summary_and_rule_insights(client, db_session):
    today = date.today()
    # Add an overdue task -> triggers rule-rollover
    db_session.add(
        Task(
            id=str(uuid.uuid4()),
            title="Carryover task",
            priority="high",
            status="todo",
            due_date=(today - timedelta(days=1)).isoformat(),
            tag="Deep Work",
        )
    )
    # Add a 7-day streak habit -> triggers rule-streak
    db_session.add(
        Habit(
            id="h-streak",
            name="Morning Run",
            category="Health",
            streak=7,
            best_streak=7,
            consistency_pct=50,
        )
    )
    # Add 3 focus sessions at 09:00 -> triggers rule-peak-focus
    base_dt = datetime.combine(today, datetime.min.time()).replace(hour=9)
    for i in range(3):
        db_session.add(
            FocusSession(
                id=str(uuid.uuid4()),
                category="Deep Work",
                duration_min=25,
                started_at=base_dt - timedelta(days=i),
            )
        )
    # Add daily snapshots for summary
    db_session.add(
        DailySnapshot(
            date=today.isoformat(),
            momentum_score=80,
            tasks_completed=3,
            habits_completed=2,
            focus_minutes=75,
        )
    )
    db_session.commit()

    insights_res = client.get("/api/v1/analytics/insights")
    assert insights_res.status_code == 200
    insights = insights_res.json()
    insight_ids = {item["id"] for item in insights}
    assert "rule-rollover" in insight_ids
    assert "rule-streak-h-streak" in insight_ids
    assert "rule-peak-focus" in insight_ids

    summary_res = client.get("/api/v1/analytics/summary?days=14")
    assert summary_res.status_code == 200
    summary = summary_res.json()
    assert summary["windowDays"] == 14
    assert summary["averageMomentumScore"] == 80.0
    assert summary["totalFocusMinutes"] == 75
    assert summary["focusByCategory"][0]["category"] == "Deep Work"
    assert summary["focusByCategory"][0]["minutes"] == 75


def test_safe_sqlite_backup_endpoint(client, tmp_path, monkeypatch):
    db_file = tmp_path / "test_momentum.db"
    backup_dir = tmp_path / "backups"

    with sqlite3.connect(db_file) as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS ping (id INTEGER PRIMARY KEY);")
        conn.execute("INSERT INTO ping (id) VALUES (1);")
        conn.commit()

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{db_file.as_posix()}")
    monkeypatch.setattr(settings, "backup_dir", str(backup_dir))

    res = client.post("/api/v1/system/backup")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["backupFile"].startswith("momentum_")
    assert body["backupFile"].endswith(".db")
    assert (backup_dir / body["backupFile"]).exists()

