# ai/app/core/dependencies.py

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_async_session
from app.services.user_services import UserService
from app.services.movie_services import MovieService
from app.ml_models.embedding_processor import embedding_processor

def get_embedding_processor():
    """임베딩 프로세서 의존성 주입"""
    return embedding_processor

def get_user_service(
    db: AsyncSession = Depends(get_async_session),
    processor = Depends(get_embedding_processor)
) -> UserService:
    """사용자 서비스 의존성 주입"""
    return UserService(db, processor)

def get_movie_service(
    db: AsyncSession = Depends(get_async_session),
    processor = Depends(get_embedding_processor)
) -> MovieService:
    """영화 서비스 의존성 주입"""
    return MovieService(db, processor)