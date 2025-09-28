package com.server.moha.wishlist.repository;

import java.time.Instant;
import java.time.LocalDate;

public interface WishlistPageRow {
    Long getMovieId();
    String getTitle();
    String getOriginalTitle();
    String getPosterPath();
    Boolean getAdult();
    Instant getCreatedAt();
    String[] getGenres();
    String[] getCountries();// m.origin_country (text[])
    LocalDate getReleaseDate(); // m.release_date
    Double getMyRating();
}
