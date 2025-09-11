# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import logging
from app.schemas.movie_schemas import MovieRecommendation
from app.ml_models.embedding_processor import embedding_processor

# 로거 설정
logger = logging.getLogger(__name__)

class MovieService:

    def __init__(self, db: AsyncSession):
        self.db = db
    
    async def get_recommend_movies(self, search_query: str) -> List[MovieRecommendation]:
        """검색 텍스트를 기반으로 영화 추천"""