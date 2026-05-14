from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    age: int
    gender: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    age: int
    gender: str

    class Config:
        from_attributes = True


class UserLogin(BaseModel):
    email: str
    password: str

class SaveDiagnosisRequest(BaseModel):
    user_id: int
    image_id: int
    left: str
    right: str
    left_confi: float
    right_confi: float
    final: str    