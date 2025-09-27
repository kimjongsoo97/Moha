# ai/app/services/user_services.py

from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.constants.prompts import (
    MATCHING_COMMENT_PROMPT_TEMPLATE, MATCHING_COMMENT_SYSTEM_PROMPT,
    PROFILE_COMMENT_PROMPT_TEMPLATE, PROFILE_SYSTEM_PROMPT,
    USER_COMMENT_PROMPT_TEMPLATE, USER_COMMENT_SYSTEM_PROMPT)
from app.constants.genres import GENRES_MAP
from app.core.config import GMS_HEADER, GMS_API_URL
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.user_repo import UserRepository
from app.repositories.movie_repo import MovieRepository
from app.schemas.movie_schemas import MovieChemistryResponse, MovieRecommendation, MovieTogetherLiked, MovieSimple
from app.schemas.user_schemas import (
    UserChemistryRequest, UserRating, UserRatingAgg,
    UserProfileRequest, UserProfileResponse, UserProfile)
from app.services.utils.formatting import (
    format_user_ratings, format_user_rating_aggs, format_recommended_movies, 
    format_together_liked_movies, format_user_profile, format_user_ratings_distribution
)
from typing import List
import asyncio
import logging
import numpy as np
import httpx
import json

logger = logging.getLogger(__name__)

