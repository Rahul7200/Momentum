# app/api/v1/journal.py
from datetime import date
from typing import List
import uuid
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models import JournalEntry
from app.schemas.momentum import JournalOut, JournalUpsert

router = APIRouter(prefix="/journal", tags=["Journal"])


@router.get("", response_model=List[JournalOut])
def list_journal_entries(db: Session = Depends(get_db)):
    return db.query(JournalEntry).order_by(JournalEntry.entry_date.desc()).all()


@router.post("", response_model=JournalOut)
def upsert_journal_entry(payload: JournalUpsert, db: Session = Depends(get_db)):
    target_date = payload.entry_date or date.today().isoformat()
    entry = db.query(JournalEntry).filter(JournalEntry.entry_date == target_date).first()

    if entry:
        entry.mood = payload.mood
        entry.win = payload.win
        entry.blocker = payload.blocker
        entry.tomorrow_priority = payload.tomorrow_priority
        entry.notes = payload.notes
    else:
        entry = JournalEntry(
            id=str(uuid.uuid4()),
            entry_date=target_date,
            mood=payload.mood,
            win=payload.win,
            blocker=payload.blocker,
            tomorrow_priority=payload.tomorrow_priority,
            notes=payload.notes,
        )
        db.add(entry)

    db.commit()
    db.refresh(entry)
    return entry