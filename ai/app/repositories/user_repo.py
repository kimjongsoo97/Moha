# ai/app/repositories/user_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.models.user_models import AppUserRating
from app.models.movie_models import MoviesMovies
from app.schemas.user_schemas import UserRating, UserRatingAgg

class UserRepository:
    """
    사용자 데이터 관련 데이터베이스 접근을 담당하는 리포지토리 클래스
    """
    def __init__(self, db: AsyncSession):
        self.db = db

    # TODO : 최근 데이터만 가져오도록 limit 추가
    async def get_user_ratings(self, user_id: int) -> List[UserRating]:
        """
        사용자 ID를 기반으로 평점 데이터와 영화 정보를 함께 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID

        Returns:
            List[UserRating]: 평점 및 영화 정보 리스트
        """ 

        # TODO : 더미데이터 실제 데이터로 교체하기 (영화 상세정보 조인해서 바꾸는 방식으로 해야할듯?)
        return [
            UserRating(
                user_id=str(user_id),
                tmdb_movie_id=278,
                rating=5,
            ),
            UserRating(
                user_id=str(user_id),
                tmdb_movie_id=550,
                rating=4,
            ),
            UserRating(
                user_id=str(user_id),
                tmdb_movie_id=680,
                rating=5,
            ),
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