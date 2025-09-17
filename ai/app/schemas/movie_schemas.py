# ai/app/schemas/movie_schemas.py

from pydantic import BaseModel, Field
from typing import List, Optional

class MovieSimple(BaseModel):
    """
    추천 영화 리스트를 반환하는 응답 스키마입니다.
    """
    movie_id: str = Field(..., alias="movieId")
    movie_title: str = Field(..., alias="movieTitle")
    poster_path: Optional[str] = Field(..., alias="posterPath")
    wishlisted: bool = Field(..., alias="wishlisted")

    class Config:
        populate_by_name = True

class MovieSimpleResponse(BaseModel):
    """
    추천 영화 리스트를 반환하는 응답 스키마입니다.
    """
    movie_list: List[MovieSimple] = Field(..., alias="movieList")
    
    class Config:
        populate_by_name = True

# TODO : 줄거리, 장르 등을 포함시켜야함. 현재는 MovieSimple 스키마와 동일함.
class MovieDetail(BaseModel):
    """
    추천 영화의 상세정보를 반환하는 응답 스키마입니다.
    DB에서 영화 상세정보를 조회하여 반환합니다.
    """
    movie_id: str = Field(..., alias="movieId")
    movie_title: str = Field(..., alias="movieTitle")
    poster_path: Optional[str] = Field(..., alias="posterPath")

    class Config:
        populate_by_name = True

class MovieRecommendResponse(BaseModel):
    """
    추천 영화의 상세정보와 추천 이유를 반환하는 응답 스키마입니다.
    """
    movie_list: List[MovieSimple] = Field(..., alias="movieSimple")
    comment: str = Field(..., alias="comment")
    
    class Config:
        populate_by_name = True
    
class MovieChemistryResponse(BaseModel):
    """
    추천 영화의 상세정보와 추천 이유, 거리를 반환하는 응답 스키마입니다.
    """
    movie_list: List[MovieSimple] = Field(..., alias="movieSimple")
    comment: str = Field(..., alias="comment")
    distance: float = Field(..., alias="distance")
    
    class Config:
        populate_by_name = True
