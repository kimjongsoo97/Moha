# ai/app/models/movie_models.py

from datetime import datetime, date
from sqlalchemy import (
    Column, Integer, String, Boolean, BigInteger, Text, Date, ARRAY,
    ForeignKey, DateTime, BigInteger, Text
)
from sqlalchemy.orm import relationship, Mapped, mapped_column
from sqlalchemy.dialects.postgresql import JSONB
from pgvector.sqlalchemy import VECTOR
from app.core.database import Base
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.user_models import AppUserRating, AppWishlist, AppUserGenre

class MoviesMovies(Base):
    """영화 정보 (movies.movies)"""
    __tablename__ = 'movies'
    __table_args__ = {'schema': 'movies'}

    movie_id: Mapped[BigInteger] = mapped_column(BigInteger, primary_key=True) # ERD: bigserial -> movie_id
    tmdb_movie_id: Mapped[BigInteger] = mapped_column(BigInteger, unique=True, nullable=False) # ERD: bigserial -> tmdb_movie_id (unique, not null)
    title: Mapped[str] = mapped_column(Text) # ERD: text
    original_title: Mapped[str] = mapped_column(Text) # ERD: text
    overview: Mapped[str] = mapped_column(Text) # ERD: text
    adult: Mapped[bool] = mapped_column(Boolean) # ERD: boolean
    release_date: Mapped[date] = mapped_column(Date) # ERD: date
    origin_country: Mapped[list[str]] = mapped_column(ARRAY(Text)) # ERD: text[] -> ARRAY(Text)
    runtime: Mapped[int] = mapped_column(Integer) # ERD: int
    director: Mapped[str] = mapped_column(Text) # ERD: text
    vote_count: Mapped[int] = mapped_column(Integer) # ERD: int
    poster_path: Mapped[str] = mapped_column(Text) # ERD: text
    backdrop_path: Mapped[str] = mapped_column(Text) # ERD: text
    keywords: Mapped[list[str]] = mapped_column(ARRAY(Text), nullable=True) # ERD: text[]
    
    # ERD에 status, attempt_count, last_attempted_at 추가
    status: Mapped[str] = mapped_column(String(20), default="processed") # ERD: varchar(20)
    attempt_count: Mapped[int] = mapped_column(Integer, default=0) # ERD: int
    last_attempted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True) # ERD: timestamptz
    
    movie_vector: Mapped[VECTOR] = mapped_column(VECTOR(128)) # ERD: vector(128)
    
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False) # ERD: timestamptz
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False) # ERD: timestamptz

    # Relationship
    genres: Mapped[list["MoviesMovieGenre"]] = relationship(back_populates="movie")
    # keywords (매핑 테이블) 관련 ERD가 없어 주석 처리하거나, 필요하다면 추가적인 정보가 필요
    # ratings와 wishlist는 user_models에서 참조하므로 그대로 유지
    ratings: Mapped[list["AppUserRating"]] = relationship(back_populates="movie")
    wishlist: Mapped[list["AppWishlist"]] = relationship(back_populates="movie")


class MoviesGenres(Base):
    """영화 장르 (movies.genres)"""
    __tablename__ = 'genres'
    __table_args__ = {'schema': 'movies'}

    genre_id: Mapped[int] = mapped_column(Integer, primary_key=True) # ERD: serial -> genre_id
    tmdb_genre_id: Mapped[int] = mapped_column(Integer, unique=True, nullable=False) # ERD: int (not null)
    genre_name: Mapped[str] = mapped_column(Text, nullable=False) # ERD: text (not null)
    
    # Relationship
    movies: Mapped[list["MoviesMovieGenre"]] = relationship(back_populates="genre")
    users: Mapped[list["AppUserGenre"]] = relationship(back_populates="genre")


class MoviesMovieGenre(Base):
    """영화-장르 매핑 테이블 (movies.movie_genre)"""
    __tablename__ = 'movie_genre'
    __table_args__ = {'schema': 'movies'}
    
    # ERD: movie_id가 FK
    movie_id: Mapped[BigInteger] = mapped_column(
        ForeignKey('movies.movies.movie_id'), BigInteger, primary_key=True
    )
    # ERD: genre_id가 FK
    genre_id: Mapped[int] = mapped_column(
        ForeignKey('movies.genres.genre_id'), Integer, primary_key=True
    )
    
    # Relationship
    movie: Mapped["MoviesMovies"] = relationship(back_populates="genres")
    genre: Mapped["MoviesGenres"] = relationship(back_populates="movies")
