from fastapi import APIRouter
from app.api.v1 import ai, analytics, dashboard, goals, habits, journal, system, tasks

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(dashboard.router)
api_router.include_router(goals.router)
api_router.include_router(tasks.router)
api_router.include_router(habits.router)
api_router.include_router(analytics.router)
api_router.include_router(journal.router)
api_router.include_router(ai.router)
api_router.include_router(system.router)

