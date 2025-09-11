# ai/app/apis/v1/movie_router.py

from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_async_session
from app.schemas.movie_schemas import MovieSearchRequest, MovieSearchResponse
from app.services.movie_services import MovieService

router = APIRouter()

@router.post("/recommend", response_model=MovieSearchResponse)
async def get_recommend_movies(
    request: MovieSearchRequest,
    db: AsyncSession = Depends(get_async_session)
):
    """
    검색 쿼리를 기반으로 추천 영화 리스트를 반환합니다.
    """
    movie_service = MovieService(db)
    recommendations = await movie_service.get_recommend_movies(request.search_query)
    
    return recommendations
