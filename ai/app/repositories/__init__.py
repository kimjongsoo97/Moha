# ai/app/repositories/__init__.py

from .user_repo import UserRepository
from .movie_repo import MovieRepository

__all__ = ["UserRepository", "MovieRepository"]
