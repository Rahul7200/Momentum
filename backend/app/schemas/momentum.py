from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )


# --- Goals & Milestones ---
class WeeklyMilestoneBase(CamelModel):
    title: str
    week_label: str = "This Week"
    completed: bool = False
    monthly_goal_id: Optional[str] = None


class WeeklyMilestoneCreate(WeeklyMilestoneBase):
    pass


class WeeklyMilestoneOut(WeeklyMilestoneBase):
    id: str


class MonthlyGoalBase(CamelModel):
    title: str
    month: str = "December"
    category: str = "Career"
    status: str = "on_track"
    yearly_goal_id: Optional[str] = None


class MonthlyGoalCreate(MonthlyGoalBase):
    pass


class MonthlyGoalOut(MonthlyGoalBase):
    id: str
    progress: int = 0
    milestones: List[WeeklyMilestoneOut] = []


class YearlyGoalBase(CamelModel):
    title: str
    description: str = ""
    category: str = "Career"
    quarter: str = "Q4 2026"
    year: int = 2026


class YearlyGoalCreate(YearlyGoalBase):
    pass


class YearlyGoalOut(YearlyGoalBase):
    id: str
    progress: int = 0
    monthly_goals: List[MonthlyGoalOut] = []


# --- Tasks & Focus ---
class SubtaskOut(CamelModel):
    id: str
    title: str
    completed: bool


class TaskCreate(CamelModel):
    title: str
    notes: str = ""
    priority: str = "med"
    status: str = "todo"
    due_date: Optional[str] = None
    recurring: Optional[str] = None
    tag: str = "General"
    goal_id: Optional[str] = None
    time_estimate_min: int = 30


class TaskUpdate(CamelModel):
    title: Optional[str] = None
    notes: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    due_date: Optional[str] = None
    recurring: Optional[str] = None
    tag: Optional[str] = None
    goal_id: Optional[str] = None
    time_estimate_min: Optional[int] = None


class QuickCaptureRequest(CamelModel):
    raw_input: str


class FocusLogRequest(CamelModel):
    duration_min: int = 25
    category: Optional[str] = None


class TaskOut(CamelModel):
    id: str
    title: str
    notes: str
    priority: str
    status: str
    due_date: str
    recurring: Optional[str] = None
    tag: str
    goal_id: Optional[str] = None
    time_estimate_min: int
    time_logged_min: int
    subtasks: List[SubtaskOut] = []


# --- Habits ---
class HabitCreate(CamelModel):
    name: str
    category: str = "Focus"


class HabitToggleRequest(CamelModel):
    log_date: Optional[str] = None
    status: str = "completed"  # completed | skipped | missed
    skip_note: Optional[str] = None


class HabitLogOut(CamelModel):
    id: str
    log_date: str
    status: str
    skip_note: Optional[str] = None


class HabitOut(CamelModel):
    id: str
    name: str
    category: str
    streak: int
    best_streak: int
    consistency_pct: int
    completed_today: bool = False
    logs: List[HabitLogOut] = []


# --- Journal & Dashboard ---
class JournalUpsert(CamelModel):
    entry_date: Optional[str] = None
    mood: str = "focused"
    win: str = ""
    blocker: str = ""
    tomorrow_priority: str = ""
    notes: str = ""


class JournalOut(CamelModel):
    id: str
    entry_date: str
    mood: str
    win: str
    blocker: str
    tomorrow_priority: str
    notes: str


class InsightAlertOut(CamelModel):
    id: str
    type: str  # warning | celebration | tip
    title: str
    message: str


class DashboardOut(CamelModel):
    today_date: str
    daily_momentum_score: int
    rollover_count: int
    tasks_today: List[TaskOut]
    habits: List[HabitOut]
    yearly_goals: List[YearlyGoalOut]
    monthly_goals: List[MonthlyGoalOut]
    weekly_milestones: List[WeeklyMilestoneOut]
    top_insight: Optional[InsightAlertOut] = None