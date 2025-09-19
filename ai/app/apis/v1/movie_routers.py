# ai/app/apis/v1/movie_router.py

from fastapi import APIRouter, HTTPException, Depends
from app.core.dependencies import get_movie_service
from app.services.movie_services import MovieService
from app.schemas.movie_schemas import MovieRecommendResponse
from app.schemas.user_schemas import UserRecommendMovieRequest
from app.utils.logging_decorators import api_logger

router = APIRouter()

@router.post("/reco/me", response_model=MovieRecommendResponse)
@api_logger("movie_recommend", log_args=True)
async def get_recommend_movies(
    request: UserRecommendMovieRequest,
    movie_service: MovieService = Depends(get_movie_service)
) -> MovieRecommendResponse:
    """
    검색 코멘트를 기반으로 추천 영화 리스트를 반환합니다.
    
    ## Args:
        request (UserRecommendMovieRequest): 사용자 영화 추천 요청 스키마
        movie_service (MovieService): 영화 관련 서비스 객체
        
    ## Returns:
        recommendations (MovieRecommendResponse): 추천 영화 리스트
        
    ## Raises:
        HTTPException: 추천 영화 검색 중 오류 발생
    """
    try:
        recommendations = await movie_service.get_recommend_movies(request)
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"추천 영화 검색 중 오류 발생: {str(e)}")