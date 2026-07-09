from fastapi import FastAPI

from app.api.v1.endpoints.books import router as book_router
from app.api.v1.endpoints.members import router as member_router
from app.api.v1.endpoints.borrowings import router as borrowing_router
from app.core.exception_handler import register_exception_handlers
from app.api.v1.endpoints.health import router as health_router
from app.core.logger import logger

app = FastAPI(
    title="Library Management System",
    version="1.0.0"
)

register_exception_handlers(app)

logger.info("Library Management API Started")

app.include_router(book_router)
app.include_router(member_router)
app.include_router(borrowing_router)
app.include_router(health_router)


@app.get("/")
def root():
    return {"message": "Library Management API"}