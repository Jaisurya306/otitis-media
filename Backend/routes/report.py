from fastapi.concurrency import run_in_threadpool
from routes.diagnosis_router import generate_heatmap  # import function
import base64
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models.image_model import OtoscopyImage,DiagnosisResult 
from models.user_model import User

router = APIRouter(prefix="/report", tags=["Report"])

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get("/{user_id}")
async def get_report(user_id: int, db: Session = Depends(get_db)):

    diagnosis = db.query(DiagnosisResult).filter(
        DiagnosisResult.user_id == user_id
    ).first()

    if not diagnosis:
        return {"error": "No diagnosis found"}

    image = db.query(OtoscopyImage).filter(
        OtoscopyImage.id == diagnosis.image_id
    ).first()

    if not image:
        return {"error": "Image not found"}

    left_heatmap = await run_in_threadpool(generate_heatmap, image.left_ear)
    right_heatmap = await run_in_threadpool(generate_heatmap, image.right_ear)
    user = db.query(User).filter(User.id == user_id).first()
    
    return {
        "patientName": user.name if user else "Unknown",
        "leftResult": diagnosis.left_result,
        "rightResult": diagnosis.right_result,
        "leftConfidence": round(diagnosis.left_confi, 2),
        "rightConfidence": round(diagnosis.right_confi, 2),
        "finalResult": diagnosis.final_result,
        "leftHeatmap": left_heatmap,
        "rightHeatmap": right_heatmap,
        "dateTime": diagnosis.created_at.isoformat() if hasattr(diagnosis, 'created_at') else str(diagnosis.id)
    }