from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.user_model import User
from models.image_model import DiagnosisResult

router = APIRouter(prefix="/profile", tags=["Profile"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/{user_id}")
def get_user_profile(user_id: int, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        return {"error": "User not found"}

    diagnosis = db.query(DiagnosisResult).filter(
        DiagnosisResult.user_id == user_id
    ).first()

    if diagnosis:
        status = "Completed"

        return {
            "name": user.name,
            "email": user.email,
            "age": user.age,
            "gender": user.gender,
            "diagnosis_status": status,
            "left_result": diagnosis.left_result,
            "right_result": diagnosis.right_result,
            "confidence": round((diagnosis.left_confi + diagnosis.right_confi)/2,2),
            "final_result": diagnosis.final_result
        }

    return {
        "name": user.name,
        "email": user.email,
        "age": user.age,
        "gender": user.gender,
        "diagnosis_status": "Not Diagnosed"
    }