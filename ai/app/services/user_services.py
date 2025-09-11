# ai/app/services/user_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.user_schemas import UserEmbedding, UserRating
from app.core.embedding_service import EmbeddingService
from datetime import datetime

class UserService:
    
    def __init__(self, db: AsyncSession):
        self.db = db
        self.embedding_service = EmbeddingService()