# ai/app/schemas/user_schemas.py

from pydantic import BaseModel, Field
from typing import Dict, Optional
from datetime import date
import numpy as np

class UserChemistryRequest(BaseModel):
    """
    API: api/v1/user/chemistry
    Repository: UserRepository.get_user_chemistry
    사용자 궁합 요청 스키마
    """
    user_id: int = Field(..., alias="userId")
    partner_user_id: int = Field(..., alias="partnerUserId")
    comment: str = Field(..., alias="comment")
    
    class Config:
        populate_by_name = True
        
class UserRecommendMovieRequest(BaseModel):
    """
    API: api/v1/movie/reco/me
    Repository: UserRepository.get_user_recommend_movie
    사용자 영화 추천 요청 스키마
    """
    user_id: int = Field(..., alias="userId")
    comment: str
    
    class Config:
        populate_by_name = True

class UserRating(BaseModel):
    """
    Repository: UserRepository.get_user_ratings
    사용자의 평점 및 영화 정보 스키마
    """
    movie_id: int = Field(...)
    rating: int = Field(...)
    title: str = Field(...)
    original_title: str = Field(...)
    keywords: list[str] = Field(default_factory=list)
    genre_cache: list[str] = Field(default_factory=list)
    director: str = Field(...)
    release_date: Optional[date] = Field(None) 
    origin_country: list[str] = Field(default_factory=list)
    runtime: int = Field(...)
    vote_count: int = Field(...)
    adult: bool = Field(...)
    movie_vector: np.ndarray = Field(...) 
    
    # Pydantic v2 config
    model_config = {
        "arbitrary_types_allowed": True,
        "from_attributes": True, 
    }

class UserRatingAgg(BaseModel):
    """
    Repository: UserRepository.get_user_ratings_by_genre
    사용자의 장르 별 평점 정보 스키마
    """
    genre_name: str = Field(..., alias="genreName")
    avg_rating: float = Field(..., alias="avgRating")
    count: int = Field(..., alias="count")

    class Config:
        populate_by_name = True
        
class UserProfileRequest(BaseModel):
    """
    API: api/v1/user/info
    사용자 프로필 요청 스키마
    """
    user_id: int = Field(..., alias="userId")
    
    class Config:
        populate_by_name = True

class UserProfileResponse(BaseModel):
    """
    API: api/v1/user/info
    Repository: UserRepository.get_user_profile
    사용자 프로필 응답 스키마
    """
    one_liner: str = Field(..., alias="oneLiner")
    hashtags: Dict[str, bool] = Field(..., alias="hashtags")
    genre_scores: Dict[str, float] = Field(..., alias="genreScores")
    
    class Config:
        populate_by_name = True

class UserProfile(BaseModel):
    """
    Repository: UserRepository.get_user_profile
    사용자 프로필 정보 스키마
    """
    onboarding_type: Optional[str] = Field(None, alias="onboardingType")
    one_liner: Optional[str] = Field(None, alias="oneLiner")
    hashtags: Optional[Dict[str, bool]] = Field(default_factory=dict, alias="hashtags")
    
    class Config:
        populate_by_name = True
        
class UserRatingDistribution(BaseModel):
    """
    Repository: UserRepository.get_user_ratings_distribution
    사용자 레이팅 분포 스키마
    """
    rating: float = Field(..., alias="rating")
    count: int = Field(..., alias="count")

    class Config:
        populate_by_name = True
