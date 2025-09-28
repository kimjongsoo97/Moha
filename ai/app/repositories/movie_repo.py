# ai/app/repositories/movie_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text, bindparam, ARRAY, TEXT
from app.schemas.movie_schemas import MovieSimple, MovieRecommendation, MovieTogetherLiked
from typing import List
import numpy as np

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
                COALESCE(r.user_id IS NOT NULL, FALSE) AS watched,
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
                m.movie_vector IS NOT NULL
                AND m.movie_vector <=> :embedding_vector <= 0.7
                AND r.user_id IS NULL  -- 사용자가 아직 평점을 매기지 않은 영화만
            ORDER BY
                m.vote_count DESC,
                m.release_date DESC NULLS LAST,
                m.movie_vector <=> :embedding_vector DESC
            LIMIT :top_k;
        """)
        
        try:  
            result = await self.db.execute(query, {"user_id": user_id, "embedding_vector": embedding_vector, "top_k": top_k})
            rows = result.mappings()
            return [MovieSimple.model_validate(row) for row in rows]  
        except Exception as e:
            raise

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
                m.movie_vector IS NOT NULL
                AND m.movie_vector <=> :embedding_vector <= 0.7
            ORDER BY
                m.movie_vector <=> :embedding_vector DESC
            LIMIT :top_k;
        """)

        try:
            result = await self.db.execute(query, {"user_id": user_id, "embedding_vector": embedding_vector, "top_k": top_k})
            rows = result.mappings()
            return [MovieRecommendation.model_validate(row) for row in rows]
        except Exception as e:
            raise
    
    async def get_together_liked_movies(self, user_id: int, partner_user_id: int, min_rating: int) -> List[MovieTogetherLiked]:
        """
        두 사용자가 모두 8점 이상으로 평가한 영화를 조회합니다.
        
        Args:
            user_id (int): 첫 번째 사용자 ID
            partner_user_id (int): 두 번째 사용자 ID
            min_rating (float): 최소 평점
            
        Returns:
            List[MovieTogetherLiked]: 함께 본 영화 정보 리스트
        """
        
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
            result = await self.db.execute(query, {"user_id": user_id, "partner_user_id": partner_user_id, "min_rating": min_rating})
            rows = result.mappings()
            return [MovieTogetherLiked.model_validate(row) for row in rows]
        except Exception as e:
            raise
          
    async def get_movies_by_ids(self, user_id: int, movie_ids: List[int]) -> List[MovieSimple]:
        """
        영화 ID 리스트를 기반으로 유사한 영화를 검색합니다.
        Args:
            user_id (int): 사용자 ID
            movie_ids (List[int]): 영화 ID 리스트
        Returns:
            List[MovieSimple]: 영화 정보 리스트
        """
        query = text("""
              SELECT 
                  m.movie_id,
                  m.title,
                  m.poster_path,
                  COALESCE(w1.user_id IS NOT NULL, FALSE) AS wishlisted,
                  COALESCE(r1.user_id IS NOT NULL, FALSE) AS watched
              FROM
                  movies.movies m
              LEFT JOIN
                  app.user_rating r1 ON m.movie_id = r1.movie_id AND r1.user_id = :user_id
              LEFT JOIN
                  app.wishlist w1 ON m.movie_id = w1.movie_id AND w1.user_id = :user_id
              WHERE
                  m.movie_id IN :movie_ids
        """)\
        .bindparams(bindparam("movie_ids", expanding=True))
        
        try:
          result = await self.db.execute(query, {"user_id": user_id, "movie_ids": movie_ids})
          rows = result.mappings()
          return [MovieSimple.model_validate(row) for row in rows]
        except Exception as e:
          raise

    async def search_movies_by_genre(self, user_id: int, genres: List[str], embedding_vector: np.ndarray, top_k: int) -> List[MovieSimple]:
        """
        장르가 일치하는 영화를 찾고, VSS로 유사도 높은 순으로 검색합니다.
        
        Args:
            user_id (int): 사용자 ID
            genres (List[str]): 장르 리스트
            embedding_vector (np.ndarray): 임베딩 벡터
            top_k (int): 검색할 영화 개수
            
        Returns:
            List[MovieSimple]: 영화 정보 리스트
        """
        embedding_vector = str(embedding_vector.tolist())

        query = text("""
            SELECT
                m.movie_id,
                m.title,
                m.poster_path,
                COALESCE(r.user_id IS NOT NULL, FALSE) AS watched,
                COALESCE(w.user_id IS NOT NULL, FALSE) AS wishlisted
            FROM movies.movies m
            LEFT JOIN app.wishlist w 
                ON m.movie_id = w.movie_id AND w.user_id = :user_id
            LEFT JOIN app.user_rating r 
                ON m.movie_id = r.movie_id AND r.user_id = :user_id
            WHERE 
                m.movie_vector IS NOT NULL
                AND m.genre_cache && ARRAY[:genres]
                AND r.user_id IS NULL
            ORDER BY m.movie_vector <=> :embedding_vector ASC
            LIMIT :top_k;
        """).bindparams(
            bindparam("genres", type_=ARRAY(TEXT))
        )
        try:
            result = await self.db.execute(query, {
                "user_id": user_id, 
                "genres": genres, 
                "embedding_vector": embedding_vector, 
                "top_k": top_k
            })
            rows = result.mappings()
            return [MovieSimple.model_validate(row) for row in rows]
        except Exception as e:
            raise