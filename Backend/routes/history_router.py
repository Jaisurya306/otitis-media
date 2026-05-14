from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.image_model import DiagnosisResult
from models.user_model import User
from datetime import datetime

router = APIRouter(prefix="/history", tags=["Diagnosis History"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/all")
def get_all_history(db: Session = Depends(get_db)):

    results = db.query(DiagnosisResult, User).join(
        User, DiagnosisResult.user_id == User.id
    ).order_by(
        DiagnosisResult.created_at.desc()
    ).all()

    history = []

    for r, user in results:

        history.append({
            "id": r.id,
            "name": user.name,
            "user_id": r.user_id,
            "left_result": r.left_result,
            "right_result": r.right_result,
            "left_confidence": round(r.left_confi, 2),
            "right_confidence": round(r.right_confi, 2),
            "final_result": r.final_result,
            "date": r.created_at.strftime("%d-%m-%Y %H:%M")
        })

    return history

@router.get("/{user_id}")
def get_history(user_id: int, db: Session = Depends(get_db)):

    results = db.query(DiagnosisResult, User).join(
        User, DiagnosisResult.user_id == User.id
    ).filter(
        DiagnosisResult.user_id == user_id
    ).order_by(
        DiagnosisResult.created_at.desc()
    ).all()

    history = []

    for r, user in results:

        history.append({
            "id": r.id,
            "name": user.name,  
            "left_result": r.left_result,
            "right_result": r.right_result,
            "left_confidence": round(r.left_confi, 2),
            "right_confidence": round(r.right_confi, 2),
            "final_result": r.final_result,
            "date": r.created_at.strftime("%d-%m-%Y %H:%M")
        })

    return history