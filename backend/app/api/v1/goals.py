from typing import List
import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models import MonthlyGoal, WeeklyMilestone, YearlyGoal
from app.schemas.momentum import (
    MonthlyGoalCreate,
    MonthlyGoalOut,
    WeeklyMilestoneCreate,
    WeeklyMilestoneOut,
    YearlyGoalCreate,
    YearlyGoalOut,
)
from app.services.momentum_service import recalculate_goal_progress

router = APIRouter(prefix="/goals", tags=["Goals"])


@router.get("/yearly", response_model=List[YearlyGoalOut])
def list_yearly_goals(db: Session = Depends(get_db)):
    return db.query(YearlyGoal).all()


@router.post("/yearly", response_model=YearlyGoalOut)
def create_yearly_goal(payload: YearlyGoalCreate, db: Session = Depends(get_db)):
    goal = YearlyGoal(id=str(uuid.uuid4()), **payload.model_dump())
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


@router.get("/monthly", response_model=List[MonthlyGoalOut])
def list_monthly_goals(db: Session = Depends(get_db)):
    return db.query(MonthlyGoal).all()


@router.post("/monthly", response_model=MonthlyGoalOut)
def create_monthly_goal(payload: MonthlyGoalCreate, db: Session = Depends(get_db)):
    goal = MonthlyGoal(id=str(uuid.uuid4()), **payload.model_dump())
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


@router.get("/milestones", response_model=List[WeeklyMilestoneOut])
def list_milestones(db: Session = Depends(get_db)):
    return db.query(WeeklyMilestone).all()


@router.post("/milestones", response_model=WeeklyMilestoneOut)
def create_milestone(payload: WeeklyMilestoneCreate, db: Session = Depends(get_db)):
    ms = WeeklyMilestone(id=str(uuid.uuid4()), **payload.model_dump())
    db.add(ms)
    db.commit()
    db.refresh(ms)
    recalculate_goal_progress(db, ms.monthly_goal_id)
    return ms


@router.patch("/milestones/{milestone_id}/toggle", response_model=WeeklyMilestoneOut)
def toggle_milestone(milestone_id: str, db: Session = Depends(get_db)):
    ms = db.query(WeeklyMilestone).filter(WeeklyMilestone.id == milestone_id).first()
    if not ms:
        raise HTTPException(status_code=404, detail="Milestone not found")
    ms.completed = not ms.completed
    db.commit()
    db.refresh(ms)
    recalculate_goal_progress(db, ms.monthly_goal_id)
    return ms