from datetime import date, timedelta
import pandas as pd
from sqlalchemy.orm import Session
from app.models import DailySnapshot, FocusSession, MonthlyGoal, Task


def build_analytics_payload(db: Session, days: int = 14) -> dict:
    """Computes time-series trends, category focus hours, and goal velocity using Pandas."""
    cutoff = (date.today() - timedelta(days=days - 1)).isoformat()

    # 1. Daily Momentum & Task Trend
    snapshots = (
        db.query(DailySnapshot)
        .filter(DailySnapshot.date >= cutoff)
        .order_by(DailySnapshot.date.asc())
        .all()
    )

    if snapshots:
        df_snap = pd.DataFrame(
            [
                {
                    "date": s.date,
                    "momentumScore": s.momentum_score,
                    "tasksCompleted": s.tasks_completed,
                    "habitsCompleted": s.habits_completed,
                    "focusMinutes": s.focus_minutes,
                }
                for s in snapshots
            ]
        )
        avg_score = round(float(df_snap["momentumScore"].mean()), 1)
        total_focus_min = int(df_snap["focusMinutes"].sum())
        daily_series = df_snap.to_dict(orient="records")
    else:
        avg_score = 0.0
        total_focus_min = 0
        daily_series = []

    # 2. Focus Time by Category
    sessions = db.query(FocusSession).all()
    if sessions:
        df_sess = pd.DataFrame(
            [{"category": s.category or "General", "minutes": s.duration_min} for s in sessions]
        )
        cat_grouped = (
            df_sess.groupby("category", as_index=False)["minutes"]
            .sum()
            .sort_values(by="minutes", ascending=False)
        )
        category_breakdown = cat_grouped.to_dict(orient="records")
    else:
        # Fallback to logged minutes on tasks if no standalone focus_sessions exist yet
        tasks = db.query(Task).filter(Task.time_logged_min > 0).all()
        if tasks:
            df_tasks = pd.DataFrame(
                [{"category": t.tag or "General", "minutes": t.time_logged_min} for t in tasks]
            )
            category_breakdown = (
                df_tasks.groupby("category", as_index=False)["minutes"]
                .sum()
                .sort_values(by="minutes", ascending=False)
                .to_dict(orient="records")
            )
        else:
            category_breakdown = [{"category": "Deep Work", "minutes": 0}]

    # 3. Goal Velocity Summary
    monthly_goals = db.query(MonthlyGoal).all()
    goal_velocity = [
        {
            "id": mg.id,
            "title": mg.title,
            "category": mg.category,
            "progress": mg.progress,
            "status": mg.status,
        }
        for mg in monthly_goals
    ]

    return {
        "windowDays": days,
        "averageMomentumScore": avg_score,
        "totalFocusMinutes": total_focus_min,
        "dailyTrend": daily_series,
        "focusByCategory": category_breakdown,
        "goalVelocity": goal_velocity,
    }