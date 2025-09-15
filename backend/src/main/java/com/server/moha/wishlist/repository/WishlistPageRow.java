package com.server.moha.wishlist.repository;

import java.time.OffsetDateTime;

public interface WishlistPageRow {
    Long getMovieId();
    String getTitle();
    String getPosterPath();
    Boolean getAdult();
    OffsetDateTime getCreatedAt();
    //Integer getMyRating();
}
