# ai/app/repositories/user_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.user_models import AppUserRating
from app.schemas.user_schemas import UserRating, UserRatingAgg
from typing import List

class UserRepository:
    """
    사용자 데이터 관련 데이터베이스 접근을 담당하는 리포지토리 클래스
    """
    def __init__(self, db: AsyncSession):
        self.db = db

    # TODO : 최근 데이터만 가져오도록 limit 추가
    async def get_user_ratings(self, user_id: int, limit: int = 20) -> List[UserRating]:
        """
        사용자 ID를 기반으로 평점 데이터와 영화 정보를 함께 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID
            limit (int): 조회할 평점 개수
        Returns:
            List[UserRating]: 평점 및 영화 정보 리스트
        """ 
        query = select(AppUserRating).where(AppUserRating.user_id == user_id).order_by(AppUserRating.created_at.desc()).limit(limit)
        result = await self.db.execute(query)
        rows = result.fetchall()
        return [
            UserRating(
                user_id=str(row.user_id),
                tmdb_movie_id=row.tmdb_movie_id,
                rating=row.rating
            )
            for row in rows
        ]
    
    async def get_user_ratings_by_genre(self, user_id: int) -> List[UserRatingAgg]:
        """
        사용자의 장르별 평점 통계를 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID

        Returns:
            List[UserRatingAgg]: 장르별 평균 평점과 평점 개수 리스트
        """
        from sqlalchemy import text
        
        
        query = text("""
            SELECT 
                mg.tmdb_genre_id,
                mg.genre_name,
                AVG(ur.rating) as avg_rating,
                COUNT(ur.rating) as rating_count
            FROM app.user_rating ur
            JOIN movies.movie_genres mmg ON ur.tmdb_movie_id = mmg.tmdb_movie_id
            JOIN movies.genres mg ON mmg.tmdb_genre_id = mg.tmdb_genre_id
            WHERE ur.user_id = :user_id
            GROUP BY mg.tmdb_genre_id, mg.genre_name
            ORDER BY AVG(ur.rating) DESC
        """)
        
        result = await self.db.execute(query, {"user_id": user_id})
        rows = result.fetchall()
        
        return [
            UserRatingAgg(
                genre_id=row.tmdb_genre_id,
                genre_name=row.genre_name,
                avg_rating=float(row.avg_rating),
                rating_count=row.rating_count
            )
            for row in rows
        ]