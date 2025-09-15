package com.server.moha.ratings.entity;

import com.server.moha.common.jpa.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.Check;

@Entity
@Getter
@Builder
@Table(name="user_rating", schema = "app")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Check(constraints = "rating BETWEEN 1 AND 10")
public class UserRating extends BaseTimeEntity {
    @EmbeddedId
    private UserRatingId userRatingId;

    @Column(name = "rating", nullable = false, columnDefinition = "smallint")
    private Short rating; // 저장은 1~10 정수 단위로

    public void changeRating(short newRating) {
        this.rating = newRating;
    }

    public static UserRating of(long userId, long tmdbMovieId, short rating) {
        return UserRating.builder()
                .userRatingId(new UserRatingId(userId, tmdbMovieId))
                .rating(rating)
                .build();
    }
}
