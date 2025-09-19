# ai/app/repositories/user_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.schemas.user_schemas import UserRating, UserRatingAgg, UserProfile, UserRatingDistribution
from typing import List
import logging

logger = logging.getLogger(__name__)

class UserRepository:
    """
    사용자 데이터 관련 데이터베이스 접근을 담당하는 리포지토리 클래스
    """
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user_ratings(self, user_id: int, limit: int = 20) -> List[UserRating]:
        """
        사용자 ID를 기반으로 평점 데이터와 영화 정보를 함께 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID
            limit (int): 조회할 평점 개수
        Returns:
            List[UserRating]: 평점 및 영화 정보 리스트
        """ 
        logger.info(f"[repo] get_user_ratings start user_id={user_id}, limit={limit}")
        
        query = text("""
            SELECT 
                ur.user_id,
                ur.movie_id,
                ur.rating,
                m.title,
                COALESCE(
                    ARRAY_AGG(g.genre_name) FILTER (WHERE g.genre_name IS NOT NULL), 
                    ARRAY[]::text[]
                ) as genres
            FROM app.user_rating ur
            JOIN movies.movies m ON ur.movie_id = m.movie_id
            LEFT JOIN movies.movie_genres mg ON m.movie_id = mg.movie_id
            LEFT JOIN movies.genres g ON mg.genre_id = g.genre_id
            WHERE ur.user_id = :user_id
            GROUP BY ur.user_id, ur.movie_id, ur.rating, m.title, ur.created_at
            ORDER BY ur.created_at DESC
            LIMIT :limit
        """)
        
        try:
            result = await self.db.execute(query, {"user_id": user_id, "limit": limit})
            rows = result.fetchall()
            logger.info(f"[repo] get_user_ratings fetched count={len(rows)}")
            if rows:
                logger.debug(f"[repo] get_user_ratings sample movie_id={[row.movie_id for row in rows[:3]]}")
            
            return [
                UserRating(
                    user_id=row.user_id,
                    tmdb_movie_id=row.movie_id,
                    rating=row.rating,
                    movie_title=row.title,
                    genres=row.genres if row.genres else []
                )
                for row in rows
            ]
        except Exception as e:
            logger.error(f"[repo] get_user_ratings failed user_id={user_id}: {e}", exc_info=True)
            raise
    
    async def get_user_ratings_by_genre(self, user_id: int) -> List[UserRatingAgg]:
        """
        사용자의 장르별 평점 통계를 조회합니다.

        Args:
            user_id (int): 조회할 사용자의 ID

        Returns:
            List[UserRatingAgg]: 장르별 평균 평점과 평점 개수 리스트
        """
        logger.info(f"[repo] get_user_ratings_by_genre start user_id={user_id}")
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
            logger.info(f"[repo] get_user_ratings_by_genre fetched count={len(rows)}")
            if rows:
                logger.debug(f"[repo] top_genre={rows[0].genre_name}, avg={rows[0].avg_rating}")
            return [
                UserRatingAgg(
                    genre_name=row.genre_name,
                    avg_rating=float(row.avg_rating),
                    count=int(row.count)
                )
                for row in rows
            ]
        except Exception as e:
            logger.error(f"[repo] get_user_ratings_by_genre failed user_id={user_id}: {e}", exc_info=True)
            raise
        
    async def get_user_profile(self, user_id: int) -> UserProfile:
        """
        사용자 프로필 정보를 조회합니다.
        """
        logger.info(f"[repo] get_user_profile start user_id={user_id}")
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
                logger.warning(f"[repo] get_user_profile not found user_id={user_id}")
                raise ValueError("user_profile not found")
            logger.info(f"[repo] get_user_profile fetched one_liner_len={len(row.one_liner) if row.one_liner else 0}")
            return UserProfile(
                onboarding_type=row.onboarding_type,
                one_liner=row.one_liner,
                hashtags=row.hashtags)
        except Exception as e:
            logger.error(f"[repo] get_user_profile failed user_id={user_id}: {e}", exc_info=True)
            raise
        
    async def get_user_ratings_distribution(self, user_id: int) -> List[UserRatingDistribution]:
        """
        사용자 레이팅 분포를 조회합니다.
        """
        logger.info(f"[repo] get_user_ratings_distribution start user_id={user_id}")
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
            logger.info(f"[repo] get_user_ratings_distribution fetched buckets={len(rows)}")
            return [
                UserRatingDistribution(
                    rating=row.rating,
                    count=row.count
                )
                for row in rows
            ]
        except Exception as e:
            logger.error(f"[repo] get_user_ratings_distribution failed user_id={user_id}: {e}", exc_info=True)
            raise
    