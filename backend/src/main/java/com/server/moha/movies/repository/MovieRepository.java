package com.server.moha.movies.repository;

import com.server.moha.movies.entity.Movie;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

@Repository
public interface MovieRepository extends JpaRepository<Movie,Long> {

//    // 랜덤하게 뿌리기 (장르 포함)
//    // 두단계 조회
//    // 1단계: 랜덤 영화 ID만 가져오기 (빠름)
//    @Query("SELECT m.movieId FROM Movie m WHERE m.overview IS NOT NULL ORDER BY RANDOM()")
//    Page<Long> findRandomMovieIds(Pageable pageable);
//
//    // 2단계: 해당 ID들의 영화+장르 정보 가져오기
//    @Query("SELECT m FROM Movie m LEFT JOIN FETCH m.genres WHERE m.movieId IN :movieIds")
//    List<Movie> findMoviesWithGenresByIds(@Param("movieIds") List<Long> movieIds);

        // PostgreSQL 네이티브 랜덤 조회 (로그인 전용: 평가하지 않은 영화만)
        @Query(value = """
        SELECT m.*
        FROM movies.movies m
        WHERE m.overview IS NOT NULL
          AND NOT EXISTS (
            SELECT 1
            FROM app.user_rating ur
            WHERE ur.user_id = :userId
              AND ur.movie_id = m.movie_id
          )
        ORDER BY RANDOM()
        """,
                countQuery = """
        SELECT COUNT(*)
        FROM movies.movies m
        WHERE m.overview IS NOT NULL
          AND NOT EXISTS (
            SELECT 1
            FROM app.user_rating ur
            WHERE ur.user_id = :userId
              AND ur.movie_id = m.movie_id
          )
        """,
                nativeQuery = true)
        Page<Movie> findRandomUnratedMoviesForUser(@Param("userId") Long userId, Pageable pageable);


    // PostgreSQL 네이티브 랜덤 조회 (genre_cache 사용)
    @Query(value = """
        SELECT m.*
        FROM movies.movies m
        WHERE m.overview IS NOT NULL
        ORDER BY RANDOM()
        """,
            countQuery = """
        SELECT COUNT(*)
        FROM movies.movies m
        WHERE m.overview IS NOT NULL
        """,
            nativeQuery = true)
    Page<Movie> findRandomMovies(Pageable pageable);





    // 장르와 함께 영화 조회 (성능 최적화)
    // 상세보기 에서 사용
    @Query("SELECT m FROM Movie m WHERE m.movieId = :movieId")
    Optional<Movie> findByMovieId(@Param("movieId") Long movieId);


    //일일 기준 찜 많은 순으로 보기
    //기간 추가 시, 조건 추가하면 됨, wishlist애서 movieId로 수정 시 그 부분 변경필요
    // Repository
    @Query("""
           SELECT m
           FROM Movie m
           JOIN Wishlist w ON w.id.movieId = m.movieId
           WHERE w.createdAt >= :startDate
           GROUP BY m
           ORDER BY COUNT(w.id.movieId) DESC
        """)
    Page<Movie> findTopMoviesByWishlistCountWithinPeriod(
            @Param("startDate") OffsetDateTime startDate,
            Pageable pageable
    );



    //레이팅 많은 순 조회
    @Query("""
               SELECT m
               FROM Movie m
               JOIN UserRating ur ON ur.userRatingId.movieId = m.movieId
               WHERE ur.createdAt >= :startDate
               GROUP BY m
               ORDER BY COUNT(ur.userRatingId.movieId) DESC
            """)
    Page<Movie> findTopMoviesByRatingCountWithinPeriod(
            @Param("startDate") OffsetDateTime startDate,
            Pageable pageable
    );





    // PostgreSQL용 네이티브 쿼리 (genre_cache 활용)
    @Query(value = """
            SELECT m.movie_id,
                   m.title,
                   m.original_title,
                   m.adult, 
                   m.release_date,
                   m.origin_country,
                   m.poster_path,
                   m.genre_cache
            FROM movies.movies m
            WHERE LOWER(m.title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR LOWER(m.original_title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR REPLACE(LOWER(m.title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
               OR REPLACE(LOWER(m.original_title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
            ORDER BY 
                CASE 
                    WHEN LOWER(m.title) = LOWER(:searchTerm) THEN 1
                    WHEN LOWER(m.original_title) = LOWER(:searchTerm) THEN 2
                    WHEN LOWER(m.title) LIKE LOWER(CONCAT(:searchTerm, '%')) THEN 3
                    WHEN LOWER(m.original_title) LIKE LOWER(CONCAT(:searchTerm, '%')) THEN 4
                    ELSE 5
                END,
                m.title ASC
            """,
            countQuery = """
            SELECT COUNT(*)
            FROM movies.movies m
            WHERE LOWER(m.title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR LOWER(m.original_title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR REPLACE(LOWER(m.title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
               OR REPLACE(LOWER(m.original_title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
            """,
            nativeQuery = true)
    Page<Object[]> searchMoviesWithGenresNative(@Param("searchTerm") String searchTerm, Pageable pageable);


    //상세보기 기준으로 가장 비슷한 벡터값의 아이디, 제목, 포스터 가져오기
    @Query(value = """
        SELECT 
            m.movie_id,
            m.title,
            m.original_title,
            m.poster_path,
            (1.0 - (target.movie_vector <=> m.movie_vector)) as similarity_score
        FROM movies.movies m
        CROSS JOIN (
            SELECT movie_vector 
            FROM movies.movies 
            WHERE movie_id = :movieId
        ) target
        WHERE m.movie_id != :movieId 
          AND m.movie_vector IS NOT NULL
        ORDER BY target.movie_vector <=> m.movie_vector
        LIMIT 10
    """, nativeQuery = true)
    List<Object[]> findTop10SimilarMoviesNative(@Param("movieId") Long movieId);


    boolean existsByMovieId(Long movieId);

    List<Movie> findAllByMovieIdIn(Collection<Long> movieId);
}
