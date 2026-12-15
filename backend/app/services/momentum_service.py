from datetime import date, datetime, timedelta
import re
import uuid
from sqlalchemy.orm import Session
from app.models import (
    DailySnapshot,
    FocusSession,
    Habit,
    HabitLog,
    MonthlyGoal,
    Task,
    WeeklyMilestone,
    YearlyGoal,
)


def recalculate_goal_progress(db: Session, monthly_goal_id: str | None) -> None:
    """Cascades completion from WeeklyMilestones -> MonthlyGoal -> YearlyGoal."""
    if not monthly_goal_id:
        return

    mg = db.query(MonthlyGoal).filter(MonthlyGoal.id == monthly_goal_id).first()
    if not mg:
        return

    milestones = db.query(WeeklyMilestone).filter(WeeklyMilestone.monthly_goal_id == mg.id).all()
    if milestones:
        done = sum(1 for m in milestones if m.completed)
        mg.progress = round((done / len(milestones)) * 100)
        if mg.progress == 100:
            mg.status = "completed"
        elif mg.status == "completed":
            mg.status = "on_track"

    if mg.yearly_goal_id:
        yg = db.query(YearlyGoal).filter(YearlyGoal.id == mg.yearly_goal_id).first()
        if yg and yg.monthly_goals:
            yg.progress = round(sum(m.progress for m in yg.monthly_goals) / len(yg.monthly_goals))

    db.commit()


def parse_quick_capture(raw_input: str) -> dict:
    """Parses 'Ship FastAPI auth tomorrow !high #Momentum' into structured Task fields."""
    today = date.today()
    due_date = today.isoformat()
    priority = "med"
    tag = "General"

    text = raw_input.strip()

    # Priority (!high, !med, !low)
    prio_match = re.search(r"!(high|med|low)\b", text, re.IGNORECASE)
    if prio_match:
        priority = prio_match.group(1).lower()
        text = re.sub(r"!(high|med|low)\b", "", text, flags=re.IGNORECASE)

    # Tag (#Momentum)
    tag_match = re.search(r"#([A-Za-z0-9_-]+)", text)
    if tag_match:
        tag = tag_match.group(1)
        text = re.sub(r"#[A-Za-z0-9_-]+", "", text)

    # Relative Dates (today, tomorrow)
    if re.search(r"\btomorrow\b", text, re.IGNORECASE):
        due_date = (today + timedelta(days=1)).isoformat()
        text = re.sub(r"\btomorrow\b", "", text, flags=re.IGNORECASE)
    elif re.search(r"\btoday\b", text, re.IGNORECASE):
        due_date = today.isoformat()
        text = re.sub(r"\btoday\b", "", text, flags=re.IGNORECASE)

    clean_title = re.sub(r"\s+", " ", text).strip() or "Untitled Task"
    return {
        "title": clean_title,
        "priority": priority,
        "tag": tag,
        "due_date": due_date,
    }


def recalculate_habit_stats(db: Session, habit: Habit) -> None:
    """Computes current streak, best streak, and 14-day consistency %."""
    today = date.today()
    logs = db.query(HabitLog).filter(HabitLog.habit_id == habit.id).all()
    completed_dates = {log.log_date for log in logs if log.status == "completed"}
    excused_dates = {log.log_date for log in logs if log.status == "skipped"}

    # Current streak walking backwards from today (or yesterday if not checked yet today)
    streak = 0
    cursor = today if today.isoformat() in completed_dates else today - timedelta(days=1)
    while True:
        d_str = cursor.isoformat()
        if d_str in completed_dates:
            streak += 1
            cursor -= timedelta(days=1)
        elif d_str in excused_dates:
            cursor -= timedelta(days=1)  # Streak freeze on intentional skip
        else:
            break

    habit.streak = streak
    habit.best_streak = max(habit.best_streak, streak)

    # 14-day consistency %
    last_14 = [(today - timedelta(days=i)).isoformat() for i in range(14)]
    hits = sum(1 for d in last_14 if d in completed_dates)
    habit.consistency_pct = round((hits / 14) * 100)


def sync_today_snapshot(db: Session) -> DailySnapshot:
    """Recalculates and saves today's Momentum Score (0-100) into daily_snapshots."""
    today_str = date.today().isoformat()

    todays_tasks = db.query(Task).filter(Task.due_date == today_str).all()
    tasks_done = sum(1 for t in todays_tasks if t.status == "done")
    task_ratio = (tasks_done / len(todays_tasks)) if todays_tasks else 0.5

    habits = db.query(Habit).all()
    habits_done = (
        db.query(HabitLog)
        .filter(HabitLog.log_date == today_str, HabitLog.status == "completed")
        .count()
    )
    habit_ratio = (habits_done / len(habits)) if habits else 0.5

    focus_sessions = (
        db.query(FocusSession)
        .filter(FocusSession.started_at >= datetime.combine(date.today(), datetime.min.time()))
        .all()
    )
    focus_mins = sum(s.duration_min for s in focus_sessions)
    focus_bonus = min(1.0, focus_mins / 60.0)  # Full bonus at 60 mins focus

    # Weighted blend: 45% tasks, 40% habits, 15% focus
    score = round((task_ratio * 45) + (habit_ratio * 40) + (focus_bonus * 15))
    score = max(0, min(100, score))

    snap = db.query(DailySnapshot).filter(DailySnapshot.date == today_str).first()
    if not snap:
        snap = DailySnapshot(date=today_str)
        db.add(snap)

    snap.momentum_score = score
    snap.tasks_completed = tasks_done
    snap.habits_completed = habits_done
    snap.focus_minutes = focus_mins
    db.commit()
    db.refresh(snap)
    return snap