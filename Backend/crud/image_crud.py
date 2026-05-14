from sqlalchemy.orm import Session
from models.image_model import OtoscopyImage
from datetime import datetime

def save_images(db, user_id, left_data, right_data):

    existing = db.query(OtoscopyImage).filter(
        OtoscopyImage.user_id == user_id
    ).first()

    # 🔁 UPDATE if exists
    if existing:
        existing.left_ear = left_data
        existing.right_ear = right_data
        existing.uploaded_at = datetime.utcnow()

        db.commit()
        db.refresh(existing)
        return existing

    # 🆕 INSERT if new user
    new_image = OtoscopyImage(
        user_id=user_id,
        left_ear=left_data,
        right_ear=right_data,
        uploaded_at=datetime.utcnow()
    )

    db.add(new_image)
    db.commit()
    db.refresh(new_image)

    return new_image