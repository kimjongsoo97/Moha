# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from app.schemas.movie_schemas import MovieRecommendation
from app.core.embedding_service import EmbeddingService

class MovieService:

    def __init__(self, db: AsyncSession):
        self.db = db
        self.embedding_service = EmbeddingService()
    
    async def get_recommend_movies(self, search_query: str) -> List[MovieRecommendation]:
        """검색 텍스트를 기반으로 영화 추천"""
        try:
            # 검색 텍스트를 임베딩으로 변환
            search_embedding = await self.embedding_service.generate_text_embedding(search_query)
            
            if not search_embedding:
                return []
            
            # 임베딩 기반 영화 추천 (실제 구현 필요)
            recommendations = await self.embedding_service.get_movie_recommendations(
                search_embedding, limit = 10
            )
            
            return recommendations
        except Exception as e:
            print(f"영화 추천 실패: {e}")
            return []