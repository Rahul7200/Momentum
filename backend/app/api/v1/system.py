# app/api/v1/system.py
from datetime import datetime
from pathlib import Path
import sqlite3
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.config import settings
from app.database.session import get_db
from app.models import Habit, JournalEntry, MonthlyGoal, Task, YearlyGoal

router = APIRouter(prefix="/system", tags=["System & Backups"])


@router.post("/backup")
def create_sqlite_backup():
    if not settings.database_url.startswith("sqlite:///"):
        raise HTTPException(status_code=400, detail="Backup endpoint supports SQLite databases only.")

    src_path = Path(settings.database_url.replace("sqlite:///", "", 1)).resolve()
    if not src_path.exists():
        raise HTTPException(status_code=404, detail="Database file not found.")

    backup_dir = Path(settings.backup_dir).resolve()
    backup_dir.mkdir(parents=True, exist_ok=True)

    stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    dst_path = backup_dir / f"momentum_{stamp}.db"

    # Safe online SQLite backup (WAL-compatible)
    with sqlite3.connect(src_path) as src_conn, sqlite3.connect(dst_path) as dst_conn:
        src_conn.backup(dst_conn)

    # Keep only the 7 most recent backups
    backups = sorted(backup_dir.glob("momentum_*.db"), key=lambda p: p.stat().st_mtime, reverse=True)
    for old_file in backups[7:]:
        old_file.unlink(missing_ok=True)

    return {"status": "ok", "backupFile": dst_path.name, "totalBackups": min(len(backups), 7)}


@router.get("/export")
def export_all_json(db: Session = Depends(get_db)):
    return {
        "exportedAt": datetime.utcnow().isoformat(),
        "yearlyGoals": [g.title for g in db.query(YearlyGoal).all()],
        "monthlyGoals": [g.title for g in db.query(MonthlyGoal).all()],
        "tasksCount": db.query(Task).count(),
        "habitsCount": db.query(Habit).count(),
        "journalEntriesCount": db.query(JournalEntry).count(),
    }