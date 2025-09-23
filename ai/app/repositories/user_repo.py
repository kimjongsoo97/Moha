# ai/app/repositories/user_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.schemas.user_schemas import UserRating, UserRatingAgg, UserProfile, UserRatingDistribution
from typing import List
import numpy as np
import json

class UserRepository:
    """
    사용자 데이터 관련 데이터베이스 접근을 담당하는 리포지토리 클래스
    """
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user_ratings(self, user_id: int, limit: int = 10) -> List[UserRating]:
        """
        사용자 ID를 기반으로 평점 데이터와 영화 정보를 함께 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID
            limit (int): 조회할 평점 개수
        Returns:
            List[UserRating]: 평점 및 영화 정보 리스트
        """ 
        
        query = text("""
            SELECT
                ur.movie_id,
                ur.rating,
                m.title,
                m.original_title,
                m.director,
                m.adult,
                m.runtime,
                m.release_date,
                m.vote_count,
                m.overview,
                m.movie_vector,
                m.genre_cache,
                m.keywords,
                m.origin_country
            FROM app.user_rating ur
            JOIN movies.movies m ON ur.movie_id = m.movie_id
            WHERE ur.user_id = :user_id
            ORDER BY ur.rating DESC, ur.updated_at DESC
            LIMIT :limit
        """)
        
        try:
            result = await self.db.execute(query, {"user_id": user_id, "limit": limit})
            rows = result.fetchall()
            
            return [
                UserRating(
                    movie_id=row.movie_id,
                    rating=row.rating,
                    title=row.title,
                    original_title=row.original_title,
                    keywords=row.keywords if row.keywords else [],
                    genre_cache=row.genre_cache if row.genre_cache else [],
                    director=row.director or "정보없음",
                    release_date=row.release_date if row.release_date is not None else None, 
                    origin_country=row.origin_country if row.origin_country else [],
                    runtime=int(row.runtime) if row.runtime is not None else 0, 
                    vote_count=int(row.vote_count) if row.vote_count is not None else 0,
                    adult=bool(row.adult) if row.adult is not None else False,
                    movie_vector=np.array(json.loads(row.movie_vector)) if row.movie_vector else np.array([])
                )
                for row in rows
            ]
        except Exception as e:
            print(f"Error creating UserRating model: {e}") 
            raise
    
    async def get_user_ratings_by_genre(self, user_id: int) -> List[UserRatingAgg]:
        """
        사용자의 장르별 평점 통계를 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID

        Returns:
            List[UserRatingAgg]: 장르별 평균 평점과 평점 개수 리스트
        """
        query = text("""
            SELECT 
                mg.genre_name,
                AVG(ur.rating) as avg_rating,
                COUNT(ur.movie_id) as count
            FROM
                app.user_rating ur
            JOIN
                movies.movie_genres mmg ON ur.movie_id = mmg.movie_id
            JOIN
                movies.genres mg ON mmg.genre_id = mg.genre_id
            WHERE
                ur.user_id = :user_id
            GROUP BY
                mg.genre_name
            ORDER BY
                AVG(ur.rating) DESC
        """)
        try:
            result = await self.db.execute(query, {"user_id": user_id})
            rows = result.fetchall()
            return [
                UserRatingAgg(
                    genre_name=row.genre_name,
                    avg_rating=float(row.avg_rating),
                    count=int(row.count)
                )
                for row in rows
            ]
        except Exception as e:
            raise
        
    async def get_user_profile(self, user_id: int) -> UserProfile:
        """
        사용자 프로필 정보를 조회합니다.
        """
        query = text("""
            SELECT
                onboarding_type,
                one_liner,
                hashtags
            FROM
                app.user_profile WHERE user_id = :user_id
        """)
        try:
            result = await self.db.execute(query, {"user_id": user_id})
            row = result.fetchone()
            if row is None:
                raise ValueError("user_profile not found")
            return UserProfile(
                onboarding_type=row.onboarding_type,
                one_liner=row.one_liner,
                hashtags=row.hashtags)
        except Exception as e:
            raise
        
    async def get_user_ratings_distribution(self, user_id: int) -> List[UserRatingDistribution]:
        """
        사용자 레이팅 분포를 조회합니다.
        """
        query = text("""
            SELECT
                rating,
                COUNT(*) as count
            FROM
                app.user_rating WHERE user_id = :user_id
            GROUP BY
                rating
            ORDER BY
                rating ASC
        """)
        try:
            result = await self.db.execute(query, {"user_id": user_id})
            rows = result.fetchall()
            return [
                UserRatingDistribution(
                    rating=row.rating,
                    count=row.count
                )
                for row in rows
            ]
        except Exception as e:
            raise
    