# ai/app/repositories/movie_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.schemas.movie_schemas import MovieSimple, MovieDetail, MovieRecommendation, MovieTogetherLiked
from typing import List
import numpy as np
import logging

logger = logging.getLogger(__name__)

class MovieRepository:
    def __init__(self, db: AsyncSession):
        self.db = db
    
    async def search_similar_movies(self, user_id: int, embedding_vector: np.ndarray, top_k: int) -> List[MovieSimple]:
        """
        임베딩 벡터를 기반으로 유사한 영화를 검색합니다.
        사용자가 아직 보지 않은 영화만 추천합니다. (개인 추천용)
        """
        embedding_vector = str(embedding_vector.tolist())

        query = text("""
            SELECT
                m.movie_id,
                m.title,
                m.poster_path,
                COALESCE(w.user_id IS NOT NULL, FALSE) AS wishlisted
            FROM
                movies.movies m
            LEFT JOIN 
                app.wishlist w
                ON m.movie_id = w.movie_id
                AND w.user_id = :user_id
            LEFT JOIN
                app.user_rating r
                ON m.movie_id = r.movie_id
                AND r.user_id = :user_id
            WHERE
                m.movie_vector <=> :embedding_vector <= 0.7
                AND r.user_id IS NULL  -- 사용자가 아직 평점을 매기지 않은 영화만
            ORDER BY
                m.movie_vector <=> :embedding_vector DESC
            LIMIT :top_k;
        """)

        result = await self.db.execute(query, {"user_id": user_id, "embedding_vector": embedding_vector, "top_k": top_k})
        rows = result.fetchall()
        return [
            MovieSimple(
                movie_id=str(row.movie_id),
                movie_title=row.title,
                poster_path=row.poster_path,
                wishlisted=row.wishlisted,
                watched=False  # 개인 추천에서는 안 본 영화만 반환
            )
            for row in rows
        ]
    
    async def search_similar_movies_all(self, user_id: int, embedding_vector: np.ndarray, top_k: int) -> List[MovieSimple]:
        """
        임베딩 벡터를 기반으로 유사한 영화를 검색합니다.
        본 영화와 안 본 영화 모두 포함합니다. (궁합 추천용)
        """
        embedding_vector = str(embedding_vector.tolist())

        query = text("""
            SELECT
                m.movie_id,
                m.title,
                m.poster_path,
                COALESCE(w.user_id IS NOT NULL, FALSE) AS wishlisted,
                COALESCE(r.user_id IS NOT NULL, FALSE) AS watched
            FROM
                movies.movies m
            LEFT JOIN 
                app.wishlist w
                ON m.movie_id = w.movie_id
                AND w.user_id = :user_id
            LEFT JOIN
                app.user_rating r
                ON m.movie_id = r.movie_id
                AND r.user_id = :user_id
            WHERE
                m.movie_vector <=> :embedding_vector <= 0.7
            ORDER BY
                m.movie_vector <=> :embedding_vector DESC
            LIMIT :top_k;
        """)

        result = await self.db.execute(query, {"user_id": user_id, "embedding_vector": embedding_vector, "top_k": top_k})
        rows = result.fetchall()
        return [
            MovieSimple(
                movie_id=str(row.movie_id),
                movie_title=row.title,
                poster_path=row.poster_path,
                wishlisted=row.wishlisted,
                watched=row.watched  # 궁합 추천에서는 실제 watched 상태 반환
            )
            for row in rows
        ]
    
    async def search_similar_movies_for_intersection(self, user_id: int, embedding_vector: np.ndarray, top_k: int) -> List[MovieRecommendation]:
        """
        교집합을 위한 유사한 영화를 검색합니다.
        
        Args:
            user_id (int): 사용자 ID
            embedding_vector (np.ndarray): 임베딩 벡터
            top_k (int): 검색할 영화 개수
            
        Returns:
            List[MovieRecommendation]: 영화 정보 리스트
        """
        embedding_vector = str(embedding_vector.tolist())

        query = text("""
            SELECT
                m.movie_id,
                m.title,
                m.poster_path,
                COALESCE(w.user_id IS NOT NULL, FALSE) AS wishlisted,
                COALESCE(r.user_id IS NOT NULL, FALSE) AS watched
            FROM
                movies.movies m
            LEFT JOIN 
                app.wishlist w
                ON m.movie_id = w.movie_id
                AND w.user_id = :user_id
            LEFT JOIN
                app.user_rating r
                ON m.movie_id = r.movie_id
                AND r.user_id = :user_id
            WHERE
                m.movie_vector <=> :embedding_vector <= 0.7
            ORDER BY
                m.movie_vector <=> :embedding_vector DESC
            LIMIT :top_k;
        """)

        result = await self.db.execute(query, {"user_id": user_id, "embedding_vector": embedding_vector, "top_k": top_k})
        rows = result.fetchall()
        
        return [
            MovieRecommendation(
                movie_id=int(row.movie_id),
                title=row.title,
                poster_path=row.poster_path or "",
                wishlisted=row.wishlisted,
                watched=row.watched
            )
            for row in rows
        ]
    
    async def get_together_liked_movies(self, user_id: int, partner_user_id: int, min_rating: float = 8.0) -> List[MovieTogetherLiked]:
        """
        두 사용자가 모두 8점 이상으로 평가한 영화를 조회합니다.
        
        Args:
            user_id (int): 첫 번째 사용자 ID
            partner_user_id (int): 두 번째 사용자 ID
            min_rating (float): 최소 평점 (기본값: 8.0)
            
        Returns:
            List[MovieTogetherLiked]: 함께 본 영화 정보 리스트
        """
        logger.info(f"[repo] get_together_liked_movies start user_id={user_id}, partner_user_id={partner_user_id}, min_rating={min_rating}")
        
        query = text("""
            SELECT 
                m.movie_id,
                m.title,
                m.poster_path,
                COALESCE(w1.user_id IS NOT NULL, FALSE) AS wishlisted,
                COALESCE(r1.user_id IS NOT NULL, FALSE) AS watched
            FROM
                movies.movies m
            INNER JOIN
                app.user_rating r1 ON m.movie_id = r1.movie_id AND r1.user_id = :user_id AND r1.rating >= :min_rating
            INNER JOIN
                app.user_rating r2 ON m.movie_id = r2.movie_id AND r2.user_id = :partner_user_id AND r2.rating >= :min_rating
            LEFT JOIN
                app.wishlist w1 ON m.movie_id = w1.movie_id AND w1.user_id = :user_id
            ORDER BY
                (r1.rating + r2.rating) / 2 DESC
        """)
        
        try:
            result = await self.db.execute(query, {
                "user_id": user_id, 
                "partner_user_id": partner_user_id, 
                "min_rating": min_rating
            })
            rows = result.fetchall()
            logger.info(f"[repo] get_together_liked_movies fetched count={len(rows)}")
            
            return [
                MovieTogetherLiked(
                    movie_id=int(row.movie_id),
                    title=row.title,
                    poster_path=row.poster_path or "",
                    wishlisted=row.wishlisted,
                    watched=row.watched
                )
                for row in rows
            ]
        except Exception as e:
            logger.error(f"[repo] get_together_liked_movies failed user_id={user_id}, partner_user_id={partner_user_id}: {e}", exc_info=True)
            raise