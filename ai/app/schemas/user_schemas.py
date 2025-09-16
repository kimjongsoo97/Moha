# ai/app/schemas/user_schemas.py

from pydantic import BaseModel, Field
from typing import List

class UserEmbeddingVector(BaseModel):
    """
    사용자 임베딩에 대한 응답 스키마
    """
    user_embedding_vector: List[float] = Field(..., alias="userEmbeddingVector")

    class Config:
        populate_by_name = True
        
class MatchingRequest(BaseModel):
    """
    API: api/v1/user/chemystry
    사용자 궁합 요청 스키마
    """
    user_id: str = Field(..., alias="userId")
    partner_user_id: str = Field(..., alias="partnerUserId")
    
    class Config:
        populate_by_name = True
        
class UserRecommendMovieRequest(BaseModel):
    """
    API: api/v1/movie/reco/me
    사용자 영화 추천 요청 스키마
    """
    user_id: str = Field(..., alias="userId")
    comment: str
    
    class Config:
        populate_by_name = True

class UserRating(BaseModel):
    """
    사용자의 평점 및 영화 정보 스키마
    """
    user_id: str = Field(..., alias="userId")
    tmdb_movie_id: int = Field(..., alias="tmdbMovieId")
    rating: int

    class Config:
        populate_by_name = True

class UserRatingAgg(BaseModel):
    """
    사용자의 장르 별 평점 정보 스키마
    """
    genre_id: int = Field(..., alias="genreId")
    genre_name: str = Field(..., alias="genreName")
    avg_rating: float = Field(..., alias="avgRating")
    rating_count: int = Field(..., alias="ratingCount")
    
    class Config:
        populate_by_name = True