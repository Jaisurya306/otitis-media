from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from database import SessionLocal
from crud.image_crud import save_images
from fastapi import Form

router = APIRouter(prefix="/image", tags=["Image Upload"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/upload")
async def upload_images(
    user_id: int= Form(...),
    left_ear: UploadFile = File(...),
    right_ear: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    left_data = await left_ear.read()
    right_data = await right_ear.read()

    saved = save_images(db,user_id,left_data, right_data)

    return {
        "message": "Images uploaded successfully",
        "id": saved.id
    }