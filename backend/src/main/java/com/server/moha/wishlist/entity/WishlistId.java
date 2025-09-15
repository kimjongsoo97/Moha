package com.server.moha.wishlist.entity;

import lombok.*;
import jakarta.persistence.*;
import java.io.Serializable;

@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Getter
@EqualsAndHashCode
@Embeddable
public class WishlistId implements Serializable {
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "tmdb_movie_id", nullable = false)
    private Long movieId;
}