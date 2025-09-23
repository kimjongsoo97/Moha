package com.server.moha.wishlist.repository;

import com.server.moha.wishlist.entity.Wishlist;
import com.server.moha.wishlist.entity.WishlistId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Set;

public interface WishlistRepository extends JpaRepository<Wishlist, WishlistId> {

    boolean existsById(WishlistId id);

    long deleteById_UserIdAndId_movieId(Long userId, Long movieId);
    
    //d아이디 별로
    @Query("SELECT w.id.movieId FROM Wishlist w WHERE w.id.userId = :userId")
    Set<Long> findMovieIdsByUserId(@Param("userId") Long userId);


    @Query(value = """
        SELECT
          w.movie_id   AS movieId,
          m.title           AS title,
          m.original_title  AS originalTitle,
          m.poster_path     AS posterPath,
          m.adult           AS adult,
          w.created_at      AS createdAt,
          COALESCE(
            ARRAY_AGG(g.genre_name ORDER BY g.genre_name) FILTER (WHERE g.genre_id IS NOT NULL),
            '{}'
          )                 AS genres,
          m.origin_country  AS countries,
          m.release_date    AS releaseDate,
          MAX(ur.rating)::double precision / 2.0 AS myRating
        FROM app.wishlist w
        JOIN movies.movies m ON m.movie_id = w.movie_id
        LEFT JOIN movies.movie_genres mg ON mg.movie_id = w.movie_id
        LEFT JOIN movies.genres g ON g.genre_id = mg.genre_id
        LEFT JOIN app.user_rating ur
               ON ur.user_id = w.user_id
              AND ur.movie_id = w.movie_id
        WHERE w.user_id = :userId
          AND (
            CAST(:cursorCreatedAt AS timestamptz) IS NULL
            OR (w.created_at, w.movie_id) < (CAST(:cursorCreatedAt AS timestamptz), CAST(:cursorMovieId AS bigint))
          )
        GROUP BY
          w.movie_id,
          m.title,
          m.original_title,
          m.poster_path,
          m.adult,
          w.created_at,
          m.origin_country,
          m.release_date
        ORDER BY w.created_at DESC, w.movie_id DESC
        LIMIT :limitPlusOne
        """, nativeQuery = true)
    List<WishlistPageRow> fetchPage(
            @Param("userId") Long userId,
            @Param("cursorCreatedAt") OffsetDateTime cursorCreatedAt,
            @Param("cursorMovieId") Long cursorMovieId,
            @Param("limitPlusOne") int limitPlusOne
    );

    @Query("""
        SELECT w.id.movieId
        FROM Wishlist w
        WHERE w.id.userId = :userId
          AND w.id.movieId IN :movieIds
    """)
        Set<Long> findMovieIdsByUserIdAndMovieIds(@Param("userId") Long userId,
                                                  @Param("movieIds") List<Long> movieIds);


}