# ai/app/schemas/movie_schemas.py

from pydantic import BaseModel, Field

class MovieSimple(BaseModel):
    """
    추천 영화 리스트를 반환하는 응답 스키마입니다.
    """
    movie_id: str = Field(..., alias="movieId")
    movie_title: str = Field(..., alias="movieTitle")
    poster_path: str = Field(..., alias="posterPath")

    class Config:
        populate_by_name = True