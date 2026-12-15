from datetime import date, datetime
from typing import List, Optional
import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models import FocusSession, Task
from app.schemas.momentum import (
    FocusLogRequest,
    QuickCaptureRequest,
    TaskCreate,
    TaskOut,
    TaskUpdate,
)
from app.services.momentum_service import parse_quick_capture, sync_today_snapshot

router = APIRouter(prefix="/tasks", tags=["Tasks"])


@router.get("", response_model=List[TaskOut])
def list_tasks(status: Optional[str] = None, db: Session = Depends(get_db)):
    q = db.query(Task)
    if status:
        q = q.filter(Task.status == status)
    return q.order_by(Task.due_date.asc(), Task.created_at.desc()).all()


@router.post("", response_model=TaskOut)
def create_task(payload: TaskCreate, db: Session = Depends(get_db)):
    data = payload.model_dump()
    if not data.get("due_date"):
        data["due_date"] = date.today().isoformat()
    task = Task(id=str(uuid.uuid4()), **data)
    db.add(task)
    db.commit()
    db.refresh(task)
    sync_today_snapshot(db)
    return task


@router.post("/quick-capture", response_model=TaskOut)
def quick_capture_task(payload: QuickCaptureRequest, db: Session = Depends(get_db)):
    parsed = parse_quick_capture(payload.raw_input)
    task = Task(id=str(uuid.uuid4()), **parsed)
    db.add(task)
    db.commit()
    db.refresh(task)
    sync_today_snapshot(db)
    return task


@router.post("/rollover", response_model=List[TaskOut])
def rollover_overdue_tasks(db: Session = Depends(get_db)):
    today_str = date.today().isoformat()
    overdue = db.query(Task).filter(Task.status != "done", Task.due_date < today_str).all()
    for t in overdue:
        t.due_date = today_str
    db.commit()
    sync_today_snapshot(db)
    return db.query(Task).filter(Task.due_date == today_str).all()


@router.patch("/{task_id}", response_model=TaskOut)
def update_task(task_id: str, payload: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    updates = payload.model_dump(exclude_unset=True)
    for k, v in updates.items():
        setattr(task, k, v)

    if updates.get("status") == "done" and not task.completed_at:
        task.completed_at = datetime.utcnow()
    elif updates.get("status") and updates.get("status") != "done":
        task.completed_at = None

    db.commit()
    db.refresh(task)
    sync_today_snapshot(db)
    return task


@router.post("/{task_id}/focus", response_model=TaskOut)
def log_focus_session(task_id: str, payload: FocusLogRequest, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    session = FocusSession(
        id=str(uuid.uuid4()),
        task_id=task.id,
        category=payload.category or task.tag or "Deep Work",
        duration_min=payload.duration_min,
    )
    task.time_logged_min += payload.duration_min
    db.add(session)
    db.commit()
    db.refresh(task)
    sync_today_snapshot(db)
    return task


@router.delete("/{task_id}")
def delete_task(task_id: str, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    db.delete(task)
    db.commit()
    sync_today_snapshot(db)
    return {"deleted": True, "id": task_id}