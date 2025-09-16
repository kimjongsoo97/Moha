package com.server.moha.ratings.repository;

import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRatingRepository extends JpaRepository<UserRating, UserRatingId> {
    int countByUserRatingIdUserId(long userId);
}
