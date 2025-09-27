# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.constants.prompts import (RECOMMEND_COMMENT_PROMPT_TEMPLATE, RECOMMEND_SYSTEM_PROMPT,
                                   USER_COMMENT_PROMPT_TEMPLATE, USER_COMMENT_SYSTEM_PROMPT
                                   )
from app.constants.movies import RECOMMENDED_MOVIE_IDS
from app.core.config import GMS_HEADER, GMS_API_URL
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.movie_repo import MovieRepository
from app.repositories.user_repo import UserRepository
from app.schemas.movie_schemas import MovieRecommendResponse, MovieSimple
from app.schemas.user_schemas import UserRecommendMovieRequest, UserRating, UserProfile
from app.services.utils.formatting import format_user_ratings, format_movie_details, format_user_ratings_embedding
from typing import List
import logging
import httpx
import json
import numpy as np
import asyncio

logging.basicConfig(level=logging.INFO)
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
    async def get_recommend_movies(self, request: UserRecommendMovieRequest, top_k: int = 20) -> MovieRecommendResponse:
        """
        사용자 ID와 코멘트를 기반으로 추천 영화를 반환합니다.
        
        ## Args:
            request (UserRecommendMovieRequest): 사용자 영화 추천 요청 스키마
            top_k (int): 반환할 추천 영화 개수
            
        ## Returns:
            List[MovieSimple]: 추천 영화 리스트
        """
        try:
          
            # 1. 사용자 ID로 기존 평점 데이터를 조회합니다.
            user_id : int = request.user_id
            comment : str = request.comment
            user_ratings : List[UserRating] = await self.user_repo.get_user_ratings(user_id)
            
            if not user_ratings:
                user_profile : UserProfile = await self.user_repo.get_user_profile(user_id)
                onboarding_type : str = user_profile.onboarding_type
                recommended_movie_ids : List[int] = RECOMMENDED_MOVIE_IDS.get(onboarding_type.upper(), ())
                result = await self.movie_repo.get_movies_by_ids(user_id, recommended_movie_ids)
                return MovieRecommendResponse(movie_list=[MovieSimple.model_validate(movie) for movie in result],
                                              comment="영화 취향 검사에 맞춰서 추천해드렸어요.")
            
            # 2. 유저 요청을 임베딩을 처리합니다.
            user_prompt : str= USER_COMMENT_PROMPT_TEMPLATE.format(comment=comment)
            system_prompt : str = USER_COMMENT_SYSTEM_PROMPT
            
            data : dict = await self._call_gpt_api(
                system_prompt=system_prompt,
                user_prompt=user_prompt
            )
            
            # GPT 응답에서 장르와 키워드 추출
            genres = data.get("genres", [])
            comment_vector : np.ndarray = self.processor.embedding(data.get("overview", ""))

            # 3. 평점 데이터를 임베딩을 처리합니다.
            user_info : str = format_user_ratings_embedding(comment=comment, ratings_data=user_ratings)
            user_vector : np.ndarray = self.processor.embedding(user_info)
            
            # 4. 평점 데이터를 기반으로 임베딩을 처리합니다.
            movie_vector : np.ndarray = self._calculate_user_preference_vector(user_ratings)

            # 5. 임베딩을 기반으로 유사한 영화를 검색합니다.
            user_vector_movies, movie_vector_movies, genre_keyword_movies = await asyncio.gather(
                self.movie_repo.search_similar_movies(user_id=user_id, embedding_vector=user_vector, top_k=top_k),
                self.movie_repo.search_similar_movies(user_id=user_id, embedding_vector=movie_vector, top_k=top_k),
                self.movie_repo.search_movies_by_genre(user_id=user_id, genres=genres, embedding_vector=comment_vector, top_k=top_k)
            )
            
            # 6. 결과 정리 및 중복제거
            # temp_list : List[MovieSimple] = user_vect_movies + movie_vector_movies + genre_keyword_movies
            temp_list : List[MovieSimple] = genre_keyword_movies
            seen = set()
            result : List[MovieSimple] = []
            for m in temp_list:
                if m.movie_id not in seen:
                    seen.add(m.movie_id)
                    result.append(m)
            result = result[:20]
            
            # 7. 유사한 영화의 상세 정보를 텍스트로 포맷팅합니다.
            formatted_ratings : str = format_user_ratings(user_ratings)
            formatted_movie_details : str = format_movie_details(result)
            user_prompt : str = RECOMMEND_COMMENT_PROMPT_TEMPLATE.format(formatted_ratings=formatted_ratings,
                                                      comment=comment,
                                                      formatted_movie_details=formatted_movie_details)

            # 8. GPT API를 호출하여 영화 추천 이유를 생성합니다.
            llm_data : dict = await self._call_gpt_api(
                system_prompt=RECOMMEND_SYSTEM_PROMPT,
                user_prompt=user_prompt)
            llm_comment : str = llm_data.get("comment", "추천 이유를 불러올 수 없습니다")
            
            movie_list : List[MovieSimple] = [MovieSimple.model_validate(movie) for movie in result]
            return MovieRecommendResponse(movie_list=movie_list,
                                          comment=llm_comment)

        except Exception as e:
            logger.error(f"영화 추천 생성 중 오류 발생: {e}", exc_info=True)
            raise

    # ================================ #
    #  Helper Methods                  #
    # ================================ #
    
    async def _call_gpt_api(self, system_prompt: str, user_prompt: str) -> dict:
        """
        GPT API를 호출하고 응답을 파싱합니다.
        
        Args:
            system_prompt: 시스템 프롬프트
            user_prompt: 사용자 프롬프트
            
        Returns:
            dict: 파싱된 JSON 응답
        """
        data : dict = {
            "model": "gpt-4.1-mini",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            "response_format": {"type": "json_object"},
        }
        
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    url=GMS_API_URL, 
                    headers=GMS_HEADER, 
                    json=data, 
                    timeout=30
                )
                response.raise_for_status()
                response_data = response.json()
                
                # 안전한 응답 파싱
                choices = response_data.get("choices", [])
                if choices and len(choices) > 0:
                    llm_response_content = choices[0].get("message", {}).get("content", "")
                else:
                    llm_response_content = ""
                    
            except httpx.HTTPStatusError as exc:
                logger.error(f"HTTP 에러: {exc.response.status_code} - {exc.response.text}")
                llm_response_content = json.dumps({"error": "LLM API 호출 실패"})
            except (httpx.RequestError, json.JSONDecodeError) as exc:
                logger.error(f"요청/파싱 에러: {exc}")
                llm_response_content = json.dumps({"error": "요청 처리 중 오류 발생"})
        
        try:
            return json.loads(llm_response_content)
        except json.JSONDecodeError:
            logger.error("LLM 응답이 유효한 JSON이 아닙니다")
            return {}
          
    def _calculate_user_preference_vector(self, user_ratings: List[UserRating]) -> np.ndarray:
        """
        사용자 평점 데이터를 기반으로 선호도 벡터를 계산합니다.
        
        Args:
            user_ratings: 사용자 평점 리스트
            
        Returns:
            np.ndarray: 정규화된 사용자 선호도 벡터
        """
        const = 2
        user_preference_vector = np.zeros(256, dtype=np.float64)
        
        for rating in user_ratings:
            if rating.rating < 5:
                weight = -(((5 - rating.rating) / 10) ** const)
            else:
                weight = ((rating.rating - 5) / 10) ** const
            user_preference_vector += rating.movie_vector * weight

        norm = np.linalg.norm(user_preference_vector)
        if norm > 0:
            user_preference_vector = user_preference_vector / norm
            
        return user_preference_vector