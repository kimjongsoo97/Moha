# ai/app/models/movie_models.py

from datetime import datetime, date
from sqlalchemy import (
    Column, Integer, String, Boolean, BigInteger, Text, Date, ARRAY,
    ForeignKey, DateTime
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

    movie_id: Mapped[int] = mapped_column(BigInteger, primary_key=True)
    tmdb_movie_id: Mapped[int] = mapped_column(BigInteger, unique=True, nullable=True)
    title: Mapped[str] = mapped_column(Text, nullable=False)
    original_title: Mapped[str] = mapped_column(Text, nullable=False)
    overview: Mapped[str] = mapped_column(Text, nullable=True)
    adult: Mapped[bool] = mapped_column(Boolean, nullable=False)
    release_date: Mapped[date] = mapped_column(Date, nullable=True)
    origin_country: Mapped[list[str]] = mapped_column(ARRAY(Text), nullable=True)
    runtime: Mapped[int] = mapped_column(Integer, nullable=True)
    director: Mapped[str] = mapped_column(Text, nullable=True)
    vote_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    poster_path: Mapped[str] = mapped_column(Text, nullable=True)
    backdrop_path: Mapped[str] = mapped_column(Text, nullable=True)
    keywords: Mapped[list[str]] = mapped_column(ARRAY(Text), default=list, nullable=True)
    genre_cache: Mapped[list[str]] = mapped_column(ARRAY(Text), default=list, nullable=True)
    
    status: Mapped[str] = mapped_column(String(20), default="pending", nullable=True)
    attempt_count: Mapped[int] = mapped_column(Integer, default=0, nullable=True)
    last_attempted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    
    movie_vector: Mapped[VECTOR] = mapped_column(VECTOR(256), nullable=True)
    
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    genres: Mapped[list["MoviesMovieGenres"]] = relationship(back_populates="movie")
    ratings: Mapped[list["AppUserRating"]] = relationship(back_populates="movie")
    wishlist: Mapped[list["AppWishlist"]] = relationship(back_populates="movie")


class MoviesGenres(Base):
    """영화 장르 (movies.genres)"""
    __tablename__ = 'genres'
    __table_args__ = {'schema': 'movies'}

    genre_id: Mapped[int] = mapped_column(Integer, primary_key=True)
    tmdb_genre_id: Mapped[int] = mapped_column(Integer, unique=True, nullable=True)
    genre_name: Mapped[str] = mapped_column(Text, nullable=False)
    
    # Relationship
    movies: Mapped[list["MoviesMovieGenres"]] = relationship(back_populates="genre")


class MoviesMovieGenres(Base):
    """영화-장르 매핑 테이블 (movies.movie_genres)"""
    __tablename__ = 'movie_genres'
    __table_args__ = {'schema': 'movies'}
    
    movie_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey('movies.movies.movie_id'), primary_key=True
    )
    genre_id: Mapped[int] = mapped_column(
        Integer, ForeignKey('movies.genres.genre_id'), primary_key=True
    )
    
    # Relationship
    movie: Mapped["MoviesMovies"] = relationship(back_populates="genres")
    genre: Mapped["MoviesGenres"] = relationship(back_populates="movies")
