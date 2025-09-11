# ai/app/apis/v1/movie_router.py

from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_async_session
from app.services.movie_services import MovieService
from app.schemas.movie_schemas import MovieInfo
from app.schemas.user_schemas import UserRecommendMovieRequest
from typing import List

router = APIRouter()

@router.post("/reco/me", response_model=List[MovieInfo])
async def get_recommend_movies(
    request: UserRecommendMovieRequest,
    db: AsyncSession = Depends(get_async_session)
):
    """
    검색 코멘트를 기반으로 추천 영화 리스트를 반환합니다.
    """
    movie_service = MovieService(db)
    recommendations = await movie_service.get_recommend_movies(request)
    
    return recommendations
