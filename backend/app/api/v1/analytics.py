# app/api/v1/analytics.py
from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.analytics.engine import build_analytics_payload
from app.database.session import get_db
from app.intelligence.rules import generate_rule_insights
from app.schemas.momentum import InsightAlertOut

router = APIRouter(prefix="/analytics", tags=["Analytics & Intelligence"])


@router.get("/summary")
def get_analytics_summary(days: int = Query(14, ge=7, le=90), db: Session = Depends(get_db)):
    return build_analytics_payload(db, days=days)


@router.get("/insights", response_model=List[InsightAlertOut])
def get_intelligence_insights(db: Session = Depends(get_db)):
    return generate_rule_insights(db)