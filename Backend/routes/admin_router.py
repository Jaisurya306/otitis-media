from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.user_model import User
from models.image_model import DiagnosisResult

router = APIRouter(prefix="/admin", tags=["Admin"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/patients")
def get_all_patients(db: Session = Depends(get_db)):

    users = db.query(User).all()

    patients = []

    for user in users:

        diagnosis = db.query(DiagnosisResult).filter(
            DiagnosisResult.user_id == user.id
        ).first()

        status = "Not Diagnosed"

        if diagnosis:
            status = "Completed"

        patients.append({
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "age": user.age,
            "gender": user.gender,
            "diagnosis_status": status
        })

    return patients