package com.server.moha.wishlist.repository;

import com.server.moha.wishlist.entity.Wishlist;
import com.server.moha.wishlist.entity.WishlistId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.OffsetDateTime;
import java.util.List;

public interface WishlistRepository extends JpaRepository<Wishlist, WishlistId> {

    boolean existsById(WishlistId id);

    long deleteById_UserIdAndId_movieId(Long userId, Long movieId);


    @Query(value = """
    SELECT
      w.tmdb_movie_id   AS movieId,
      m.title           AS title,
      m.poster_path     AS posterPath,
      m.adult           AS adult,
      w.created_at      AS createdAt
    FROM app.wishlist w
    JOIN movies.movies m ON m.tmdb_movie_id = w.tmdb_movie_id
    WHERE w.user_id = :userId
      AND (
        (CAST(:cursorCreatedAt AS timestamptz) IS NULL AND CAST(:cursorMovieId AS bigint) IS NULL)
        OR (w.created_at, w.tmdb_movie_id) < (CAST(:cursorCreatedAt AS timestamptz), CAST(:cursorMovieId AS bigint))
      )
    ORDER BY w.created_at DESC, w.tmdb_movie_id DESC
    LIMIT :limitPlusOne
    """, nativeQuery = true)
    List<WishlistPageRow> fetchPage(
            @Param("userId") Long userId,
            @Param("cursorCreatedAt") OffsetDateTime cursorCreatedAt,
            @Param("cursorMovieId") Long cursorMovieId,
            @Param("limitPlusOne") int limitPlusOne
    );


}