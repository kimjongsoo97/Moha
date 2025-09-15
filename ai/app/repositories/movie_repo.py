# ai/app/repositories/movie_repo.py

from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.movie_schemas import MovieSimple, MovieDetail
from typing import List
import numpy as np

class MovieRepository:
    """
    영화 데이터 관련 데이터베이스 접근을 담당하는 리포지토리 클래스
    """
    def __init__(self, db: AsyncSession):
        self.db = db

    async def search_similar_movies(self, embedding: np.ndarray, top_k: int) -> List[MovieSimple]:
        """
        임베딩 벡터를 기반으로 유사한 영화를 검색합니다.
        """
        # TODO: 실제 임베딩 검색 로직 구현

        # 더미 MovieSimple 객체 리스트 생성
        dummy_movies = [
            MovieSimple(
                movie_id="278",
                movie_title="쇼생크 탈출",
                poster_path="/poster1.jpg"
            ),
            MovieSimple(
                movie_id="550",
                movie_title="파이트 클럽",
                poster_path="/poster2.jpg"
            ),
            MovieSimple(
                movie_id="680",
                movie_title="펄프 픽션",
                poster_path="/poster3.jpg"
            ),
        ]
        
        # top_k 개수만큼만 슬라이싱하여 반환
        return dummy_movies[:top_k]
      
        # MovieSimple DTO로 변환
        # return [
        #     MovieSimple(
        #         movie_id=str(movie.tmdb_movie_id),
        #         movie_title=movie.title,
        #         poster_path=movie.poster_path
        #     )
        #     for movie in movies
        # ]

    async def get_similar_movies_with_details(self, embedding: np.ndarray, top_k: int) -> List[MovieDetail]:
        """
        임베딩 벡터를 기반으로 유사한 영화를 검색합니다.
        """
        # TODO: 실제 임베딩 검색 로직 구현

        # 더미 MovieSimple 객체 리스트 생성
        dummy_movies = [
            MovieDetail(
                movie_id="278",
                movie_title="쇼생크 탈출",
                poster_path="/poster1.jpg"
            ),
            MovieDetail(
                movie_id="550",
                movie_title="파이트 클럽",
                poster_path="/poster2.jpg"
            ),
            MovieDetail(
                movie_id="680",
                movie_title="펄프 픽션",
                poster_path="/poster3.jpg"
            ),
        ]
        
        # top_k 개수만큼만 슬라이싱하여 반환
        return dummy_movies[:top_k]