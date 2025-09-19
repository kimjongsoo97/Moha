# ai/app/apis/v1/user.py

from fastapi import APIRouter, HTTPException, Depends
from app.core.dependencies import get_user_service
from app.services.user_services import UserService
from app.schemas.user_schemas import UserChemistryRequest, UserProfileRequest, UserProfileResponse
from app.schemas.movie_schemas import MovieRecommendResponse, MovieChemistryResponse
from app.utils.logging_decorators import api_logger

router = APIRouter()

@router.post("/chemistry", response_model=MovieChemistryResponse)
@api_logger("user_chemistry", log_args=True)
async def get_user_chemistry(
    request: UserChemistryRequest,
    user_service: UserService = Depends(get_user_service)
) -> MovieChemistryResponse:
    """
    두 사용자 간의 궁합을 바탕으로 추천 영화 리스트를 반환합니다.
    
    ## Args:
        request (UserChemistryRequest): 사용자 궁합 요청 스키마
        user_service (UserService): 사용자 관련 서비스 객체

    ## Returns:
        response (MovieChemistryResponse): 추천 영화 리스트
        
    ## Raises:
        HTTPException: 궁합 분석 중 오류 발생
    """
    try:
        matching_movies = await user_service.get_matching_movies(request)
        return matching_movies
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"궁합 분석 중 오류 발생: {str(e)}")

@router.post("/info", response_model=UserProfileResponse)
@api_logger("user_profile", log_args=True)
async def update_user_profile(
    request: UserProfileRequest,
    user_service: UserService = Depends(get_user_service)
) -> UserProfileResponse:
    """
    사용자의 프로필 정보를 업데이트합니다.
    
    ## Args:
        request (UserProfileRequest): 사용자 프로필 요청 스키마
        user_service (UserService): 사용자 관련 서비스 객체
        
    ## Returns:
        response (UserProfileResponse): 사용자 프로필 응답 스키마
    ## Raises:
        HTTPException: 프로필 업데이트 중 오류 발생
    """
    try:
        new_profile = await user_service.update_user_profile(request)
        return new_profile
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"프로필 업데이트 중 오류 발생: {str(e)}")
