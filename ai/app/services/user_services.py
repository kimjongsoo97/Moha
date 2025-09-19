# ai/app/services/user_services.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.ml_models.embedding_processor import embedding_processor
from app.repositories.user_repo import UserRepository
from app.repositories.movie_repo import MovieRepository
from app.schemas.movie_schemas import MovieSimple, MovieDetail, MovieChemistryResponse, MovieRecommendation, MovieTogetherLiked
from app.schemas.user_schemas import UserChemistryRequest, UserRating, UserRatingAgg, UserProfileRequest, UserProfileResponse, UserProfile, UserRatingDistribution
from app.constants.prompts import MATCHING_COMMENT_PROMPT_TEMPLATE, PROFILE_COMMENT_PROMPT_TEMPLATE
from app.constants.genres import GENRES_MAP
from app.core.config import GMS_HEADER, GMS_API_URL
from typing import List, Dict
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
            user_id = request.user_id
            partner_user_id = request.partner_user_id
            comment = request.comment
            
            user_ratings = await self.user_repo.get_user_ratings(user_id)
            partner_ratings = await self.user_repo.get_user_ratings(partner_user_id)
            
            user_ratings_agg = await self.user_repo.get_user_ratings_by_genre(user_id)
            partner_ratings_agg = await self.user_repo.get_user_ratings_by_genre(partner_user_id)
            
            # 2. 각 사용자의 평점 데이터를 임베딩으로 변환
            user_text = self._format_user_ratings_for_embedding(user_ratings, user_ratings_agg)
            partner_text = self._format_user_ratings_for_embedding(partner_ratings, partner_ratings_agg)
            
            user_embedding = self.processor.embedding(user_text)
            partner_embedding = self.processor.embedding(partner_text)
            
            # 취향 간 거리 계산
            distance = round(np.dot(user_embedding, partner_embedding) / (np.linalg.norm(user_embedding) * np.linalg.norm(partner_embedding)), 2)

            # 3. 함께 볼 추천 영화 (교집합 방식, 6개 이상 2의 배수)
            recommended_movies = await self._get_recommended_movies_together(user_id, partner_user_id)
            
            # 4. 둘다 재미있게 본 영화 (8점 이상, 조건에 맞지 않으면 빈 리스트)
            together_liked_movies = await self._get_together_liked_movies(user_id, partner_user_id)
            
            # 5. GPT에 넘겨서 추천 이유 생성
            llm_comment = await self._generate_matching_comment(
                user_text, partner_text, recommended_movies, together_liked_movies, comment
            )

            return MovieChemistryResponse(
                recommendations=recommended_movies,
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
        formatted_ratings = self._format_user_ratings(ratings_data)
        formatted_ratings_agg = self._format_user_rating_aggs(ratings_agg_data)
        return f"{formatted_ratings}\n{formatted_ratings_agg}"
    
    async def _get_recommended_movies_together(self, user_id: int, partner_user_id: int) -> List[MovieRecommendation]:
        """
        두 사용자의 교집합을 통한 함께 볼 추천 영화를 반환합니다.
        6개 이상 2의 배수로 제한합니다.
        """
        # 충분한 수의 영화를 검색하기 위해 큰 값으로 설정
        search_limit = 50
        
        # 사용자 A의 추천 영화 검색
        user_embedding = await self._get_user_embedding(user_id)
        user_movies = await self.movie_repo.search_similar_movies_all(user_id, user_embedding, top_k=search_limit)
        
        # 사용자 B의 추천 영화 검색
        partner_embedding = await self._get_user_embedding(partner_user_id)
        partner_movies = await self.movie_repo.search_similar_movies_all(partner_user_id, partner_embedding, top_k=search_limit)
        
        # 교집합 찾기
        user_movie_ids = {movie.movie_id for movie in user_movies}
        partner_movie_ids = {movie.movie_id for movie in partner_movies}
        common_movie_ids = user_movie_ids.intersection(partner_movie_ids)
        
        # 교집합 영화들을 MovieRecommendation 형태로 변환
        recommended_movies = []
        for movie in user_movies:
            if movie.movie_id in common_movie_ids:
                recommended_movies.append(MovieRecommendation(
                    movie_id=int(movie.movie_id),
                    title=movie.movie_title,
                    poster_path=movie.poster_path or "",
                    wishlisted=movie.wishlisted,
                    watched=movie.watched
                ))
        
        # 6개 이상 2의 배수로 제한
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
    
    async def _get_together_liked_movies(self, user_id: int, partner_user_id: int) -> List[MovieTogetherLiked]:
        """
        두 사용자가 모두 8점 이상으로 평가한 영화를 반환합니다.
        조건에 맞는 영화가 없으면 빈 리스트를 반환합니다.
        """
        try:
            # Repository에서 두 사용자가 모두 8점 이상으로 평가한 영화를 조회
            return await self.movie_repo.get_together_liked_movies(user_id, partner_user_id, min_rating=8.0)
        except Exception as e:
            logger.error(f"함께 본 영화 조회 중 오류 발생: {e}", exc_info=True)
            return []
    
    async def _get_user_embedding(self, user_id: int) -> np.ndarray:
        """
        사용자의 임베딩을 생성합니다.
        """
        user_ratings = await self.user_repo.get_user_ratings(user_id)
        user_ratings_agg = await self.user_repo.get_user_ratings_by_genre(user_id)
        user_text = self._format_user_ratings_for_embedding(user_ratings, user_ratings_agg)
        return self.processor.embedding(user_text)
    
    async def _generate_matching_comment(self, user_text: str, partner_text: str, 
                                       recommended_movies: List[MovieRecommendation], 
                                       together_liked_movies: List[MovieTogetherLiked], 
                                       comment: str) -> str:
        """
        GPT를 통해 궁합 기반 추천 이유를 생성합니다.
        """
        # 추천 영화 포맷팅
        recommended_movies_text = self._format_recommended_movies(recommended_movies)
        together_liked_text = self._format_together_liked_movies(together_liked_movies)
        
        user_prompt = MATCHING_COMMENT_PROMPT_TEMPLATE.format(
            user_text=user_text,
            partner_text=partner_text,
            recommended_movies=recommended_movies_text,
            together_liked_movies=together_liked_text,
            comment=comment
        )
        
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
            llm_data = json.loads(llm_response_content)
        except json.JSONDecodeError:
            logger.error(f"LLM 응답이 유효한 JSON이 아닐 경우")
            llm_data = {}
        
        return llm_data.get("comment", "추천 이유를 불러올 수 없습니다")
    
    def _format_recommended_movies(self, movies: List[MovieRecommendation]) -> str:
        """
        추천 영화 목록을 텍스트로 포맷팅합니다.
        """
        if not movies:
            return "추천 영화가 없습니다."
        
        formatted_movies = []
        for movie in movies:
            formatted_movies.append(f"영화 ID: {movie.movie_id}, 제목: {movie.title}")
        return "추천 영화 목록:\n" + "\n".join(formatted_movies)
    
    def _format_together_liked_movies(self, movies: List[MovieTogetherLiked]) -> str:
        """
        함께 본 영화 목록을 텍스트로 포맷팅합니다.
        """
        if not movies:
            return "함께 본 영화가 없습니다."
        
        formatted_movies = []
        for movie in movies:
            formatted_movies.append(f"영화 ID: {movie.movie_id}, 제목: {movie.title}")
        return "함께 본 영화 목록:\n" + "\n".join(formatted_movies)
    
    # TODO : 실제 텍스트 임베딩을 할 속성으로 변경해야합니다. Schema랑 Repo도 맞춰서 수정 예정
    def _format_user_ratings(self, ratings_data: List[UserRating]) -> str:
        """
        사용자 평점 데이터를 텍스트로 포매팅합니다.
        """
        
        formatted_ratings = []
        for rating_info in ratings_data:
            movie_id = rating_info.tmdb_movie_id
            rating_score = rating_info.rating
            formatted_ratings.append(f"영화 ID: {movie_id}, 평점: {rating_score}")
            
        return "사용자 평점 데이터:\n" + "\n".join(formatted_ratings)
    
    def _format_user_rating_aggs(self, ratings_agg_data: List[UserRatingAgg]) -> str:
        """
        사용자 장르별 평점 통계 데이터를 텍스트로 포매팅합니다.
        """
        
        formatted_aggs = []
        for agg_info in ratings_agg_data:
            genre_name = agg_info.genre_name
            avg_rating = agg_info.avg_rating
            formatted_aggs.append(f"장르: {genre_name}, 평균 평점: {avg_rating:.1f}")
            
        return "사용자 장르별 평점 통계:\n" + "\n".join(formatted_aggs)
      
    def _combine_embeddings(self, embedding1: np.ndarray, embedding2: np.ndarray) -> np.ndarray:
        """
        두 임베딩을 결합하여 공통 선호도 벡터를 생성합니다.
        """
        return (embedding1 + embedding2) / 2
      
    # TODO : MovieDetail 스키마에 맞게 수정해야함
    def _format_movie_details(self, movies_data: List[MovieDetail]) -> str:
        """
        유사한 영화의 상세 정보를 텍스트로 포맷팅합니다.
        """
        formatted_movies = []
        for movie in movies_data:
            movie_id = movie.movie_id
            movie_title = movie.movie_title
            formatted_movies.append(f"영화 ID: {movie_id}, 영화 제목: {movie_title}")
        return "유사한 영화의 상세 정보:\n" + "\n".join(formatted_movies)
    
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
        user_id = request.user_id
        user_profile = await self.user_repo.get_user_profile(user_id)
        user_profile_formatted = self._format_user_profile(user_profile)

        # 2. 사용자 레이팅 정보를 조회합니다.
        user_ratings = await self.user_repo.get_user_ratings(user_id)
        user_ratings_formatted = self._format_user_ratings(user_ratings)
            
        # 3. 사용자 장르 별 선호도 정보를 조회합니다. (장르 매핑 전 데이터를 그대로 전송송)
        user_rating_genre_aggs = await self.user_repo.get_user_ratings_by_genre(user_id)
        user_rating_genre_aggs_formatted = self._format_user_rating_aggs(user_rating_genre_aggs)
        
        # 4. 사용자 레이팅 분포 정보를 조회합니다.
        user_rating_distributions = await self.user_repo.get_user_ratings_distribution(user_id)
        user_rating_distributions_formatted = self._format_user_ratings_distribution(user_rating_distributions)
        
        # 5. GMS API를 활용하여 사용자 프로필 정보를 생성합니다.
        user_prompt = PROFILE_COMMENT_PROMPT_TEMPLATE.format(
            user_profile=user_profile_formatted,  
            user_ratings=user_ratings_formatted,
            user_rating_genre_aggs=user_rating_genre_aggs_formatted,
            user_rating_distributions=user_rating_distributions_formatted)
        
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
            llm_data = json.loads(llm_response_content)
        except json.JSONDecodeError:
            logger.error(f"LLM 응답이 유효한 JSON이 아닐 경우")
            llm_data = {}
        
        one_liner = llm_data.get("one_liner", "")
        raw_hashtags = llm_data.get("hashtags", [])
        hashtags_dict = {tag: True for tag in raw_hashtags}
        
        # 6. 사용자 장르 별 선호도 정보를 매핑 후 스코어링합니다.
        genre_scores = self._genre_mapping_scoring(user_rating_genre_aggs)
            
        return UserProfileResponse(
            one_liner=one_liner,
            hashtags=hashtags_dict,
            genre_scores=genre_scores
        )
        
    # ================================ #
    #  Helper Methods                  #
    # ================================ #
    def _format_user_profile(self, user_profile: UserProfile) -> str:
        """
        사용자 프로필 정보를 텍스트로 포맷팅합니다.
        """
        user_profile_formatted = []
        user_profile_formatted.append(f"온보딩 타입: {user_profile.onboarding_type}\n")
        user_profile_formatted.append(f"한줄 소개: {user_profile.one_liner}\n")
        hashtags_json = json.dumps(user_profile.hashtags or {}, ensure_ascii=False, sort_keys=True)
        user_profile_formatted.append(f"해시태그(JSON): {hashtags_json}\n")
        user_profile_formatted = "\n".join(user_profile_formatted)
        return f"사용자 프로필 정보:\n{user_profile_formatted}"
      
    def _format_user_ratings_distribution(self, rating_distribution: UserRatingDistribution) -> str:
        """
        사용자 레이팅 분포를 텍스트로 포맷팅합니다.
        """
        rating_distribution_formatted = []
        for rating_info in rating_distribution:
            rating = rating_info.rating
            count = rating_info.count
            rating_distribution_formatted.append(f"레이팅: {rating}, 개수: {count}")
        rating_distribution_formatted = "\n".join(rating_distribution_formatted)
        return f"사용자 레이팅 분포:\n{rating_distribution_formatted}"
    
    def _genre_mapping_scoring(self, user_rating_genre_aggs: List[UserRatingAgg]):
        """
        영화 장르를 프로필에 사용되는 카테고리로 매핑 후, 평균 점수를 계산합니다.
        데이터가 없으면 모든 장르를 0점으로 설정합니다.
        """
        # 기본 장르 카테고리들
        default_genres = {
            "액션/모험": 0.0,
            "판타지/SF": 0.0,
            "드라마": 0.0,
            "코미디/가족": 0.0,
            "스릴러": 0.0,
            "로맨스": 0.0,
            "다큐멘터리": 0.0
        }
        
        # 사용자 평점 데이터가 없으면 기본값 반환
        if not user_rating_genre_aggs:
            return default_genres
            
        genre_total_scores = {}
        genre_counts = {}

        for row in user_rating_genre_aggs:
            mapped_genre = GENRES_MAP.get(row.genre_name, row.genre_name)
            genre_total_scores[mapped_genre] = genre_total_scores.get(mapped_genre, 0) + row.avg_rating * row.count
            genre_counts[mapped_genre] = genre_counts.get(mapped_genre, 0) + row.count

        # 계산된 장르 스코어와 기본 장르를 합침
        genre_avg_scores = {}
        for genre in default_genres:
            if genre in genre_total_scores:
                genre_avg_scores[genre] = round(genre_total_scores[genre] / genre_counts[genre], 2)
            else:
                genre_avg_scores[genre] = 0.0

        return genre_avg_scores

