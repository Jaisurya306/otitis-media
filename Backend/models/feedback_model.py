from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from database import Base

class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    result_correct = Column(String)
    comment = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)