# ai/app/schemas/movie_schemas.py

from pydantic import BaseModel, Field, field_validator
from typing import List, Optional
from app.core.config import IMG_PREFIX

# ================================================ #
# Common Base Classes
# ================================================ #
class ExternalBase(BaseModel):
    model_config = {"populate_by_name": True}

class InternalBase(BaseModel):
    model_config = {"from_attributes": True}

class PosterPathMixin(ExternalBase):
    """
    영화 포스터 이미지 경로 유효성 검사 스키마
    """
    poster_path: Optional[str] = Field(None, alias="posterPath", description="영화 포스터 이미지 경로")

    @field_validator("poster_path", mode="before")
    @classmethod
    def add_img_prefix(cls, v):
        if v:
            return f"{IMG_PREFIX}{v}"
        return v

# ================================================ #
# Request Schemas
# ================================================ #



# ================================================ #
# Response Schemas
# ================================================ #
class MovieSimple(PosterPathMixin):
    """
    추천 영화 리스트를 반환하는 응답 스키마입니다.
    """
    movie_id: int = Field(..., alias="movieId", description="영화 ID")
    movie_title: str = Field(..., alias="movieTitle", description="영화 제목")
    wishlisted: bool = Field(..., alias="wishlisted", description="위시리스트 추가 여부")
    watched: bool = Field(..., alias="watched", description="시청 여부")

class MovieSimpleResponse(ExternalBase):
    """
    추천 영화 리스트를 반환하는 응답 스키마입니다.
    """
    movie_list: List[MovieSimple] = Field(..., alias="movieList", description="영화 목록")

# ================================================ #
# Internal Schemas
# ================================================ #
class MovieRecommendation(PosterPathMixin):
    """
    추천 영화의 상세정보 스키마
    """
    movie_id: int = Field(..., alias="movieId", description="영화 ID")
    title: str = Field(..., alias="title", description="영화 제목")
    wishlisted: bool = Field(..., alias="wishlisted", description="위시리스트 여부")
    watched: bool = Field(..., alias="watched", description="시청 여부")

class MovieTogetherLiked(PosterPathMixin):
    """
    함께 재미있게 본 영화의 상세정보 스키마
    """
    movie_id: int = Field(..., alias="movieId", description="영화 ID")
    title: str = Field(..., alias="title", description="영화 제목")
    wishlisted: bool = Field(..., alias="wishlisted", description="위시리스트 여부")
    watched: bool = Field(..., alias="watched", description="시청 여부")

class MovieRecommendResponse(ExternalBase):
    """
    추천 영화의 상세정보와 추천 이유를 반환하는 응답 스키마입니다.
    """
    movie_list: List[MovieSimple] = Field(..., alias="movieSimple", description="추천 영화 목록")
    comment: str = Field(..., alias="comment", description="추천 이유 코멘트")

class MovieChemistryResponse(ExternalBase):
    """
    추천 영화, 함께 재미있게 본 영화의 상세정보와 추천 이유, 거리를 반환하는 응답 스키마입니다.
    """
    recommendations: List[MovieRecommendation] = Field(..., alias="recommendations", description="추천 영화 목록")
    together_liked: List[MovieTogetherLiked] = Field(..., alias="togetherLiked", description="함께 본 영화 목록")
    comment: str = Field(..., alias="comment", description="추천 설명 코멘트")
    distance: float = Field(..., alias="distance", description="취향 간 거리 값")