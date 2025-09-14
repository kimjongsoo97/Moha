# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.movie_repo import MovieRepository
from app.repositories.user_repo import UserRepository
from app.schemas.movie_schemas import MovieSimple
from app.schemas.user_schemas import UserRecommendMovieRequest
from typing import List, Dict, Any
import numpy as np
import logging

logger = logging.getLogger(__name__)

class MovieService:
    
    def __init__(self, db: AsyncSession, processor: embedding_processor):
        self.db = db
        self.processor = processor
        self.movie_repo = MovieRepository(db)
        self.user_repo = UserRepository(db)
        
    # ================================ #
    #  API: /api/v1/movie/reco/me      #
    # ================================ #
    async def get_recommend_movies(self, request: UserRecommendMovieRequest, top_k: int = 20) -> List[MovieSimple]:
        """
        사용자 ID와 코멘트를 기반으로 추천 영화를 반환합니다.
        
        ## Args:
            request (UserRecommendMovieRequest): 사용자 영화 추천 요청 스키마
            top_k (int): 반환할 추천 영화 개수
            
        ## Returns:
            List[MovieSimple]: 추천 영화 리스트
        """
        try:
            # 1. 사용자 ID로 기존 평점 데이터를 조회합니다. (DUMMY DATA)
            # user_ratings = await self.user_repo.get_user_ratings(int(request.userId))
            user_ratings = [
                {"title": "영화 A", "rating": 5},
                {"title": "영화 B", "rating": 4},
            ]
            
            # 2. 평점 데이터와 코멘트 텍스트를 결합하여 하나의 텍스트로 만듭니다.
            formatted_ratings = self._format_user_ratings(user_ratings)
            combined_text = f"{formatted_ratings}\n\n코멘트: {request.comment}"
            
            # 3. 결합된 텍스트를 임베딩 벡터로 변환합니다.
            user_embedding = await self.processor.process_text_async(combined_text)
            
            # 4. 임베딩 벡터를 사용하여 유사한 영화를 검색합니다. (DUMMY DATA)
            # similar_movies = await self.movie_repo.search_similar_movies(user_embedding, top_k)
            similar_movies = [
                {"tmdb_movie_id": "123", "title": "추천 영화 1", "poster_path": "/path1.jpg"},
                {"tmdb_movie_id": "456", "title": "추천 영화 2", "poster_path": "/path2.jpg"},
            ]
            
            # 5. 결과를 Pydantic 스키마 리스트로 변환하여 반환합니다.
            recommendations = [
                MovieSimple(
                    movie_id=str(movie.get("tmdb_movie_id", "")),
                    title=movie.get("title", ""),
                    poster_path=movie.get("poster_path", "")
                )
                for movie in similar_movies
            ]
            
            return recommendations

        except Exception as e:
            logger.error(f"영화 추천 생성 중 오류 발생: {e}", exc_info=True)
            raise

    def _format_user_ratings(self, ratings_data: List[Dict[str, Any]]) -> str:
        """사용자 평점 데이터를 텍스트로 포맷팅"""
        formatted_ratings = []
        for rating in ratings_data:
            movie_title = rating.get("title", "")
            rating_score = rating.get("rating", 0)
            formatted_ratings.append(f"영화: {movie_title}, 평점: {rating_score}")
        
        return "사용자 평점 데이터:\n" + "\n".join(formatted_ratings)
