package com.server.moha.ratings.repository;

import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

public interface UserRatingRepository extends JpaRepository<UserRating, UserRatingId> {
    int countByUserRatingIdUserId(long userId);
    Optional<UserRating> findByUserRatingId(UserRatingId id);

    interface RatingHistogram {
        Short getRating();
        Long getCnt();
    }

    @Query("""
        SELECT ur.rating AS rating, count(ur) AS cnt
        FROM UserRating ur
        WHERE ur.userRatingId.userId = :userId
        GROUP BY ur.rating
        """)
    List<RatingHistogram> findHistogramByUserId(Long userId);

    @Query("""
        SELECT ur.userRatingId.movieId
        FROM UserRating ur
        WHERE ur.userRatingId.userId = :userId
          AND ur.rating IS NOT NULL
        ORDER BY ur.rating DESC, ur.updatedAt DESC
        """)
    List<Long> findTopMovieIdsByScoreThenRecent(long userId, Pageable pageable);

    @Query(value = """
            WITH genres_agg AS (
              SELECT mg.movie_id,
                     array_agg(g.genre_name ORDER BY g.genre_name) AS genres
              FROM movies.movie_genres mg
              JOIN movies.genres g ON g.genre_id = mg.genre_id
              GROUP BY mg.movie_id
            )
                SELECT
                  m.movie_id     AS movieId,
                  m.title             AS title,
                  m.original_title    AS originalTitle,
                  m.poster_path       AS posterPath,
                  m.adult             AS adult,
                  COALESCE(ga.genres, ARRAY[]::text[])        AS genres,
                  COALESCE(m.origin_country, ARRAY[]::text[]) AS countries,
                  m.release_date      AS releaseDate,
                  /* 1..10 → 0.5..5.0, double precision으로 명시 캐스팅 */
                  (ur.rating / 2.0)::double precision         AS myRating,
                  EXISTS(
                    SELECT 1 FROM app.wishlist w
                    WHERE w.user_id = :userId AND w.movie_id = m.movie_id
                  )                                           AS wishlisted,
                  GREATEST(ur.updated_at, ur.created_at)      AS sortTs
                FROM app.user_rating ur
                JOIN movies.movies m ON m.movie_id = ur.movie_id
                LEFT JOIN genres_agg ga ON ga.movie_id = m.movie_id
                WHERE ur.user_id = :userId
                  AND (
                       CAST(:cursorTs AS timestamptz) IS NULL
                    OR (GREATEST(ur.updated_at, ur.created_at) <  CAST(:cursorTs AS timestamptz))
                    OR (GREATEST(ur.updated_at, ur.created_at) =  CAST(:cursorTs AS timestamptz)
                        AND m.movie_id < CAST(:cursorId AS bigint))
                  )
                ORDER BY sortTs DESC, m.movie_id DESC
                LIMIT :size
        """, nativeQuery = true)
            List<RatingPageRow> findMyRatingsPage(
                    @Param("userId") Long userId,
                    @Param("size") int size,
                    @Param("cursorTs") OffsetDateTime cursorTs,
                    @Param("cursorId") Long cursorId
            );

        @Query("""
        SELECT ur
        FROM UserRating ur
        WHERE ur.userRatingId.userId = :userId
          AND ur.userRatingId.movieId IN :movieIds
    """)
        List<UserRating> findByUserIdAndMovieIds(@Param("userId") Long userId,
                                                 @Param("movieIds") List<Long> movieIds);

}
