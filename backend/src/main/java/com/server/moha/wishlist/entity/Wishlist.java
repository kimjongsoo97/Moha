package com.server.moha.wishlist.entity;

import com.server.moha.common.jpa.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.*;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@Entity
@Table(name = "wishlist", schema = "app")
public class Wishlist extends BaseTimeEntity {

    @EmbeddedId
    private WishlistId id;

    public static Wishlist of(Long userId, Long tmdbMovieId) {
        return Wishlist.builder()
                .id(new WishlistId(userId, tmdbMovieId))
                .build();
    }
}
