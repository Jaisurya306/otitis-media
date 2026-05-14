from fastapi import APIRouter , Depends,HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from schemas.user_schema import UserCreate
from crud.user_crud import create_user
from crud.user_crud import login_user
from schemas.user_schema import UserLogin

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    create_user(db, user)
    return {"success": True, "message": "User Registered"}


@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):

    existing_user = login_user(db, user)

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid Email or Password"
        )

    return {
        "message": "Login successful",
        "user": {
            "id": existing_user.id,
            "name": existing_user.name,
            "email": existing_user.email
        }
    }