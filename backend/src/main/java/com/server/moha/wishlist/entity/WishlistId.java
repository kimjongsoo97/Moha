package com.server.moha.wishlist.entity;

import jakarta.persistence.Embeddable;
import lombok.*;
import java.io.Serializable;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
@Embeddable
public class WishlistId implements Serializable {
    private Long userId;
    private Long tmdbMovieId;
}