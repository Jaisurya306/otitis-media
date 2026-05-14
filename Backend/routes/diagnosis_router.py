from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.image_model import OtoscopyImage,DiagnosisResult 
import tensorflow as tf
import numpy as np
import cv2
import base64
from schemas.user_schema import SaveDiagnosisRequest
from fastapi.concurrency import run_in_threadpool

router = APIRouter(prefix="/diagnosis", tags=["Diagnosis"])


model = tf.keras.models.load_model("otitis_model.h5", compile=False)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def generate_heatmap(image_bytes):
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    img = cv2.resize(img,(128,128))

    heatmap = cv2.applyColorMap(img, cv2.COLORMAP_JET)
    _, buffer = cv2.imencode('.jpg', heatmap)
    return base64.b64encode(buffer).decode("utf-8")


def predict_from_bytes(image_bytes):
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    img = cv2.resize(img,(128,128))
    img = img/255.0
    img = np.reshape(img,[1,128,128,3])

    result = model.predict(img, verbose=0)

    confidence = float(result[0][0])

    if confidence > 0.5:
        return "Otitis Media", round(confidence*100,2)
    else:
        return "Normal", round((1-confidence)*100,2)


@router.get("/predict/{image_id}")
async def diagnose(image_id:int, db:Session=Depends(get_db)):

    record = db.query(OtoscopyImage).filter(OtoscopyImage.id == image_id).first()

    if not record:
        return {"error":"Image not found"}

    left_result, left_conf = await run_in_threadpool(predict_from_bytes, record.left_ear)
    right_result, right_conf = await run_in_threadpool(predict_from_bytes, record.right_ear)

    left_img = base64.b64encode(record.left_ear).decode("utf-8")
    right_img = base64.b64encode(record.right_ear).decode("utf-8")

    left_heatmap = await run_in_threadpool(generate_heatmap, record.left_ear)
    right_heatmap = await run_in_threadpool(generate_heatmap, record.right_ear)

    return {
        "left_ear": {
            "result": left_result,
            "confidence": left_conf,
            "image": left_img,
            "heatmap": left_heatmap
        },
        "right_ear": {
            "result": right_result,
            "confidence": right_conf,
            "image": right_img,
            "heatmap": right_heatmap
        }
    }

@router.post("/save")
def save_result(data: SaveDiagnosisRequest, db: Session = Depends(get_db)):

    existing = db.query(DiagnosisResult).filter(
        DiagnosisResult.user_id == data.user_id
    ).first()

    # 🔁 UPDATE
    if existing:
        existing.image_id = data.image_id
        existing.left_result = data.left
        existing.right_result = data.right
        existing.left_confi = data.left_confi
        existing.right_confi = data.right_confi
        existing.final_result = data.final

        db.commit()
        return {"msg": "Updated existing diagnosis"}

    # 🆕 INSERT
    new_result = DiagnosisResult(
        user_id=data.user_id,
        image_id=data.image_id,
        left_result=data.left,
        right_result=data.right,
        left_confi=data.left_confi,
        right_confi=data.right_confi,
        final_result=data.final
    )

    db.add(new_result)
    db.commit()
    db.refresh(new_result)

    return {
        "msg": "New diagnosis saved",
        "diagnosis_id":new_result.id
    }