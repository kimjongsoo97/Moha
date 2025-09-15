package com.server.moha.wishlist.repository;

import java.time.LocalDate;
import java.time.OffsetDateTime;

public interface WishlistPageRow {
    Long getMovieId();
    String getTitle();
    String getOriginalTitle();
    String getPosterPath();
    Boolean getAdult();
    OffsetDateTime getCreatedAt();
    String[] getGenres();
    String[] getOriginCountry();// m.origin_country (text[])
    LocalDate getReleaseDate(); // m.release_date
    //Integer getMyRating();
}
