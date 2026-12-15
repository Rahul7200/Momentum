from datetime import date
from typing import List, Optional
import uuid
from fastapi import APIRouter, Body, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models import Habit, HabitLog
from app.schemas.momentum import HabitCreate, HabitLogOut, HabitOut, HabitToggleRequest
from app.services.momentum_service import recalculate_habit_stats, sync_today_snapshot

router = APIRouter(prefix="/habits", tags=["Habits"])


def _serialize_habit(habit: Habit) -> HabitOut:
    today_str = date.today().isoformat()
    sorted_logs = sorted(habit.logs, key=lambda l: l.log_date)
    completed_today = any(
        log.log_date == today_str and log.status == "completed" for log in sorted_logs
    )
    return HabitOut(
        id=habit.id,
        name=habit.name,
        category=habit.category,
        streak=habit.streak,
        best_streak=habit.best_streak,
        consistency_pct=habit.consistency_pct,
        completed_today=completed_today,
        logs=[HabitLogOut.model_validate(log) for log in sorted_logs],
    )


@router.get("", response_model=List[HabitOut])
def list_habits(db: Session = Depends(get_db)):
    habits = db.query(Habit).all()
    return [_serialize_habit(h) for h in habits]


@router.post("", response_model=HabitOut)
def create_habit(payload: HabitCreate, db: Session = Depends(get_db)):
    habit = Habit(
        id=str(uuid.uuid4()),
        name=payload.name,
        category=payload.category,
    )
    db.add(habit)
    db.commit()
    db.refresh(habit)
    sync_today_snapshot(db)
    return _serialize_habit(habit)


@router.post("/{habit_id}/toggle", response_model=HabitOut)
def toggle_habit(
    habit_id: str,
    payload: Optional[HabitToggleRequest] = Body(default=None),
    db: Session = Depends(get_db),
):
    habit = db.query(Habit).filter(Habit.id == habit_id).first()
    if not habit:
        raise HTTPException(status_code=404, detail="Habit not found")

    req = payload or HabitToggleRequest()
    target_date = req.log_date or date.today().isoformat()

    existing = (
        db.query(HabitLog)
        .filter(HabitLog.habit_id == habit.id, HabitLog.log_date == target_date)
        .first()
    )

    if existing:
        if req.status == "completed" and existing.status == "completed":
            db.delete(existing)
        else:
            existing.status = req.status
            existing.skip_note = req.skip_note
    else:
        db.add(
            HabitLog(
                id=str(uuid.uuid4()),
                habit_id=habit.id,
                log_date=target_date,
                status=req.status,
                skip_note=req.skip_note,
            )
        )

    db.flush()
    recalculate_habit_stats(db, habit)
    db.commit()
    sync_today_snapshot(db)
    db.refresh(habit)
    return _serialize_habit(habit)

