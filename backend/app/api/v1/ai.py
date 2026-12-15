# app/api/v1/ai.py
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.ai.gemini_client import (
    GoalBreakdownResponse,
    WeeklyReviewResponse,
    break_down_goal,
    generate_weekly_review,
)
from app.analytics.engine import build_analytics_payload
from app.database.session import get_db
from app.models import Habit

router = APIRouter(prefix="/ai", tags=["Optional AI Assistant"])


class GoalBreakdownRequest(BaseModel):
    goal_title: str
    category: str = "Career"


@router.post("/breakdown", response_model=GoalBreakdownResponse)
def ai_goal_breakdown(payload: GoalBreakdownRequest):
    return break_down_goal(goal_title=payload.goal_title, category=payload.category)


@router.post("/weekly-review", response_model=WeeklyReviewResponse)
def ai_weekly_review(db: Session = Depends(get_db)):
    stats = build_analytics_payload(db, days=7)
    top_habit = db.query(Habit).order_by(Habit.streak.desc()).first()
    stats["topHabit"] = top_habit.name if top_habit else "Daily Habits"
    return generate_weekly_review(stats)