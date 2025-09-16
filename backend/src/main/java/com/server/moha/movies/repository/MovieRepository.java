package com.server.moha.movies.repository;

import com.server.moha.movies.dto.MovieListDTO;
import com.server.moha.movies.dto.TopRatedDTO;
import com.server.moha.movies.entity.Movie;
import org.apache.ibatis.annotations.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

@Repository
public interface MovieRepository extends JpaRepository<Movie,Long> {

    // 랜덤하게 뿌리기 (장르 포함)
    // 두단계 조회
    // 1단계: 랜덤 영화 ID만 가져오기 (빠름)
    @Query("SELECT m.movieId FROM Movie m WHERE m.overview IS NOT NULL ORDER BY RANDOM()")
    Page<Long> findRandomMovieIds(Pageable pageable);

    // 2단계: 해당 ID들의 영화+장르 정보 가져오기
    @Query("SELECT m FROM Movie m LEFT JOIN FETCH m.genres WHERE m.movieId IN :movieIds")
    List<Movie> findMoviesWithGenresByIds(@Param("movieIds") List<Long> movieIds);

    //로그인 시에는 ID를 FETCH 해올시, 해당 USERID 가 RATING 한 이력이 없는지 확인 후, 없는 경우에만 랜덤으로 리스트를 가져옴
    // 1단계: 유저가 평가하지 않은 랜덤 영화 ID
    @Query("""
            SELECT m.movieId
            FROM Movie m
            WHERE m.overview IS NOT NULL
              AND m.movieId NOT IN (
                SELECT r.userRatingId.movieId
                FROM UserRating r
                WHERE r.userRatingId.userId = :userId
              )
            ORDER BY RANDOM()
        """)
    Page<Long> findRandomUnratedMovieIds(@Param("userId") Long userId, Pageable pageable);



    // 장르와 함께 영화 조회 (성능 최적화)
    // 상세보기 에서 사용
    @Query("SELECT m FROM Movie m LEFT JOIN FETCH m.genres WHERE m.movieId = :movieId")
    Optional<Movie> findByMovieIdWithGenres(@Param("movieId") Long movieId);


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




// PostgreSQL용 네이티브 쿼리 (실제 테이블 구조에 맞게 수정)
    @Query(value = """
            SELECT m.tmdb_movie_id, m.title, m.original_title, m.adult, 
                   m.release_date, m.origin_country, m.poster_path,
                   STRING_AGG(g.genre_name, ', ' ORDER BY g.genre_name) as genres
            FROM movies.movies m 
            LEFT JOIN movies.movie_genres mg ON m.tmdb_movie_id = mg.tmdb_movie_id 
            LEFT JOIN movies.genres g ON mg.tmdb_genre_id = g.tmdb_genre_id
            WHERE LOWER(m.title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR LOWER(m.original_title) LIKE LOWER(CONCAT('%', :searchTerm, '%'))
               OR REPLACE(LOWER(m.title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
               OR REPLACE(LOWER(m.original_title), ' ', '') LIKE LOWER(CONCAT('%', REPLACE(:searchTerm, ' ', ''), '%'))
            GROUP BY m.tmdb_movie_id, m.title, m.original_title, m.adult, 
                     m.release_date, m.origin_country, m.poster_path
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
            SELECT COUNT(DISTINCT m.tmdb_movie_id)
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
        m.tmdb_movie_id as movie_id,
        m.title,
        m.original_title,
        m.poster_path,
        (1.0 - (target.movie_vector <=> m.movie_vector)) as similarity_score
    FROM movies.movies m
    CROSS JOIN (
        SELECT movie_vector 
        FROM movies.movies 
        WHERE tmdb_movie_id = :movieId
    ) target
    WHERE m.tmdb_movie_id != :movieId 
    AND m.movie_vector IS NOT NULL
    ORDER BY target.movie_vector <=> m.movie_vector
    LIMIT 10
    """, nativeQuery = true)
    List<Object[]> findTop10SimilarMoviesNative(@Param("movieId") Long movieId);

    boolean existsByMovieId(Long movieId);

    List<Movie> findAllByMovieIdIn(Collection<Long> movieId);
}
