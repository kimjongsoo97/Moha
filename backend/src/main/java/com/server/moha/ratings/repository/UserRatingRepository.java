package com.server.moha.ratings.repository;


import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

import java.time.OffsetDateTime;
import java.util.List;

import java.util.Optional;

public interface UserRatingRepository extends JpaRepository<UserRating, UserRatingId> {
    int countByUserRatingIdUserId(long userId);
    Optional<UserRating> findByUserRatingId(UserRatingId id);

    @Query(value = """
WITH genres_agg AS (
  SELECT mg.tmdb_movie_id,
         array_agg(g.genre_name ORDER BY g.genre_name) AS genres
  FROM movies.movie_genres mg
  JOIN movies.genres g ON g.tmdb_genre_id = mg.tmdb_genre_id
  GROUP BY mg.tmdb_movie_id
)
SELECT
  m.tmdb_movie_id     AS movieId,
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
    WHERE w.user_id = :userId AND w.tmdb_movie_id = m.tmdb_movie_id
  )                                           AS wishlisted,
  GREATEST(ur.updated_at, ur.created_at)      AS sortTs
FROM app.user_rating ur
JOIN movies.movies m ON m.tmdb_movie_id = ur.tmdb_movie_id
LEFT JOIN genres_agg ga ON ga.tmdb_movie_id = m.tmdb_movie_id
WHERE ur.user_id = :userId
  AND (
       CAST(:cursorTs AS timestamptz) IS NULL
    OR (GREATEST(ur.updated_at, ur.created_at) <  CAST(:cursorTs AS timestamptz))
    OR (GREATEST(ur.updated_at, ur.created_at) =  CAST(:cursorTs AS timestamptz)
        AND m.tmdb_movie_id < CAST(:cursorId AS bigint))
  )
ORDER BY sortTs DESC, m.tmdb_movie_id DESC
LIMIT :size
""", nativeQuery = true)
    List<RatingPageRow> findMyRatingsPage(
            @Param("userId") Long userId,
            @Param("size") int size,
            @Param("cursorTs") OffsetDateTime cursorTs,
            @Param("cursorId") Long cursorId
    );


}
