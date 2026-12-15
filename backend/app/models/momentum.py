from datetime import datetime
from typing import List, Optional
from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.session import Base


class YearlyGoal(Base):
    __tablename__ = "yearly_goals"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    title: Mapped[str] = mapped_column(String, nullable=False)
    description: Mapped[str] = mapped_column(Text, default="")
    category: Mapped[str] = mapped_column(String, default="Career")
    quarter: Mapped[str] = mapped_column(String, default="Q4 2026")
    year: Mapped[int] = mapped_column(Integer, default=2026)
    progress: Mapped[int] = mapped_column(Integer, default=0)

    monthly_goals: Mapped[List["MonthlyGoal"]] = relationship(
        back_populates="yearly_goal",
        cascade="all, delete-orphan",
    )


class MonthlyGoal(Base):
    __tablename__ = "monthly_goals"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    title: Mapped[str] = mapped_column(String, nullable=False)
    month: Mapped[str] = mapped_column(String, default="December")
    category: Mapped[str] = mapped_column(String, default="Career")
    status: Mapped[str] = mapped_column(String, default="on_track")
    progress: Mapped[int] = mapped_column(Integer, default=0)
    yearly_goal_id: Mapped[Optional[str]] = mapped_column(
        String, ForeignKey("yearly_goals.id", ondelete="SET NULL"), nullable=True
    )

    yearly_goal: Mapped[Optional["YearlyGoal"]] = relationship(back_populates="monthly_goals")
    milestones: Mapped[List["WeeklyMilestone"]] = relationship(
        back_populates="monthly_goal",
        cascade="all, delete-orphan",
    )


class WeeklyMilestone(Base):
    __tablename__ = "weekly_milestones"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    title: Mapped[str] = mapped_column(String, nullable=False)
    week_label: Mapped[str] = mapped_column(String, default="This Week")
    completed: Mapped[bool] = mapped_column(Boolean, default=False)
    monthly_goal_id: Mapped[Optional[str]] = mapped_column(
        String, ForeignKey("monthly_goals.id", ondelete="SET NULL"), nullable=True
    )

    monthly_goal: Mapped[Optional["MonthlyGoal"]] = relationship(back_populates="milestones")


class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    title: Mapped[str] = mapped_column(String, nullable=False)
    notes: Mapped[str] = mapped_column(Text, default="")
    priority: Mapped[str] = mapped_column(String, default="med")
    status: Mapped[str] = mapped_column(String, default="todo")
    due_date: Mapped[str] = mapped_column(String, nullable=False)
    recurring: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    tag: Mapped[str] = mapped_column(String, default="General")
    goal_id: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    time_estimate_min: Mapped[int] = mapped_column(Integer, default=30)
    time_logged_min: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    completed_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)

    subtasks: Mapped[List["Subtask"]] = relationship(
        back_populates="task",
        cascade="all, delete-orphan",
    )


class Subtask(Base):
    __tablename__ = "subtasks"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    task_id: Mapped[str] = mapped_column(String, ForeignKey("tasks.id", ondelete="CASCADE"))
    title: Mapped[str] = mapped_column(String, nullable=False)
    completed: Mapped[bool] = mapped_column(Boolean, default=False)

    task: Mapped["Task"] = relationship(back_populates="subtasks")


class FocusSession(Base):
    __tablename__ = "focus_sessions"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    task_id: Mapped[Optional[str]] = mapped_column(
        String, ForeignKey("tasks.id", ondelete="SET NULL"), nullable=True
    )
    category: Mapped[str] = mapped_column(String, default="Deep Work")
    duration_min: Mapped[int] = mapped_column(Integer, default=25)
    started_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class Habit(Base):
    __tablename__ = "habits"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    name: Mapped[str] = mapped_column(String, nullable=False)
    category: Mapped[str] = mapped_column(String, default="Focus")
    streak: Mapped[int] = mapped_column(Integer, default=0)
    best_streak: Mapped[int] = mapped_column(Integer, default=0)
    consistency_pct: Mapped[int] = mapped_column(Integer, default=0)

    logs: Mapped[List["HabitLog"]] = relationship(
        back_populates="habit",
        cascade="all, delete-orphan",
    )


class HabitLog(Base):
    __tablename__ = "habit_logs"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    habit_id: Mapped[str] = mapped_column(String, ForeignKey("habits.id", ondelete="CASCADE"))
    log_date: Mapped[str] = mapped_column(String, nullable=False)
    status: Mapped[str] = mapped_column(String, default="completed")
    skip_note: Mapped[Optional[str]] = mapped_column(String, nullable=True)

    habit: Mapped["Habit"] = relationship(back_populates="logs")


class JournalEntry(Base):
    __tablename__ = "journal_entries"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    entry_date: Mapped[str] = mapped_column(String, unique=True, nullable=False)
    mood: Mapped[str] = mapped_column(String, default="focused")
    win: Mapped[str] = mapped_column(Text, default="")
    blocker: Mapped[str] = mapped_column(Text, default="")
    tomorrow_priority: Mapped[str] = mapped_column(Text, default="")
    notes: Mapped[str] = mapped_column(Text, default="")


class DailySnapshot(Base):
    __tablename__ = "daily_snapshots"

    date: Mapped[str] = mapped_column(String, primary_key=True)
    momentum_score: Mapped[int] = mapped_column(Integer, default=0)
    tasks_completed: Mapped[int] = mapped_column(Integer, default=0)
    habits_completed: Mapped[int] = mapped_column(Integer, default=0)
    focus_minutes: Mapped[int] = mapped_column(Integer, default=0)

