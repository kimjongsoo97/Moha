# ai/app/schemas/movie_schemas.py

from pydantic import BaseModel, Field, field_validator
from typing import List, Optional
from app.core.config import IMG_PREFIX

class MovieSimple(BaseModel):
    """
    추천 영화 리스트를 반환하는 응답 스키마입니다.
    """
    movie_id: str = Field(..., alias="movieId")
    movie_title: str = Field(..., alias="movieTitle")
    poster_path: Optional[str] = Field(..., alias="posterPath")
    wishlisted: bool = Field(..., alias="wishlisted")
    watched: bool = Field(..., alias="watched")

    @field_validator('poster_path', mode='before')
    @classmethod
    def add_img_prefix(cls, v):
        if v and not v.startswith('http'):
            return f"{IMG_PREFIX}{v}"
        return v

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

    @field_validator('poster_path', mode='before')
    @classmethod
    def add_img_prefix(cls, v):
        if v and not v.startswith('http'):
            return f"{IMG_PREFIX}{v}"
        return v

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
    
class MovieRecommendation(BaseModel):
    movie_id: int = Field(..., alias="movieId", description="영화 ID")
    title: str = Field(..., alias="title", description="영화 제목")
    poster_path: str = Field(..., alias="posterPath", description="포스터 경로")
    wishlisted: bool = Field(..., alias="wishlisted", description="위시리스트 여부")
    watched: bool = Field(..., alias="watched", description="시청 여부")

    @field_validator('poster_path', mode='before')
    @classmethod
    def add_img_prefix(cls, v):
        if v and not v.startswith('http'):
            return f"{IMG_PREFIX}{v}"
        return v

    class Config:
        populate_by_name = True


class MovieTogetherLiked(BaseModel):
    movie_id: int = Field(..., alias="movieId", description="영화 ID")
    title: str = Field(..., alias="title", description="영화 제목")
    poster_path: str = Field(..., alias="posterPath", description="포스터 경로")
    wishlisted: bool = Field(..., alias="wishlisted", description="위시리스트 여부")
    watched: bool = Field(..., alias="watched", description="시청 여부")

    @field_validator('poster_path', mode='before')
    @classmethod
    def add_img_prefix(cls, v):
        if v and not v.startswith('http'):
            return f"{IMG_PREFIX}{v}"
        return v

    class Config:
        populate_by_name = True


class MovieChemistryResponse(BaseModel):
    """
    추천 영화, 함께 재미있게 본 영화의 상세정보와 추천 이유, 거리를 반환하는 응답 스키마입니다.
    """
    recommendations: List[MovieRecommendation] = Field(..., alias="recommendations", description="추천 영화 목록")
    togetherLiked: List[MovieTogetherLiked] = Field(..., alias="togetherLiked", description="함께 본 영화 목록")
    comment: str = Field(..., alias="comment", description="추천 설명 코멘트")
    distance: float = Field(..., alias="distance", description="취향 간 거리 값")

    class Config:
        populate_by_name = True