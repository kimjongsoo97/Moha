# ai/app/schemas/user_schemas.py

from pydantic import BaseModel, Field, field_validator
from typing import Dict, Optional, List
from datetime import date
import numpy as np
import json


# ================================================ #
# Common Base Classes
# ================================================ #
class ExternalBase(BaseModel):
    model_config = {"populate_by_name": True}

class InternalBase(BaseModel):
    model_config = {"arbitrary_types_allowed": True, "from_attributes": True}

# ================================================ #
# Request Schemas
# ================================================ #
class UserChemistryRequest(ExternalBase):
    """
    API: api/v1/user/chemistry
    Repository: UserRepository.get_user_chemistry
    사용자 궁합 요청 스키마
    """
    user_id: int = Field(..., alias="userId")
    partner_user_id: int = Field(..., alias="partnerUserId")
    comment: str = Field(..., alias="comment")

class UserRecommendMovieRequest(ExternalBase):
    """
    API: api/v1/movie/reco/me
    Repository: UserRepository.get_user_recommend_movie
    사용자 영화 추천 요청 스키마
    """
    user_id: int = Field(..., alias="userId")
    comment: str = Field(..., alias="comment")
    
class UserProfileRequest(ExternalBase):
    """
    API: api/v1/user/info
    사용자 프로필 요청 스키마
    """
    user_id: int = Field(..., alias="userId")

# ================================================ #
# Response Schemas
# ================================================ #

class UserProfileResponse(ExternalBase):
    """
    API: api/v1/user/info
    Repository: UserRepository.get_user_profile
    사용자 프로필 응답 스키마
    """
    one_liner: str = Field(..., alias="oneLiner")
    hashtags: Dict[str, bool] = Field(..., alias="hashtags")
    genre_scores: Dict[str, float] = Field(..., alias="genreScores")

# ================================================ #
# Internal Schemas
# ================================================ #
class UserRating(InternalBase):
    """
    Repository: UserRepository.get_user_ratings
    사용자의 평점 및 영화 정보 스키마
    """
    movie_id: int = Field(...)
    rating: int = Field(...)
    title: str = Field(...)
    original_title: str = Field(...)
    keywords: List[str] = Field(default_factory=list)
    genre_cache: List[str] = Field(default_factory=list)
    director: Optional[str] = Field(None)
    release_date: Optional[date] = Field(None)
    origin_country: List[str] = Field(default_factory=list)
    runtime: Optional[int] = Field(None)
    vote_count: Optional[int] = Field(None)
    adult: bool = Field(False)
    movie_vector: np.ndarray = Field(default_factory=np.array)

    @field_validator('movie_vector', mode='before')
    @classmethod  
    def parse_movie_vector(cls, v):
        if isinstance(v, str):
            return np.array(json.loads(v))
        return v

class UserRatingAgg(InternalBase):
    """
    Repository: UserRepository.get_user_ratings_by_genre
    사용자의 장르 별 평점 정보 스키마
    """
    genre_name: str = Field(...)
    avg_rating: float = Field(...)
    count: int = Field(...)

class UserProfile(InternalBase):
    """
    Repository: UserRepository.get_user_profile
    사용자 프로필 정보 스키마
    """
    onboarding_type: Optional[str] = Field(None)
    one_liner: Optional[str] = Field(None)
    hashtags: Optional[Dict[str, bool]] = Field(default_factory=dict)

class UserRatingDistribution(InternalBase):
    """
    Repository: UserRepository.get_user_ratings_distribution
    사용자 레이팅 분포 스키마
    """
    rating: int = Field(...)
    count: int = Field(...)