# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.movie_repo import MovieRepository
from app.repositories.user_repo import UserRepository
from app.schemas.movie_schemas import MovieRecommendResponse, MovieSimple
from app.schemas.user_schemas import UserRecommendMovieRequest, UserRating
from app.constants.prompts import RECOMMEND_COMMENT_PROMPT_TEMPLATE, COMBINED_TEXT_TEMPLATE
from app.core.config import GMS_HEADER, GMS_API_URL
from typing import List
import logging
import httpx
import json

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
            
            # 2. 평점 데이터와 코멘트 텍스트를 결합하여 하나의 텍스트로 만듭니다.
            formatted_ratings = self._format_user_ratings(user_ratings)
            combined_text = COMBINED_TEXT_TEMPLATE.format(comment=comment, formatted_ratings=formatted_ratings)
            
            # 3. 결합된 텍스트를 임베딩 벡터로 변환합니다.
            user_embedding = self.processor.embedding(combined_text)
            
            # 4. 임베딩 벡터를 사용하여 유사한 영화의 상세 정보를 검색합니다.
            similar_movies = await self.movie_repo.search_similar_movies(user_id, user_embedding, top_k)
            
            # 5. 유사한 영화의 상세 정보를 텍스트로 포맷팅합니다.
            formatted_movie_details = self._format_movie_details(similar_movies)
            
            user_prompt = RECOMMEND_COMMENT_PROMPT_TEMPLATE.format(formatted_ratings=formatted_ratings,
                                                      comment=comment,
                                                      formatted_movie_details=formatted_movie_details)

            # 6. GMS API를 활용하여 영화 추천 이유를 생성합니다.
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

            # 7. 추천 영화의 상세정보와 추천 이유를 결합하여 반환합니다.
            try:
                # LLM 응답을 파싱하여 딕셔너리로 변환               
                llm_data = json.loads(llm_response_content)
            except json.JSONDecodeError:
                logger.error(f"LLM 응답이 유효한 JSON이 아닐 경우")
                llm_data = {}
            
            llm_comment = llm_data.get("comment","추천 이유를 불러올 수 없습니다")
            
            movie_list = []
            for movie in similar_movies:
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

    # TODO : 실제 텍스트 임베딩을 할 속성으로 변경해야합니다. Schema랑 Repo도 맞춰서 수정 예정
    def _format_user_ratings(self, ratings_data: List[UserRating]) -> str:
        """사용자 평점 데이터를 텍스트로 포매팅합니다."""
        
        formatted_ratings = []
        for rating_info in ratings_data:
            movie_id = rating_info.tmdb_movie_id
            rating_score = rating_info.rating
            formatted_ratings.append(f"영화 ID: {movie_id}, 평점: {rating_score}")
            
        return "사용자 평점 데이터:\n" + "\n".join(formatted_ratings)

    def _format_movie_details(self, movies_data: List[MovieSimple]) -> str:
        """유사한 영화의 상세 정보를 텍스트로 포맷팅"""
        formatted_movies = []
        for movie in movies_data:
            movie_title = movie.movie_title
            movie_wishlisted = movie.wishlisted
            movie_watched = movie.watched
            formatted_movies.append(f"영화 제목: {movie_title}, 위시리스트 여부: {movie_wishlisted}, 시청 여부: {movie_watched}")
        return "유사한 영화의 상세 정보:\n" + "\n".join(formatted_movies)
