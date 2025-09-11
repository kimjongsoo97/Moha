# ai/app/schemas/user_schemas.py

from pydantic import BaseModel
from typing import List

class UserEmbeddingResponse(BaseModel):
    """
    사용자 임베딩
    """
    userEmbeddingQuery: str

class MatchingRequest(BaseModel):
    """
    API : api/v1/users/chemistry
    사용자 궁합 요청 스키마
    """
    userId: str
    partnerUserId: str
