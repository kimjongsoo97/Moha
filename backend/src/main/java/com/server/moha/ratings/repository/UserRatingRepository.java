package com.server.moha.ratings.repository;

import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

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
}
