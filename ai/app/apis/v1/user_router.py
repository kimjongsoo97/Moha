# ai/app/apis/v1/user.py

from fastapi import APIRouter, HTTPException, Depends
from typing import List, Dict, Any
from app.core.database import get_async_session
from app.services.user_services import UserService
from app.schemas.user_schemas import MatchingRequest
from app.schemas.movie_schemas import MovieInfo
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter()

@router.post("/chemistry", response_model=List[MovieInfo])
async def get_user_matching(
    request: MatchingRequest,
    db: AsyncSession = Depends(get_async_session)
):
    """
    두 사용자 간의 궁합을 바탕으로 추천 영화 리스트를 반환합니다.
    
    ## Args:
        request (MatchingRequest): 사용자 궁합 요청 스키마
        db (AsyncSession): 데이터베이스 세션

    ## Returns:
        movie_list (List[MovieInfo]): 추천 영화 리스트
        
    ## Raises:
        HTTPException: 궁합 분석 중 오류 발생
    """
    try:
        user_service = UserService(db)
        matching_movies = await user_service.get_matching_movies(
            request.userId, 
            request.partnerUserId
        )
        
        return matching_movies
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"궁합 분석 중 오류 발생: {str(e)}")

@router.post("/{user_id}/embedding")
async def update_user_embedding(
    user_id: int, 
    ratings_data: List[Dict[str, Any]],
    db: AsyncSession = Depends(get_async_session)
):
    """
    사용자의 평점 데이터를 기반으로 임베딩을 업데이트합니다.
    """
    try:
        user_service = UserService(db)
        success = await user_service.update_user_embedding(user_id, ratings_data)
        
        if not success:
            raise HTTPException(status_code=500, detail="임베딩 업데이트에 실패했습니다.")
            
        return {"message": "사용자 임베딩이 업데이트되었습니다."}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"임베딩 업데이트 중 오류 발생: {str(e)}")
