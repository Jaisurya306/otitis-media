from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.feedback_model import Feedback
from schemas.feedback_schema import FeedbackCreate
from models.image_model import DiagnosisResult

router = APIRouter(prefix="/feedback", tags=["Feedback"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/submit")
def submit_feedback(data: FeedbackCreate, db: Session = Depends(get_db)):


    feedback = Feedback(
        user_id=data.user_id,
        result_correct=data.result_correct,
        comment=data.comment
    )

    db.add(feedback)
    db.commit()
    db.refresh(feedback)

    return {"message": "Feedback saved successfully"}

@router.get("/all")
def get_all_feedback(db: Session = Depends(get_db)):
    feedbacks = db.query(Feedback).all()

    result = []
    for fb in feedbacks:
        result.append({
            "id": fb.id,
            "user_id": fb.user_id,
            "result_correct": fb.result_correct,
            "comment": fb.comment,
            "created_at": fb.created_at
        })

    return result
