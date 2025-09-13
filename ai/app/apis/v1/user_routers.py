# ai/app/apis/v1/user.py

from fastapi import APIRouter, HTTPException, Depends
from typing import List, Dict, Any
from app.core.dependencies import get_user_service
from app.services.user_services import UserService
from app.schemas.user_schemas import MatchingRequest
from app.schemas.movie_schemas import MovieSimple
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter()

@router.post("/chemistry", response_model=List[MovieSimple])
async def get_user_matching(
    request: MatchingRequest,
    user_service: UserService = Depends(get_user_service)
):
    """
    두 사용자 간의 궁합을 바탕으로 추천 영화 리스트를 반환합니다.
    
    Args:
        request (MatchingRequest): 사용자 궁합 요청 스키마
        user_service (UserService): 사용자 관련 서비스 객체

    Returns:
        movie_list (List[MovieSimple]): 추천 영화 리스트
        
    Raises:
        HTTPException: 궁합 분석 중 오류 발생
    """
    try:
        matching_movies = await user_service.get_matching_movies(request)
        return matching_movies
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"궁합 분석 중 오류 발생: {str(e)}")

@router.post("/{user_id}/embedding")
async def update_user_embedding(
    user_id: int, 
    ratings_data: List[Dict[str, Any]],
    user_service: UserService = Depends(get_user_service)
):
    """
    사용자의 평점 데이터를 기반으로 임베딩을 업데이트합니다.
    
    Args:
        user_id (int): 사용자 ID
        ratings_data (List[Dict[str, Any]]): 평점 데이터 리스트
        user_service (UserService): 사용자 관련 서비스 객체
        
    Returns:
        Dict[str, str]: 성공 메시지
        
    Raises:
        HTTPException: 임베딩 업데이트 중 오류 발생
    """
    try:
        success = await user_service.update_user_embedding(user_id, ratings_data)
        
        if not success:
            raise HTTPException(status_code=500, detail="임베딩 업데이트에 실패했습니다.")
            
        return {"message": "사용자 임베딩이 업데이트되었습니다."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"임베딩 업데이트 중 오류 발생: {str(e)}")
