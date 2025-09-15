package com.server.moha.ratings.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
@Embeddable
public class UserRatingId implements Serializable {
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "tmdb_movie_id", nullable = false)
    private Long tmdbMovieId;
}
