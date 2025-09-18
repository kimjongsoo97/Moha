from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Boolean,
    ForeignKey, DateTime, Numeric, JSON, BigInteger, SmallInteger, Text
)
from sqlalchemy.dialects.postgresql import JSONB, ARRAY
from sqlalchemy.orm import relationship, Mapped, mapped_column
from app.core.database import Base
from app.models.movie_models import MoviesGenres, MoviesMovies 

class AppUserAccount(Base):
    """사용자 계정 정보 (app.user_account)"""
    __tablename__ = 'user_account'
    __table_args__ = {'schema': 'app'}

    user_id: Mapped[BigInteger] = mapped_column(BigInteger, primary_key=True) # ERD: bigserial -> BigInteger
    email: Mapped[str] = mapped_column(String(320), unique=True, nullable=False) # ERD: varchar(320)
    password_hash: Mapped[str] = mapped_column(String(255))
    nickname: Mapped[str] = mapped_column(String(40), nullable=False)
    oauth_provider: Mapped[str] = mapped_column(String(48)) # ERD: varchar(48)
    provider_uid: Mapped[str] = mapped_column(String(128))
    show_my_rating: Mapped[bool] = mapped_column(Boolean, default=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    deleted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True) # ERD: timestamptz
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False) # ERD: timestamptz
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False) # ERD: timestamptz
    level: Mapped[int] = mapped_column(Integer, default=1) # ERD: int
    can_refresh: Mapped[bool] = mapped_column(Boolean, default=False) # ERD: boolean

    # Relationship
    profile: Mapped["AppUserProfile"] = relationship(back_populates="user", uselist=False)
    ratings: Mapped[list["AppUserRating"]] = relationship(back_populates="user")
    genres: Mapped[list["AppUserGenre"]] = relationship(back_populates="user")
    wishlist: Mapped[list["AppWishlist"]] = relationship(back_populates="user")


class AppUserProfile(Base):
    """사용자 프로필 정보 (app.user_profile)"""
    __tablename__ = 'user_profile'
    __table_args__ = {'schema': 'app'}

    # ERD: user_id는 AppUserAccount의 user_id를 참조
    user_id: Mapped[BigInteger] = mapped_column(
        ForeignKey('app.user_account.user_id'), BigInteger, primary_key=True
    )
    onboarding_type: Mapped[str] = mapped_column(Text) # ERD: text
    onboarding_profile_url: Mapped[str] = mapped_column(Text) # ERD: text
    one_liner: Mapped[str] = mapped_column(Text) # ERD: text
    hashtags: Mapped[dict] = mapped_column(JSONB, nullable=True) # ERD: jsonb
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False) # ERD: timestamptz
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False) # ERD: timestamptz

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="profile")


class AppUserGenre(Base):
    """사용자 선호 장르 (app.user_genre)"""
    __tablename__ = 'user_genre'
    __table_args__ = {'schema': 'app'}

    # ERD: user_id는 AppUserAccount의 user_id를 참조
    user_id: Mapped[BigInteger] = mapped_column(
        ForeignKey('app.user_account.user_id'), BigInteger, primary_key=True
    )
    # ERD: tmdb_genre_id는 movies.genres의 tmdb_genre_id를 참조
    tmdb_genre_id: Mapped[int] = mapped_column(
        ForeignKey('movies.genres.tmdb_genre_id'), Integer, primary_key=True
    ) 
    trait_code: Mapped[str] = mapped_column(String(20)) # ERD: varchar
    score: Mapped[Numeric] = mapped_column(Numeric(4, 3)) # ERD: numeric(4,3)

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="genres")
    genre: Mapped["MoviesGenres"] = relationship(back_populates="users")


class AppUserRating(Base):
    """사용자 평점 (app.user_rating)"""
    __tablename__ = 'user_rating'
    __table_args__ = {'schema': 'app'}

    # ERD: user_id는 AppUserAccount의 user_id를 참조
    user_id: Mapped[BigInteger] = mapped_column(
        ForeignKey('app.user_account.user_id'), BigInteger, primary_key=True
    )
    # ERD: movie_id는 movies.movies의 movie_id를 참조
    movie_id: Mapped[BigInteger] = mapped_column( # ERD: movie_id
        ForeignKey('movies.movies.movie_id'), BigInteger, primary_key=True
    )
    rating: Mapped[int] = mapped_column(SmallInteger) # ERD: smallint -> SmallInteger
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False) # ERD: timestamptz
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False) # ERD: timestamptz

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="ratings")
    movie: Mapped["MoviesMovies"] = relationship(back_populates="ratings")


class AppWishlist(Base):
    """사용자 찜 목록 (app.wishlist)"""
    __tablename__ = 'wishlist'
    __table_args__ = {'schema': 'app'}

    # ERD: user_id는 AppUserAccount의 user_id를 참조
    user_id: Mapped[BigInteger] = mapped_column(
        ForeignKey('app.user_account.user_id'), BigInteger, primary_key=True
    )
    # ERD: movie_id는 movies.movies의 movie_id를 참조
    movie_id: Mapped[BigInteger] = mapped_column( # ERD: movie_id
        ForeignKey('movies.movies.movie_id'), BigInteger, primary_key=True
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False) # ERD: timestamptz

    # Relationship
    user: Mapped["AppUserAccount"] = relationship(back_populates="wishlist")
    movie: Mapped["MoviesMovies"] = relationship(back_populates="wishlist")