package com.server.moha.movie.repository;

import com.server.moha.movie.dto.MovieListDTO;
import com.server.moha.movie.entity.Movie;
import org.apache.ibatis.annotations.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MovieRepository extends JpaRepository<Movie,Long> {
    @Query("SELECT m FROM Movie m ORDER BY RANDOM()")
    Page<Movie> findAllRandomly(Pageable pageable);

    // 장르와 함께 영화 조회 (성능 최적화)
    @Query("SELECT m FROM Movie m LEFT JOIN FETCH m.genres WHERE m.movieId = :movieId")
    Optional<Movie> findByMovieIdWithGenres(@Param("movieId") Long movieId);

    //일일 기준 찜 많은 순으로 보기
    //기간 추가 시, 조건 추가하면 됨, wishlist애서 movieId로 수정 시 그 부분 변경필요
    @Query("""
            SELECT new com.server.moha.movie.dto.MovieListDTO(
                m.movieId,
                m.title,
                m.originalTitle,
                m.adult,
                m.releaseDate,
                m.originCountry,
                m.posterPath
            )
            FROM Movie m 
            WHERE m.movieId IN (
                SELECT w.id.tmdbMovieId 
                FROM Wishlist w 
                GROUP BY w.id.tmdbMovieId 
                ORDER BY COUNT(w.id.tmdbMovieId) DESC
            )
            ORDER BY (
                SELECT COUNT(w2.id.tmdbMovieId) 
                FROM Wishlist w2 
                WHERE w2.id.tmdbMovieId = m.movieId
            ) DESC
            """)
    Page<MovieListDTO> findTopMoviesByWishlistCount(Pageable pageable);


    //검색(공백 해결)
    @Query("""
            SELECT m.movieId, m.title, m.originalTitle, m.adult, 
                   m.releaseDate, m.originCountry, m.posterPath
            FROM Movie m 
            WHERE LOWER(m.title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR LOWER(m.originalTitle) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR REPLACE(LOWER(m.title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
               OR REPLACE(LOWER(m.originalTitle), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
            ORDER BY 
                CASE 
                    WHEN LOWER(m.title) = LOWER(:searchTerm) THEN 1
                    WHEN LOWER(m.originalTitle) = LOWER(:searchTerm) THEN 2
                    WHEN LOWER(m.title) LIKE LOWER(CONCAT(:searchTerm, '%')) THEN 3
                    WHEN LOWER(m.originalTitle) LIKE LOWER(CONCAT(:searchTerm, '%')) THEN 4
                    ELSE 5
                END,
                m.title ASC
            """)
    Page<Object[]> searchMoviesSimple(@Param("searchTerm") String searchTerm, Pageable pageable);



}
