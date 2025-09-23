# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.movie_repo import MovieRepository
from app.repositories.user_repo import UserRepository
from app.schemas.movie_schemas import MovieRecommendResponse, MovieSimple
from app.schemas.user_schemas import UserRecommendMovieRequest
from app.constants.prompts import RECOMMEND_COMMENT_PROMPT_TEMPLATE
from app.core.config import GMS_HEADER, GMS_API_URL
from app.constants.movies import RECOMMENDED_MOVIE_IDS
from app.services.utils.formatting import format_user_ratings, format_movie_details, format_user_ratings_embedding
from typing import List
import logging
import httpx
import json
import numpy as np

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
            user_id = request.user_id
            comment = request.comment
            user_ratings = await self.user_repo.get_user_ratings(user_id)
            
            if not user_ratings:
                user_profile = await self.user_repo.get_user_profile(user_id)
                onboarding_type = user_profile.onboarding_type
                recommended_movie_ids = RECOMMENDED_MOVIE_IDS.get(onboarding_type.upper(), ())
                result = await self.movie_repo.get_movies_by_ids(user_id, recommended_movie_ids)
                return MovieRecommendResponse(movie_list=[
                  MovieSimple(
                    movie_id=movie.movie_id,
                    movie_title=movie.movie_title,
                    poster_path=movie.poster_path,
                    wishlisted=movie.wishlisted,
                    watched=movie.watched
                  )
                  for movie in result
                ])
                
            # 2. 평점 데이터와 코멘트 텍스트를 결합하여 하나의 텍스트로 만듭니다.
            combined_text = format_user_ratings_embedding(comment, user_ratings)
            
            # 3. 결합된 텍스트를 임베딩 벡터로 변환합니다.
            user_embedding = self.processor.embedding(combined_text)
            
            # 4. 임베딩 벡터를 사용하여 유사한 영화의 상세 정보를 검색합니다.
            similar_movies_realtime = await self.movie_repo.search_similar_movies(user_id, user_embedding, top_k)
            
            # 5. 평점 데이터를 기반으로 영화 벡터를 조회합니다.
            const = 2
            user_preference_vector = np.zeros(256, dtype=np.float64)
            for rating in user_ratings:
                if rating.rating < 5:
                    weight = -(((5 - rating.rating) / 10) ** const)
                else:
                    weight = ((rating.rating - 5) / 10) ** const
                user_preference_vector += rating.movie_vector * weight

            norm = np.linalg.norm(user_preference_vector)
            user_preference_vector_l2 = user_preference_vector / norm
            similar_movies_prepared = await self.movie_repo.search_similar_movies(user_id, user_preference_vector_l2, top_k)

            # 6. 결과 정리 및 중복제거
            result = similar_movies_prepared + similar_movies_realtime
            seen = set()
            unique_result = []
            for m in result:
                if m.movie_id not in seen:
                    seen.add(m.movie_id)
                    unique_result.append(m)
            # TODO : 사용자한테 어떤 기준으로 노출시킬지
            # unique_result.sort(key=lambda x: (getattr(x, 'vote_count', 0), str(getattr(x, 'release_date', '') or '')), reverse=True)
            result = unique_result[:20]
            
            # 7. 유사한 영화의 상세 정보를 텍스트로 포맷팅합니다.
            formatted_ratings = format_user_ratings(user_ratings)
            formatted_movie_details = format_movie_details(result)
            user_prompt = RECOMMEND_COMMENT_PROMPT_TEMPLATE.format(formatted_ratings=formatted_ratings,
                                                      comment=comment,
                                                      formatted_movie_details=formatted_movie_details)

            # 8. GMS API를 활용하여 영화 추천 이유를 생성합니다.
            url = GMS_API_URL
            headers = GMS_HEADER
            
            data = {
                "model": "gpt-4.1-mini",
                "messages": [
                    {"role": "system", "content": "당신은 전문적인 영화 추천 전문가입니다."},
                    {"role": "user", "content": user_prompt}
                ],
                "response_format": {"type": "json_object"},
            }
            
            async with httpx.AsyncClient() as client:
                try:
                    response = await client.post(url, headers=headers, json=data, timeout=30)
                    response.raise_for_status() 
                    response_data = response.json()
                    llm_response_content = response_data.get("choices", [{}])[0].get("message", {}).get("content", "")

                except httpx.HTTPStatusError as exc:
                    logger.error(f"HTTP 에러: {exc.response.status_code} - {exc.response.text}")
                    llm_response_content = json.dumps({"error": "LLM API 호출 실패"})

                except (httpx.RequestError, json.JSONDecodeError) as exc:
                    logger.error(f"요청/파싱 에러: {exc}")
                    llm_response_content = json.dumps({"error": "요청 처리 중 오류 발생"})

            # 9. 추천 영화의 상세정보와 추천 이유를 결합하여 반환합니다.
            try:
                # LLM 응답을 파싱하여 딕셔너리로 변환               
                llm_data = json.loads(llm_response_content)
            except json.JSONDecodeError:
                logger.error(f"LLM 응답이 유효한 JSON이 아닐 경우")
                llm_data = {}
            
            llm_comment = llm_data.get("comment","추천 이유를 불러올 수 없습니다")
            
            movie_list = []
            for movie in result:
                movie_list.append(MovieSimple(
                    movie_id=movie.movie_id,
                    movie_title=movie.movie_title,
                    poster_path=movie.poster_path,
                    wishlisted=movie.wishlisted,
                    watched=movie.watched
                ))

            return MovieRecommendResponse(movie_list=movie_list,
                                          comment=llm_comment)

        except Exception as e:
            logger.error(f"영화 추천 생성 중 오류 발생: {e}", exc_info=True)
            raise

