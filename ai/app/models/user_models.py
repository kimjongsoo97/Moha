# ai/app/models/user_models.py

from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Boolean,
    ForeignKey, DateTime, Numeric, JSON, BigInteger, SmallInteger, Text
)
from sqlalchemy.dialects.postgresql import JSONB, ARRAY
from sqlalchemy.orm import relationship, Mapped, mapped_column
from app.core.database import Base 

class AppUserAccount(Base):
    """사용자 계정 정보 (app.user_account)"""
    __tablename__ = 'user_account'
    __table_args__ = {'schema': 'app'}

    user_id: Mapped[int] = mapped_column(Integer, primary_key=True) # SERIAL -> Integer
    email: Mapped[str] = mapped_column(String(320), unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=True)
    nickname: Mapped[str] = mapped_column(String(40), nullable=False)
    oauth_provider: Mapped[str] = mapped_column(String(48), nullable=False) # oauth_provider_type
    provider_uid: Mapped[str] = mapped_column(String(128), nullable=True)
    show_my_rating: Mapped[bool] = mapped_column(Boolean, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    deleted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    profile: Mapped["AppUserProfile"] = relationship(back_populates="user", uselist=False)
    ratings: Mapped[list["AppUserRating"]] = relationship(back_populates="user")
    genres: Mapped[list["AppUserGenre"]] = relationship(back_populates="user")
    wishlist: Mapped[list["AppWishlist"]] = relationship(back_populates="user")


class AppUserProfile(Base):
    """사용자 프로필 정보 (app.user_profile)"""
    __tablename__ = 'user_profile'
    __table_args__ = {'schema': 'app'}

    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('app.user_account.user_id'), primary_key=True
    )
    onboarding_type: Mapped[str] = mapped_column(String(255), nullable=True)
    onboarding_profile_url: Mapped[str] = mapped_column(String(255), nullable=True)
    one_liner: Mapped[str] = mapped_column(String(255), nullable=True)
    hashtags: Mapped[dict] = mapped_column(JSONB, default=dict, nullable=True)
    level: Mapped[int] = mapped_column(Integer, nullable=True)
    can_refresh: Mapped[bool] = mapped_column(Boolean, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="profile")


class AppUserGenre(Base):
    """사용자 선호 장르 (app.user_genre)"""
    __tablename__ = 'user_genre'
    __table_args__ = {'schema': 'app'}

    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('app.user_account.user_id'), nullable=False
    )
    trait_code: Mapped[str] = mapped_column(String(20), primary_key=True) # genre_trait_type
    score: Mapped[Numeric] = mapped_column(Numeric(4, 1), nullable=False) # numeric(4,1)

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="genres")


class AppUserRating(Base):
    """사용자 평점 (app.user_rating)"""
    __tablename__ = 'user_rating'
    __table_args__ = {'schema': 'app'}

    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('app.user_account.user_id'), primary_key=True
    )
    movie_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('movies.movies.movie_id'), primary_key=True
    )
    rating: Mapped[int] = mapped_column(SmallInteger, nullable=False) # smallint, rating 1-10
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="ratings")
    movie: Mapped["MoviesMovies"] = relationship(back_populates="ratings")


class AppWishlist(Base):
    """사용자 찜 목록 (app.wishlist)"""
    __tablename__ = 'wishlist'
    __table_args__ = {'schema': 'app'}

    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('app.user_account.user_id'), primary_key=True
    )
    movie_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('movies.movies.movie_id'), primary_key=True
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="wishlist")
    movie: Mapped["MoviesMovies"] = relationship(back_populates="wishlist")