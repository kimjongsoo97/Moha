# ai/app/models/movie_models.py

from datetime import datetime, date
from sqlalchemy import (
    Column, Integer, String, Boolean,
    ForeignKey, DateTime, Text, Date, ARRAY
)
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class MoviesMovies(Base):
    """영화 정보"""
    __tablename__ = 'movies_movies'

    tmdb_movie_id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    original_title = Column(String)
    overview = Column(Text)
    adult = Column(Boolean)
    release_date = Column(Date)
    origin_country = Column(String)
    runtime = Column(Integer)
    director = Column(String)
    vote_count = Column(Integer)
    poster_path = Column(String)
    backdrop_path = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship
    genres = relationship("MoviesMovieGenre", back_populates="movie")
    keywords = relationship("MoviesMovieKeyword", back_populates="movie")
    ratings = relationship("AppUserRating", back_populates="movie")
    wishlist = relationship("AppWishlist", back_populates="movie")

class MoviesGenres(Base):
    """영화 장르"""
    __tablename__ = 'movies_genres'

    tmdb_genre_id = Column(Integer, primary_key=True)
    genre_name = Column(String, nullable=False)
    
    # Relationship
    movies = relationship("MoviesMovieGenre", back_populates="genre")
    users = relationship("AppUserGenre", back_populates="genre")

class MoviesKeywords(Base):
    """영화 키워드"""
    __tablename__ = 'movies_keywords'
    
    tmdb_keyword_id = Column(Integer, primary_key=True)
    keyword_name = Column(String, nullable=False)
    
    # Relationship
    movies = relationship("MoviesMovieKeyword", back_populates="keyword")

class MoviesMovieGenre(Base):
    """영화-장르 매핑 테이블"""
    __tablename__ = 'movies_movie_genre'
    
    tmdb_movie_id = Column(Integer, ForeignKey('movies_movies.tmdb_movie_id'), primary_key=True)
    tmdb_genre_id = Column(Integer, ForeignKey('movies_genres.tmdb_genre_id'), primary_key=True)
    
    # Relationship
    movie = relationship("MoviesMovies", back_populates="genres")
    genre = relationship("MoviesGenres", back_populates="movies")

class MoviesMovieKeyword(Base):
    """영화-키워드 매핑 테이블"""
    __tablename__ = 'movies_movie_keyword'

    tmdb_movie_id = Column(Integer, ForeignKey('movies_movies.tmdb_movie_id'), primary_key=True)
    tmdb_keyword_id = Column(Integer, ForeignKey('movies_keywords.tmdb_keyword_id'), primary_key=True)
    count = Column(Integer)
    
    # Relationship
    movie = relationship("MoviesMovies", back_populates="keywords")
    keyword = relationship("MoviesKeywords", back_populates="movies")