# pip install python-jose passlib[bcrypt]

from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from jose import jwt
from passlib.context import CryptContext
from fastapi.security import OAuth2PasswordBearer

app = FastAPI()

# Secret key for JWT
SECRET_KEY = "mysecretkey"
ALGORITHM = "HS256"

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# OAuth2 scheme
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")


# -----------------------------
# User Model
# -----------------------------

class User(BaseModel):
    username: str
    password: str


# -----------------------------
# Fake Database
# -----------------------------

fake_users_db = {}


# -----------------------------
# Hash Password
# -----------------------------

def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


# -----------------------------
# Create JWT Token
# -----------------------------

def create_token(data: dict):
    token = jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)
    return token


# -----------------------------
# Register API
# -----------------------------

@app.post("/register")
def register(user: User):

    if user.username in fake_users_db:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed = hash_password(user.password)

    fake_users_db[user.username] = {
        "username": user.username,
        "password": hashed
    }

    return {"message": "User registered successfully"}


# -----------------------------
# Login API
# -----------------------------

@app.post("/login")
def login(user: User):

    db_user = fake_users_db.get(user.username)

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Incorrect password")

    token = create_token({"username": user.username})

    return {
        "access_token": token,
        "token_type": "bearer"
    }


# -----------------------------
# Protected API
# -----------------------------

@app.get("/profile")
def profile(token: str = Depends(oauth2_scheme)):

    return {
        "message": "Welcome to protected route",
        "token_received": token
    }