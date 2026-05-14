from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.user_model import User
from models.feedback_model import Feedback

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Patients Count
@router.get("/patients-count")
def get_patients_count(db: Session = Depends(get_db)):
    count = db.query(User).count()
    return {"count": count}


# Feedback Count
@router.get("/feedback-count")
def get_feedback_count(db: Session = Depends(get_db)):
    count = db.query(Feedback).count()
    return {"count": count}