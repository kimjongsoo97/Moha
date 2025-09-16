# ai/app/apis/v1/user.py

from fastapi import APIRouter, HTTPException, Depends
from app.core.dependencies import get_user_service
from app.services.user_services import UserService
from app.schemas.user_schemas import MatchingRequest, UserProfileRequest, UserProfileResponse
from app.schemas.movie_schemas import MovieRecommendResponse

router = APIRouter()

@router.post("/chemistry", response_model=MovieRecommendResponse)
async def get_user_matching(
    request: MatchingRequest,
    user_service: UserService = Depends(get_user_service)
) -> MovieRecommendResponse:
    """
    두 사용자 간의 궁합을 바탕으로 추천 영화 리스트를 반환합니다.
    
    ## Args:
        request (MatchingRequest): 사용자 궁합 요청 스키마
        user_service (UserService): 사용자 관련 서비스 객체

    ## Returns:
        movie_list (List[MovieSimple]): 추천 영화 리스트
        
    ## Raises:
        HTTPException: 궁합 분석 중 오류 발생
    """
    try:
        matching_movies = await user_service.get_matching_movies(request)
        return matching_movies
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"궁합 분석 중 오류 발생: {str(e)}")

@router.post("/info", response_model=UserProfileResponse)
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
        UserProfileResponse: 사용자 프로필 응답 스키마
    ## Raises:
        HTTPException: 프로필 업데이트 중 오류 발생
    """
    try:
        success = await user_service.update_user_profile(request)
        
        if not success:
            raise HTTPException(status_code=500, detail="프로필 업데이트에 실패했습니다.")
            
        return {"message": "사용자 프로필이 업데이트되었습니다."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"프로필 업데이트 중 오류 발생: {str(e)}")