class UserService:
    
    def __init__(self, db: AsyncSession, processor: embedding_processor):
        self.db = db
        self.processor = processor
        self.user_repo = UserRepository(db)
        self.movie_repo = MovieRepository(db)

    # ================================ #
    #  API: /api/v1/user/chemistry    #
    # ================================ #
    async def get_matching_movies(self, request: UserChemistryRequest) -> MovieChemistryResponse:
        """
        두 사용자의 궁합을 바탕으로 추천 영화를 반환합니다.
        
        ## Args:
            request (UserChemistryRequest): 사용자 궁합 요청 스키마
            
        ## Returns:
            MovieChemistryResponse: 추천 영화와 함께 본 영화 리스트
        """
        try:
            # 1. 두 사용자의 평점 데이터 조회
            user_id : int = request.user_id
            partner_user_id : int = request.partner_user_id
            comment : str = request.comment
            
            user_prompt : str= USER_COMMENT_PROMPT_TEMPLATE.format(comment=comment)
            system_prompt : str = USER_COMMENT_SYSTEM_PROMPT
            
            data : dict = await self._call_gpt_api(
                system_prompt=system_prompt,
                user_prompt=user_prompt
            )
            
            # 2. GPT 응답에서 장르와 키워드 추출
            genres = data.get("genres", [])
            comment_vector : np.ndarray = self.processor.embedding(data.get("overview", ""))
            # 코멘트 기반 장르 필터링된 영화 검색
            comment_genre_movies : List[MovieSimple] = await self.movie_repo.search_movies_by_genre(
                user_id=user_id, 
                genres=genres, 
                embedding_vector=comment_vector, 
                top_k=10
            )
            
            user_ratings : List[UserRating] = await self.user_repo.get_user_ratings(user_id)
            partner_ratings : List[UserRating] = await self.user_repo.get_user_ratings(partner_user_id)
            
            user_ratings_agg : List[UserRatingAgg] = await self.user_repo.get_user_ratings_by_genre(user_id)
            partner_ratings_agg : List[UserRatingAgg] = await self.user_repo.get_user_ratings_by_genre(partner_user_id)
            
            # 2. 각 사용자의 평점 데이터를 임베딩으로 변환
            user_text : str = self._format_user_ratings_for_embedding(user_ratings, user_ratings_agg)
            partner_text : str = self._format_user_ratings_for_embedding(partner_ratings, partner_ratings_agg)
            
            user_embedding : np.ndarray = self.processor.embedding(user_text)
            partner_embedding : np.ndarray = self.processor.embedding(partner_text)
            
            # 취향 간 거리 계산
            similarity : float = round(np.dot(user_embedding, partner_embedding) / (np.linalg.norm(user_embedding) * np.linalg.norm(partner_embedding)), 2)
            distance : float = round((1 - similarity) / 2, 2)

            # 3. 함께 볼 추천 영화 (임베딩 + 평점 기반, 6개 이상 2의 배수)
            recommended_movies : List[MovieRecommendation] = await self._get_recommended_movies_together(user_id, partner_user_id, top_k=10)
            
            # 4. 둘다 재미있게 본 영화
            together_liked_movies : List[MovieTogetherLiked] = await self._get_together_liked_movies(user_id, partner_user_id)
            
            # 5. GPT에 넘겨서 추천 이유 생성
            llm_comment : str = await self._generate_matching_comment(
                user_text, partner_text, recommended_movies, together_liked_movies, comment
            )
            # 6. 결과 정리 및 중복제거
            temp_list : List[MovieSimple] = comment_genre_movies[:10] + recommended_movies[:10]
            seen = set()
            result : List[MovieSimple] = []
            for m in temp_list:
                if m.movie_id not in seen:
                    seen.add(m.movie_id)
                    result.append(m)
            result = result[:20]
            recommendations = [MovieRecommendation.model_validate(movie.model_dump()) for movie in result][:20]
            
            return MovieChemistryResponse(
                recommendations=recommendations,
                togetherLiked=together_liked_movies,
                comment=llm_comment,
                distance=distance
            )

        except Exception as e:
            logger.error(f"궁합 기반 영화 추천 생성 중 오류 발생: {e}", exc_info=True)
            raise
    
    # ================================ #
    #  Helper Methods                  #
    # ================================ #
    
    def _format_user_ratings_for_embedding(self, ratings_data: List[UserRating], ratings_agg_data: List[UserRatingAgg]) -> str:
        """
        사용자 평점 데이터를 임베딩용 텍스트로 포맷팅합니다.
        """
        formatted_ratings : str = format_user_ratings(ratings_data)
        formatted_ratings_agg : str = format_user_rating_aggs(ratings_agg_data)
        return f"{formatted_ratings}\n{formatted_ratings_agg}"
    
    async def _get_recommended_movies_together(self, user_id: int, partner_user_id: int, top_k: int = 10) -> List[MovieRecommendation]:
        """
        두 사용자의 함께 볼 추천 영화를 반환합니다.
        임베딩 기반과 평점 기반 두 가지 방식으로 추천하고 결과를 합쳐서 반환합니다.
        """
        # 1. 임베딩 기반 추천 (각 사용자별로)
        user_embedding : np.ndarray = await self._get_user_embedding(user_id)
        partner_embedding : np.ndarray = await self._get_user_embedding(partner_user_id)
        
        user_movies_embedding : List[MovieSimple] = await self.movie_repo.search_similar_movies(user_id, user_embedding, top_k)
        partner_movies_embedding : List[MovieSimple] = await self.movie_repo.search_similar_movies(partner_user_id, partner_embedding, top_k)
        
        # 2. 평점 기반 추천 (각 사용자별로)
        user_ratings : List[UserRating] = await self.user_repo.get_user_ratings(user_id)
        partner_ratings : List[UserRating] = await self.user_repo.get_user_ratings(partner_user_id)
        
        # 사용자 A 평점 기반 벡터 계산
        user_preference_vector : np.ndarray = np.zeros(256, dtype=np.float64)
        for rating in user_ratings:
            weight = (rating.rating / 10.0) ** 2
            user_preference_vector += rating.movie_vector * weight
        norm : float = np.linalg.norm(user_preference_vector)
        user_preference_vector_l2 = user_preference_vector / norm if norm > 0 else user_preference_vector
        
        # 사용자 B 평점 기반 벡터 계산
        partner_preference_vector : np.ndarray = np.zeros(256, dtype=np.float64)
        for rating in partner_ratings:
            weight = (rating.rating / 10.0) ** 2
            partner_preference_vector += rating.movie_vector * weight
        norm : float = np.linalg.norm(partner_preference_vector)
        partner_preference_vector_l2 = partner_preference_vector / norm if norm > 0 else partner_preference_vector
        
        user_movies_rating : List[MovieSimple] = await self.movie_repo.search_similar_movies(user_id, user_preference_vector_l2, top_k)
        partner_movies_rating : List[MovieSimple] = await self.movie_repo.search_similar_movies(partner_user_id, partner_preference_vector_l2, top_k)
        
        # 3. 결과 합치기 및 중복 제거
        temp_list : List[MovieSimple] = user_movies_embedding + partner_movies_embedding + user_movies_rating + partner_movies_rating
        seen = set()
        result : List[MovieSimple] = []
        
        for movie in temp_list:
            if movie.movie_id not in seen:
                seen.add(movie.movie_id)
                result.append(movie)
        result = result[:20]
        
        recommended_movies: List[MovieRecommendation] = [MovieRecommendation.model_validate(movie.model_dump()) for movie in result]
        # 5. 6개 이상 2의 배수로 제한
        return self._limit_to_even_count(recommended_movies, min_count=6)
    
    def _limit_to_even_count(self, movies: List, min_count: int = 6) -> List:
        """
        영화 리스트를 6개 이상 2의 배수로 제한합니다.
        """
        if len(movies) < min_count:
            return movies
        
        # 6개 이상 2의 배수 중 가장 큰 값 찾기
        max_even_count = min_count
        for i in range(min_count, len(movies) + 1, 2):
            if i <= len(movies):
                max_even_count = i
        
        return movies[:max_even_count]
    
    async def _get_together_liked_movies(self, user_id: int, partner_user_id: int, min_rating: int = 7) -> List[MovieTogetherLiked]:
        """
        두 사용자가 모두 긍정적으로 평가한 영화를 반환합니다.
        조건에 맞는 영화가 없으면 빈 리스트를 반환합니다.
        """
        try:
            # Repository에서 두 사용자가 모두 긍정적으로 평가한 영화를 조회
            return await self.movie_repo.get_together_liked_movies(user_id, partner_user_id, min_rating=min_rating)
        except Exception as e:
            logger.error(f"함께 본 영화 조회 중 오류 발생: {e}", exc_info=True)
            return []
    
    async def _get_user_embedding(self, user_id: int) -> np.ndarray:
        """
        사용자의 임베딩을 생성합니다.
        """
        user_ratings : List[UserRating] = await self.user_repo.get_user_ratings(user_id)
        user_ratings_agg : List[UserRatingAgg] = await self.user_repo.get_user_ratings_by_genre(user_id)
        user_text : str = self._format_user_ratings_for_embedding(user_ratings, user_ratings_agg)
        return self.processor.embedding(user_text)
    
    async def _generate_matching_comment(self, user_text: str, partner_text: str, 
                                       recommended_movies: List[MovieRecommendation], 
                                       together_liked_movies: List[MovieTogetherLiked], 
                                       comment: str) -> str:
        """
        GPT를 통해 궁합 기반 추천 이유를 생성합니다.
        """
        # 추천 영화 포맷팅
        recommended_movies_text : str = format_recommended_movies(recommended_movies)
        together_liked_text : str = format_together_liked_movies(together_liked_movies)
        
        user_prompt : str = MATCHING_COMMENT_PROMPT_TEMPLATE.format(
            user_text=user_text,
            partner_text=partner_text,
            recommended_movies=recommended_movies_text,
            together_liked_movies=together_liked_text,
            comment=comment
        )
        system_prompt : str = MATCHING_COMMENT_SYSTEM_PROMPT
        # GPT API를 호출하여 매칭 코멘트를 생성합니다.
        llm_data : dict = await self._call_gpt_api(
          system_prompt=system_prompt,
            user_prompt=user_prompt
        )
        
        return llm_data.get("comment", "추천 이유를 불러올 수 없습니다")
    
    # ================================ #
    #  API: /api/v1/user/info          #
    # ================================ #  
    async def update_user_profile(self, request: UserProfileRequest) -> UserProfileResponse:
        """
        사용자 프로필 정보를 업데이트합니다.
        
        ## Args:
            request (UserProfileRequest): 사용자 프로필 요청 스키마
            
        ## Returns:
            UserProfileResponse: 사용자 프로필 응답 스키마
            
        ## Raises:
            Exception: 사용자 프로필 업데이트 중 오류 발생
        """
        
        # 1. 사용자 프로필 정보를 조회합니다.
        user_id : int = request.user_id
        user_profile : UserProfile = await self.user_repo.get_user_profile(user_id)
        
        if not user_profile:
            raise HTTPException(status_code=404, detail="사용자 프로필을 찾을 수 없습니다")
          
        # 2. 사용자 레이팅 정보 / 장르별 선호도 / 레이팅 분포 정보를 조회합니다.
        user_ratings, user_rating_genre_aggs, user_rating_distributions = await asyncio.gather(
            self.user_repo.get_user_ratings(user_id),
            self.user_repo.get_user_ratings_by_genre(user_id), 
            self.user_repo.get_user_ratings_distribution(user_id))
        
        # 3. 사용자 프로필 정보 / 레이팅 정보 / 장르별 선호도 / 레이팅 분포 정보를 포맷팅합니다.
        user_profile_formatted : str = format_user_profile(user_profile)
        user_ratings_formatted : str = format_user_ratings(user_ratings)
        user_rating_genre_aggs_formatted : str = format_user_rating_aggs(user_rating_genre_aggs)
        user_rating_distributions_formatted : str = format_user_ratings_distribution(user_rating_distributions)
        
        # 4. GMS API를 활용하여 사용자 프로필 정보를 생성합니다.
        user_prompt : str = PROFILE_COMMENT_PROMPT_TEMPLATE.format(
            user_profile=user_profile_formatted,  
            user_ratings=user_ratings_formatted,
            user_rating_genre_aggs=user_rating_genre_aggs_formatted,
            user_rating_distributions=user_rating_distributions_formatted)
        
        # 5. GPT API를 호출하여 프로필 정보를 생성합니다.
        llm_data = await self._call_gpt_api(PROFILE_SYSTEM_PROMPT, user_prompt)
        
        one_liner = llm_data.get("one_liner", "")
        raw_hashtags = llm_data.get("hashtags", [])
        hashtags_dict = {tag: True for tag in raw_hashtags}
        
        # 6. 사용자 장르 별 선호도 정보를 매핑 후 스코어링합니다.
        genre_scores : dict = self._genre_mapping_scoring(user_rating_genre_aggs)
            
        return UserProfileResponse(
            one_liner=one_liner,
            hashtags=hashtags_dict,
            genre_scores=genre_scores
        )
        
    # ================================ #
    #  Helper Methods                  #
    # ================================ #
    
    def _genre_mapping_scoring(self, user_rating_genre_aggs: List[UserRatingAgg]) -> dict:
        """
        영화 장르를 프로필에 사용되는 카테고리로 매핑 후, 평균 점수를 계산합니다.
        데이터가 없으면 모든 장르를 0점으로 설정합니다.
        """
        # 기본 장르 카테고리들
        genre_list : List[str] = ['액션/모험', '판타지/SF', '드라마', '코미디/가족', '스릴러', '로맨스', '다큐멘터리']
        default_genres : dict = {genre: 0.0 for genre in genre_list}
        
        # 사용자 평점 데이터가 없으면 기본값 반환
        if not user_rating_genre_aggs:
            return default_genres
            
        genre_total_scores : dict = {}
        genre_counts : dict = {}

        for row in user_rating_genre_aggs:
            mapped_genre = GENRES_MAP.get(row.genre_name, row.genre_name)
            genre_total_scores[mapped_genre] = genre_total_scores.get(mapped_genre, 0) + row.avg_rating * row.count
            genre_counts[mapped_genre] = genre_counts.get(mapped_genre, 0) + row.count

        # 계산된 장르 스코어와 기본 장르를 합침
        genre_avg_scores : dict = {}
        for genre in default_genres:
            if genre in genre_total_scores:
                genre_avg_scores[genre] = round(genre_total_scores[genre] / genre_counts[genre], 2)
            else:
                genre_avg_scores[genre] = 0.0

        return genre_avg_scores

    async def _call_gpt_api(self, system_prompt: str, user_prompt: str) -> dict:
        """
        GPT API를 호출하고 응답을 파싱합니다.
        
        Args:
            system_prompt: 시스템 프롬프트
            user_prompt: 사용자 프롬프트
            
        Returns:
            dict: 파싱된 JSON 응답
        """
        data = {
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
  
