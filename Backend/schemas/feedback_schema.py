from pydantic import BaseModel


class FeedbackCreate(BaseModel):
    user_id: int
    result_correct: str
    comment: str