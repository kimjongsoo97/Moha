# ai/app/apis/v1/user.py

from fastapi import APIRouter, HTTPException, Depends
from typing import List, Dict, Any
from app.core.database import get_async_session
from app.services.user_services import UserService
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter()

@router.post("/{user_id}/embedding")
async def update_user_embedding(
    user_id: int, 
    ratings_data: List[Dict[str, Any]],
    db: AsyncSession = Depends(get_async_session)
):
    """
    사용자의 평점 데이터를 기반으로 임베딩을 업데이트합니다.
    """
    user_service = UserService(db)
    success = await user_service.update_user_embedding(user_id, ratings_data)
    
    if success:
        return {"message": "사용자 임베딩이 업데이트되었습니다."}
    else:
        raise HTTPException(status_code=500, detail="임베딩 업데이트에 실패했습니다.")