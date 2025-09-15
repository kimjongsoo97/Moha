# ai/app/repositories/user_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.models.user_models import AppUserRating
from app.models.movie_models import MoviesMovies
from app.schemas.user_schemas import UserRating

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
        
        stmt = (
            select(
                AppUserRating.user_id,
                AppUserRating.tmdb_movie_id,
                AppUserRating.rating,
                MoviesMovies.title,
                MoviesMovies.poster_path
            )
            .join(
                MoviesMovies,
                AppUserRating.tmdb_movie_id == MoviesMovies.tmdb_movie_id
            )
            .where(AppUserRating.user_id == user_id)
        )
        
        result = await self.db.execute(stmt)
        rows = result.fetchall()

        # 결과를 UserRating 스키마 리스트로 변환
        ratings_and_movies = [
            UserRating(
                user_id=row.user_id,
                tmdb_movie_id=row.tmdb_movie_id,
                rating=row.rating,
                title=row.title, # 스키마에 없는 필드지만, 다음 로직에서 사용될 수 있어 임시로 포함
                poster_path=row.poster_path # 스키마에 없는 필드지만, 다음 로직에서 사용될 수 있어 임시로 포함
            )
            for row in rows
        ]

        return ratings_and_movies