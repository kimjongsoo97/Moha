# ai/app/schemas/user_schemas.py

from pydantic import BaseModel, Field
from typing import Dict, Optional

class UserChemistryRequest(BaseModel):
    """
    API: api/v1/user/chemistry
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
    사용자 영화 추천 요청 스키마
    """
    user_id: int = Field(..., alias="userId")
    comment: str
    
    class Config:
        populate_by_name = True

class UserRating(BaseModel):
    """
    사용자의 평점 및 영화 정보 스키마
    """
    user_id: int = Field(..., alias="userId")
    tmdb_movie_id: int = Field(..., alias="tmdbMovieId")
    rating: int
    movie_title: str = Field(..., alias="movieTitle")
    genres: list[str] = Field(default_factory=list, alias="genres")

    class Config:
        populate_by_name = True

class UserRatingAgg(BaseModel):
    """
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
    사용자 프로필 응답 스키마
    """
    one_liner: str = Field(..., alias="oneLiner")
    hashtags: Dict[str, bool] = Field(..., alias="hashtags")
    genre_scores: Dict[str, float] = Field(..., alias="genreScores")
    
    class Config:
        populate_by_name = True

class UserProfile(BaseModel):
    """
    사용자 프로필 정보 스키마
    """
    onboarding_type: Optional[str] = Field(None, alias="onboardingType")
    one_liner: Optional[str] = Field(None, alias="oneLiner")
    hashtags: Optional[Dict[str, bool]] = Field(default_factory=dict, alias="hashtags")
    
    class Config:
        populate_by_name = True
        
class UserRatingDistribution(BaseModel):
    """
    사용자 레이팅 분포 스키마
    """
    rating: float = Field(..., alias="rating")
    count: int = Field(..., alias="count")

    class Config:
        populate_by_name = True
