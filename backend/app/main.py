from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.router import api_router
from app.config import settings
from app.database.seed import seed_initial_data
from app.database.session import Base, SessionLocal, engine


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables and seed initial sample data if database is empty
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_initial_data(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.get("/")
def root():
    return {"app": settings.app_name, "status": "running", "docs": "/docs"}


@app.get("/health")
def health_check():
    return {"status": "healthy", "app": settings.app_name}