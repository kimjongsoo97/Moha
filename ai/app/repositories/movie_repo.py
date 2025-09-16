# ai/app/repositories/movie_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.schemas.movie_schemas import MovieSimple, MovieDetail
from typing import List
import numpy as np

class MovieRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def search_similar_movies(self, embedding_vector: np.ndarray, top_k: int) -> List[MovieSimple]:
        """
        임베딩 벡터를 기반으로 유사한 영화를 검색합니다.
        """
        embedding_vector = str(embedding_vector.tolist())

        query = text("""
            SELECT
                tmdb_movie_id,
                title,
                poster_path
            FROM
                movies.movies
            WHERE
                movie_vector <=> :embedding_vector <= 0.7
            ORDER BY
                movie_vector <=> :embedding_vector DESC
            LIMIT :top_k;
        """)

        result = await self.db.execute(query, {"embedding_vector": embedding_vector, "top_k": top_k})
        rows = result.fetchall()
        return [
            MovieSimple(
                movie_id=str(row.tmdb_movie_id),
                movie_title=row.title,
                poster_path=row.poster_path
            )
            for row in rows
        ]
