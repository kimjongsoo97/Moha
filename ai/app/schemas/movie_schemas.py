# ai/app/schemas/movie_schemas.py

from pydantic import BaseModel
from typing import List

class MovieSearchRequest(BaseModel):
    """
    추천 영화 리스트를 반환하는데 사용되는 사용자의 요청 스키마입니다.
    """
    search_query: str

class MovieRecommendation(BaseModel):
    """
    추천 영화 리스트에 포함된 영화의 정보입니다.
    """
    movie_id: int
    title: str
    score: float
    reason: str # GPT 바탕으로 생성 이유 알려주는거?

class MovieSearchResponse(BaseModel):
    """
    추천 영화 리스트를 반환하는데 사용되는 응답 스키마입니다.
    """
    movie_list: List[MovieRecommendation]

class MovieInfo(BaseModel):
    """
    궁합 결과에 포함되는 영화 정보
    """
    poster_path: str
    movie_title: str
    movie_id: str

class MovieInfoResponse(BaseModel):
    """
    궁합 결과 영화 리스트 응답
    """
    movieList: List[MovieInfo]