# ai/app/schemas/movie_schemas.py

from pydantic import BaseModel
from typing import List

class MovieInfo(BaseModel):
    """
    추천 영화 리스트를 반환하는데 사용되는 응답 스키마입니다.
    """
    movie_id: str
    movie_title: str
    poster_path: str