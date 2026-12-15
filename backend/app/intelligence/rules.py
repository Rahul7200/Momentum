from datetime import date, timedelta
from typing import List
import pandas as pd
from sqlalchemy.orm import Session
from app.models import DailySnapshot, FocusSession, Habit, MonthlyGoal, Task
from app.schemas.momentum import InsightAlertOut


def generate_rule_insights(db: Session) -> List[InsightAlertOut]:
    """Deterministic Python intelligence engine—runs 100% offline with zero AI APIs."""
    insights: List[InsightAlertOut] = []
    today = date.today()
    today_str = today.isoformat()

    # Rule 1: Overdue / Rollover backlog alert
    overdue_count = (
        db.query(Task).filter(Task.status != "done", Task.due_date < today_str).count()
    )
    if overdue_count > 0:
        insights.append(
            InsightAlertOut(
                id="rule-rollover",
                type="warning",
                title=f"{overdue_count} Unfinished Task{'s' if overdue_count > 1 else ''} Waiting",
                message=f"You have {overdue_count} carryover task(s) from earlier days. Use 1-click Rollover or trim low-priority items.",
            )
        )

    # Rule 2: Monthly Goals Behind Pace (past day 15 of the month with <40% progress)
    if today.day >= 15:
        lagging = (
            db.query(MonthlyGoal)
            .filter(MonthlyGoal.status != "completed", MonthlyGoal.progress < 40)
            .all()
        )
        for mg in lagging[:2]:
            insights.append(
                InsightAlertOut(
                    id=f"rule-goal-pace-{mg.id}",
                    type="warning",
                    title=f"Goal Behind Pace: {mg.title}",
                    message=f"We are past mid-month and '{mg.title}' sits at {mg.progress}%. Break off one 30-minute milestone today.",
                )
            )

    # Rule 3: Habit Streak Celebrations (>= 7 days)
    top_habits = (
        db.query(Habit).filter(Habit.streak >= 7).order_by(Habit.streak.desc()).all()
    )
    if top_habits:
        best = top_habits[0]
        insights.append(
            InsightAlertOut(
                id=f"rule-streak-{best.id}",
                type="celebration",
                title=f"{best.streak}-Day Streak on {best.name}!",
                message=f"You're running at {best.consistency_pct}% consistency over the last 14 days. Protect today's check-in to keep the chain alive.",
            )
        )

    # Rule 4: Peak Focus Window Detection via Pandas
    sessions = db.query(FocusSession).all()
    if len(sessions) >= 3:
        df_s = pd.DataFrame([{"hour": s.started_at.hour, "mins": s.duration_min} for s in sessions])
        peak_hour = int(df_s.groupby("hour")["mins"].sum().idxmax())
        period = "AM" if peak_hour < 12 else "PM"
        display_hour = peak_hour if 1 <= peak_hour <= 12 else (12 if peak_hour % 12 == 0 else peak_hour % 12)
        insights.append(
            InsightAlertOut(
                id="rule-peak-focus",
                type="tip",
                title=f"Peak Deep Work Window: ~{display_hour}:00 {period}",
                message="Your logged Pomodoro blocks cluster around this hour. Guard it for your hardest task.",
            )
        )

    # Rule 5: Day-of-Week Dip Detection
    cutoff = (today - timedelta(days=21)).isoformat()
    snaps = db.query(DailySnapshot).filter(DailySnapshot.date >= cutoff).all()
    if len(snaps) >= 7:
        df = pd.DataFrame(
            [
                {
                    "dow": date.fromisoformat(s.date).strftime("%A"),
                    "score": s.momentum_score,
                }
                for s in snaps
            ]
        )
        dow_means = df.groupby("dow")["score"].mean()
        weakest_day = str(dow_means.idxmin())
        weakest_score = round(float(dow_means.min()))
        overall_avg = round(float(df["score"].mean()))
        if overall_avg - weakest_score >= 10:
            insights.append(
                InsightAlertOut(
                    id="rule-dow-dip",
                    type="tip",
                    title=f"{weakest_day} Momentum Dip ({weakest_score} avg)",
                    message=f"Your score averages {overall_avg}, but drops on {weakest_day}s. Schedule lighter maintenance tasks that day.",
                )
            )

    if not insights:
        insights.append(
            InsightAlertOut(
                id="rule-steady",
                type="celebration",
                title="Smooth Sailing Today",
                message="No overdue bottlenecks detected. Knock out your top priority task first for an early Momentum boost.",
            )
        )

    return insights