# ai/app/services/user_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Dict, Any
import logging
from app.ml_models.embedding_processor import embedding_processor
from app.schemas.movie_schemas import MovieInfoResponse, MovieInfo
from app.repositories.user_repo import UserRepository
from app.repositories.movie_repo import MovieRepository
import numpy as np

# 로거 설정
logger = logging.getLogger(__name__)

class UserService:
    
    def __init__(self, db: AsyncSession, processor: embedding_processor):
        self.db = db
        self.processor = processor
        self.user_repo = UserRepository(db)
        self.movie_repo = MovieRepository(db)
    
    async def update_user_embedding(self, user_id: int, ratings_data: List[Dict[str, Any]]) -> bool:
        """
        사용자의 평점 데이터를 기반으로 임베딩을 생성하고 업데이트합니다.
        """
        user_text = self._format_user_ratings(ratings_data)
        user_embedding = await self.processor.process_text_async(user_text)
        
        # TODO: 데이터베이스에 사용자 임베딩 저장 로직
        # self.user_repo.save_embedding(user_id, user_embedding)
        
        return True
    
    def _format_user_ratings(self, ratings_data: List[Dict[str, Any]]) -> str:
        """사용자 평점 데이터를 텍스트로 포맷팅"""
        formatted_ratings = []
        for rating in ratings_data:
            movie_title = rating.get("title", "")
            rating_score = rating.get("rating", 0)
            formatted_ratings.append(f"영화: {movie_title}, 평점: {rating_score}")
        
        return "사용자 평점 데이터:\n" + "\n".join(formatted_ratings)
    
    async def get_matching_movies(self, user_id: str, partner_user_id: str, top_k: int = 10) -> MovieInfoResponse:
        """
        두 사용자의 궁합을 바탕으로 추천 영화를 반환합니다.
        """
        # 1. 두 사용자의 평점 데이터 조회 (DB 제거)
        user_ratings = await self.user_repo.get_user_ratings(int(user_id))
        partner_ratings = await self.user_repo.get_user_ratings(int(partner_user_id))
        
        # 2. 각 사용자의 평점 데이터를 임베딩으로 변환
        user_text = self._format_user_ratings(user_ratings)
        partner_text = self._format_user_ratings(partner_ratings)
        
        user_embedding = await self.processor.process_text_async(user_text)
        partner_embedding = await self.processor.process_text_async(partner_text)
        
        # 3. 두 임베딩을 결합하여 공통 선호도 벡터 생성
        combined_embedding = self._combine_embeddings(user_embedding, partner_embedding)
        
        # 4. 임베딩 벡터로 유사한 영화 검색 (DB 제거)
        similar_movies = await self.movie_repo.search_similar_movies(combined_embedding, top_k)
        
        # 5. 결과 반환
        movie_list = [
            MovieInfo(
                poster_path=movie.get("poster_path", ""),
                movie_title=movie.get("title", ""),
                movie_id=str(movie.get("movie_id", ""))
            )
            for movie in similar_movies
        ]
        
        return MovieInfoResponse(movieList=movie_list)

    def _combine_embeddings(self, embedding1: np.ndarray, embedding2: np.ndarray) -> np.ndarray:
        """두 임베딩을 결합하여 공통 선호도 벡터를 생성합니다."""
        return (embedding1 + embedding2) / 2