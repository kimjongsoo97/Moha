# ai/app/services/user_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import logging
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.user_repo import UserRepository
from app.repositories.movie_repo import MovieRepository
from app.schemas.movie_schemas import MovieSimple, MovieSimpleResponse
from app.schemas.user_schemas import MatchingRequest, UserRating
import numpy as np

logger = logging.getLogger(__name__)

class UserService:
    
    def __init__(self, db: AsyncSession, processor: embedding_processor):
        self.db = db
        self.processor = processor
        self.user_repo = UserRepository(db)
        self.movie_repo = MovieRepository(db)

    async def get_matching_movies(self, request: MatchingRequest, top_k: int = 20) -> MovieSimpleResponse:
        """
        두 사용자의 궁합을 바탕으로 추천 영화를 반환합니다.
        
        ## Args:
            request (MatchingRequest): 사용자 궁합 요청 스키마
            top_k (int): 반환할 추천 영화 개수
            
        ## Returns:
            List[MovieSimple]: 추천 영화 리스트
        """
        try:
            # 1. 두 사용자의 평점 데이터 조회
            user_id = request.user_id
            partner_user_id = request.partner_user_id
            
            # get_user_ratings는 async 함수이므로 await 필요
            user_ratings = await self.user_repo.get_user_ratings(user_id)
            partner_ratings = await self.user_repo.get_user_ratings(partner_user_id)
            
            # 2. 각 사용자의 평점 데이터를 임베딩으로 변환
            user_text = self._format_user_ratings(user_ratings)
            partner_text = self._format_user_ratings(partner_ratings)
            
            user_embedding = await self.processor.process_text_async(user_text)
            partner_embedding = await self.processor.process_text_async(partner_text)
            
            # 3. 두 임베딩을 결합하여 공통 선호도 벡터 생성
            combined_embedding = self._combine_embeddings(user_embedding, partner_embedding)
            
            # 4. 임베딩 벡터로 유사한 영화 검색 (DUMMY DATA)
            similar_movies = await self.movie_repo.search_similar_movies(combined_embedding, top_k=top_k)
            
            return MovieSimpleResponse(movie_list=similar_movies)

        except Exception as e:
            logger.error(f"궁합 기반 영화 추천 생성 중 오류 발생: {e}", exc_info=True)
            raise
    
    async def update_user_embedding(self, user_id: int, ratings_data: List[UserRating]) -> bool:
        """
        사용자의 평점 데이터를 기반으로 임베딩을 생성하고 업데이트합니다.
        """
        try:
            user_text = self._format_user_ratings(ratings_data)
            user_embedding = await self.processor.process_text_async(user_text)
            
            # TODO: 데이터베이스에 사용자 임베딩 저장 로직
            # await self.user_repo.save_embedding(user_id, user_embedding)
            
            logger.info(f"사용자 {user_id}의 임베딩이 생성되었습니다 (저장되지 않음).")
            return True
        except Exception as e:
            logger.error(f"사용자 임베딩 업데이트 중 오류 발생: {e}", exc_info=True)
            raise

    # TODO : 실제 텍스트 임베딩을 할 속성으로 변경해야합니다. Schema랑 Repo도 맞춰서 수정 예정
    def _format_user_ratings(self, ratings_data: List[UserRating]) -> str:
        """사용자 평점 데이터를 텍스트로 포매팅합니다."""
        
        formatted_ratings = []
        for rating_info in ratings_data:
            movie_id = rating_info.tmdb_movie_id
            rating_score = rating_info.rating
            formatted_ratings.append(f"영화 ID: {movie_id}, 평점: {rating_score}")
            
        return "사용자 평점 데이터:\n" + "\n".join(formatted_ratings)
      
    def _combine_embeddings(self, embedding1: np.ndarray, embedding2: np.ndarray) -> np.ndarray:
        """
        두 임베딩을 결합하여 공통 선호도 벡터를 생성합니다.
        """
        return (embedding1 + embedding2) / 2
