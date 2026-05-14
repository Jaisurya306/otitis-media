from sqlalchemy.orm import Session
from models.user_model import User
from schemas.user_schema import UserCreate

def create_user(db: Session, user: UserCreate):
    db_user = User(
        name=user.name,
        email=user.email,
        password=user.password,
        age=user.age,
        gender=user.gender
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def login_user(db, user):
    existing_user = db.query(User).filter(
        User.email == user.email,
        User.password == user.password
    ).first()

    return existing_user