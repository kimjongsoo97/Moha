package com.server.moha.ratings.repository;

import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRatingRepository extends JpaRepository<UserRating, UserRatingId> {
    int countByUserRatingIdUserId(long userId);
    Optional<UserRating> findByUserRatingId(UserRatingId id);
}
