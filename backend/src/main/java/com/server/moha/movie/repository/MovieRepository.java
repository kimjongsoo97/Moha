package com.server.moha.movie.repository;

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
}
