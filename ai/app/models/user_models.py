# ai/app/models/user_models.py

from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Boolean,
    ForeignKey, DateTime, Numeric, JSON
)
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import JSONB
from app.core.database import Base
from app.models.movie_models import MoviesGenres, MoviesMovies  # ✅ 추가

class AppUserAccount(Base):
    """사용자 계정 정보"""
    __tablename__ = 'user_account'
    __table_args__ = {'schema': 'app'}

    user_id = Column(Integer, primary_key=True)
    email = Column(String(120), unique=True, nullable=False)
    password_hash = Column(String(255))
    nickname = Column(String(40), nullable=False)
    oauth_provider = Column(String(20)) # public.oauth_provider_type
    provider_uid = Column(String(128))
    show_my_rating = Column(Boolean, default=True)
    is_active = Column(Boolean, default=True, nullable=False)
    deleted_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    profile = relationship("AppUserProfile", back_populates="user", uselist=False)
    ratings = relationship("AppUserRating", back_populates="user")
    genres = relationship("AppUserGenre", back_populates="user")
    wishlist = relationship("AppWishlist", back_populates="user")

class AppUserProfile(Base):
    """사용자 프로필 정보"""
    __tablename__ = 'user_profile'
    __table_args__ = {'schema': 'app'}

    user_id = Column(Integer, ForeignKey('app.user_account.user_id'), primary_key=True)
    onboarding_type = Column(String)
    onboarding_profile_url = Column(String)
    one_liner = Column(String)
    hashtags = Column(JSONB)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    
    # Relationship
    user = relationship("AppUserAccount", back_populates="profile")

class AppUserGenre(Base):
    """사용자 선호 장르"""
    __tablename__ = 'user_genre'
    __table_args__ = {'schema': 'app'}

    user_id = Column(Integer, ForeignKey('app.user_account.user_id'), primary_key=True)
    tmdb_genre_id = Column(Integer, ForeignKey('movies.genres.tmdb_genre_id'), primary_key=True)
    trait_code = Column(String) # public.genre_trait_type
    score = Column(Numeric(4, 3))
    
    # Relationship
    user = relationship("AppUserAccount", back_populates="genres")
    genre = relationship("MoviesGenres", back_populates="users")

class AppUserRating(Base):
    """사용자 평점"""
    __tablename__ = 'user_rating'
    __table_args__ = {'schema': 'app'}

    user_id = Column(Integer, ForeignKey('app.user_account.user_id'), primary_key=True)
    tmdb_movie_id = Column(Integer, ForeignKey('movies.movies.tmdb_movie_id'), primary_key=True)
    rating = Column(Integer) # smallint
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    
    # Relationship
    user = relationship("AppUserAccount", back_populates="ratings")
    movie = relationship("MoviesMovies", back_populates="ratings")

class AppWishlist(Base):
    """사용자 찜 목록"""
    __tablename__ = 'wishlist'
    __table_args__ = {'schema': 'app'}
    
    user_id = Column(Integer, ForeignKey('app.user_account.user_id'), primary_key=True)
    tmdb_movie_id = Column(Integer, ForeignKey('movies.movies.tmdb_movie_id'), primary_key=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationship
    user = relationship("AppUserAccount", back_populates="wishlist")
    movie = relationship("MoviesMovies", back_populates="wishlist")