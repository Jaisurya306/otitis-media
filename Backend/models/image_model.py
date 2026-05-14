from sqlalchemy import Column, Integer, LargeBinary, TIMESTAMP,String,Float
from database import Base
from sqlalchemy.sql import func

class OtoscopyImage(Base):
    __tablename__ = "images"

    id = Column(Integer, primary_key=True, index=True)
    left_ear = Column(LargeBinary)
    right_ear = Column(LargeBinary)
    user_id = Column(Integer)
    uploaded_at = Column(TIMESTAMP(timezone=True), server_default=func.now())


class DiagnosisResult(Base):
    __tablename__ = "diagnosis_results"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    image_id = Column(Integer)
    left_result = Column(String)
    right_result = Column(String)
    final_result = Column(String)    
    left_confi = Column(Float)    
    right_confi = Column(Float)    
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())