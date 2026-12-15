from typing import List
from pydantic import BaseModel
from app.config import settings


class SuggestedTaskItem(BaseModel):
    title: str
    priority: str
    time_estimate_min: int


class GoalBreakdownResponse(BaseModel):
    goal_title: str
    source: str  # "gemini" | "offline_template"
    tasks: List[SuggestedTaskItem]


class WeeklyReviewResponse(BaseModel):
    source: str  # "gemini" | "offline_template"
    summary: str
    wins: List[str]
    next_week_focus: str


def break_down_goal(goal_title: str, category: str = "Career") -> GoalBreakdownResponse:
    """Uses google-genai structured output if GEMINI_API_KEY is configured, else falls back offline."""
    if settings.gemini_api_key:
        try:
            from google import genai
            from google.genai import types

            client = genai.Client(api_key=settings.gemini_api_key)
            prompt = (
                f"Break down this personal goal into 4 concrete, actionable tasks that can each be "
                f"completed in 30 to 90 minutes. Goal: '{goal_title}' (Category: {category})."
            )

            class _GeminiTaskList(BaseModel):
                tasks: List[SuggestedTaskItem]

            resp = client.models.generate_content(
                model=settings.gemini_model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=_GeminiTaskList,
                ),
            )
            parsed = _GeminiTaskList.model_validate_json(resp.text)
            return GoalBreakdownResponse(
                goal_title=goal_title,
                source="gemini",
                tasks=parsed.tasks[:5],
            )
        except Exception:
            pass  # Fall through cleanly to offline deterministic template

    return GoalBreakdownResponse(
        goal_title=goal_title,
        source="offline_template",
        tasks=[
            SuggestedTaskItem(title=f"Define clear done-criteria & scope for {goal_title}", priority="high", time_estimate_min=30),
            SuggestedTaskItem(title=f"Complete first 45-min core milestone block on {goal_title}", priority="high", time_estimate_min=45),
            SuggestedTaskItem(title=f"Review progress and remove blockers for {goal_title}", priority="med", time_estimate_min=30),
            SuggestedTaskItem(title=f"Ship final deliverable & document lessons learned", priority="med", time_estimate_min=60),
        ],
    )


def generate_weekly_review(stats_context: dict) -> WeeklyReviewResponse:
    """Generates a weekly reflection summary using Gemini if configured, else deterministic summary."""
    avg_score = stats_context.get("averageMomentumScore", 0)
    focus_mins = stats_context.get("totalFocusMinutes", 0)
    top_habit = stats_context.get("topHabit", "Daily Consistency")

    if settings.gemini_api_key:
        try:
            from google import genai
            from google.genai import types

            client = genai.Client(api_key=settings.gemini_api_key)
            prompt = (
                f"Write a concise, encouraging weekly productivity review based on these metrics: "
                f"Average Momentum Score: {avg_score}/100, Total Focus Minutes: {focus_mins}, "
                f"Top Habit: {top_habit}. Keep it practical and grounded."
            )
            resp = client.models.generate_content(
                model=settings.gemini_model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=WeeklyReviewResponse,
                ),
            )
            parsed = WeeklyReviewResponse.model_validate_json(resp.text)
            parsed.source = "gemini"
            return parsed
        except Exception:
            pass

    return WeeklyReviewResponse(
        source="offline_template",
        summary=f"You averaged a {avg_score}/100 Momentum score with {focus_mins} minutes of logged focus time.",
        wins=[
            f"Maintained strong momentum on '{top_habit}'.",
            f"Logged {round(focus_mins / 60, 1)} hours of intentional deep work.",
        ],
        next_week_focus="Pick your single highest-leverage monthly milestone and schedule a 45-minute morning block before checking messages.",
    )