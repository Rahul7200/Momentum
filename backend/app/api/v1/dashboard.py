# app/api/v1/dashboard.py
from datetime import date
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api.v1.habits import _serialize_habit
from app.database.session import get_db
from app.intelligence.rules import generate_rule_insights
from app.models import Habit, MonthlyGoal, Task, WeeklyMilestone, YearlyGoal
from app.schemas.momentum import DashboardOut
from app.services.momentum_service import sync_today_snapshot

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("", response_model=DashboardOut)
def get_dashboard(db: Session = Depends(get_db)):
    today_str = date.today().isoformat()
    snap = sync_today_snapshot(db)

    rollover_count = (
        db.query(Task).filter(Task.status != "done", Task.due_date < today_str).count()
    )
    tasks_today = (
        db.query(Task)
        .filter(Task.due_date == today_str)
        .order_by(Task.status.asc(), Task.created_at.desc())
        .all()
    )
    habits = [_serialize_habit(h) for h in db.query(Habit).all()]
    yearly_goals = db.query(YearlyGoal).all()
    monthly_goals = db.query(MonthlyGoal).all()
    weekly_milestones = db.query(WeeklyMilestone).all()
    insights = generate_rule_insights(db)

    return DashboardOut(
        today_date=today_str,
        daily_momentum_score=snap.momentum_score,
        rollover_count=rollover_count,
        tasks_today=tasks_today,
        habits=habits,
        yearly_goals=yearly_goals,
        monthly_goals=monthly_goals,
        weekly_milestones=weekly_milestones,
        top_insight=insights[0] if insights else None,
    )