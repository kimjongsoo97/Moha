# ai/app/services/movie_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.movie_repo import MovieRepository
from app.repositories.user_repo import UserRepository
from app.schemas.movie_schemas import MovieRecommendResponse, MovieDetail, MovieCommmented
from app.schemas.user_schemas import UserRecommendMovieRequest, UserRating
from typing import List, Dict, Any
import numpy as np
import logging
from app.core.config import GMS_HEADER
import requests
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
            user_id = int(request.user_id)
            comment = request.comment
            
            user_ratings = await self.user_repo.get_user_ratings(user_id)
            
            # 2. 평점 데이터와 코멘트 텍스트를 결합하여 하나의 텍스트로 만듭니다.
            formatted_ratings = self._format_user_ratings(user_ratings)
            combined_text = f"""
            유저가 원하는 영화: {comment}
            유저가 평가한 영화: {formatted_ratings}
            """
            
            # 3. 결합된 텍스트를 임베딩 벡터로 변환합니다.
            user_embedding = await self.processor.process_text_async(combined_text)
            
            # 4. 임베딩 벡터를 사용하여 유사한 영화의 상세 정보를 검색합니다.
            similar_movies = await self.movie_repo.get_similar_movies_with_details(user_embedding, top_k)
            
            # 5. 유사한 영화의 상세 정보를 텍스트로 포맷팅합니다.
            formatted_movie_details = self._format_movie_details(similar_movies)
            
            # TODO : 프롬트팅 파일 만들어서 import하기
            user_prompt = f"""
            다음은 영화 추천을 위한 정보입니다.

            ### 사용자 정보
            사용자가 선호하는 영화 및 평가: {formatted_ratings}
            사용자의 추가 요청: {comment}

            ### 추천 후보 영화
            아래 영화들은 사용자의 취향과 유사한 영화들입니다.
            {formatted_movie_details}

            ### 지시사항
            위 사용자 정보를 바탕으로, 추천 후보 영화 각각을 왜 추천했는지 **구체적인 이유**를 JSON 배열로 생성해주세요. 각 객체는 `movie_id`, `title`, `recommendations`을 포함해야 합니다. 특히, `recommendations`에는 사용자의 **기존 선호 영화나 추가 요청**과 **추천 영화**의 어떤 점이 유사한지 설명해야 합니다.
            """

            # 6. GMS API를 활용하여 영화 추천 이유를 생성합니다.
            url = "https://gms.ssafy.io/gmsapi/api.openai.com/v1/chat/completions"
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
                    response = await client.post(url, headers=headers, json=data, timeout=10)
                            # 응답 내용을 확인하는 로그 추가
                    print(f"HTTP 상태 코드: {response.status_code}")
                    print(f"API 응답 텍스트:\n{response.text}")
        
                    # HTTP 상태 코드가 200이 아니면 예외 발생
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
                reasons_map = {str(item['movie_id']): item['recommendations'] for item in llm_data.get('recommendations', [])}
            except json.JSONDecodeError:
                # LLM 응답이 유효한 JSON이 아닐 경우
                reasons_map = {}

            movie_commented_list = []
            for movie in similar_movies:
                comment = reasons_map.get(movie.movie_id, "추천 이유를 생성할 수 없습니다.")
                movie_commented_list.append(MovieCommmented(
                    movie_id=movie.movie_id,
                    movie_title=movie.movie_title,
                    poster_path=movie.poster_path,
                    comment=comment))

            return MovieRecommendResponse(movie_commented_list=movie_commented_list)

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

    # TODO : MovieDetail 스키마에 맞게 수정해야함
    def _format_movie_details(self, movies_data: List[MovieDetail]) -> str:
        """유사한 영화의 상세 정보를 텍스트로 포맷팅"""
        formatted_movies = []
        for movie in movies_data:
            movie_id = movie.movie_id
            movie_title = movie.movie_title
            formatted_movies.append(f"영화 ID: {movie_id}, 영화 제목: {movie_title}")
        return "유사한 영화의 상세 정보:\n" + "\n".join(formatted_movies)
