package com.server.moha.ratings.repository;

import java.time.Instant;

import java.time.LocalDate;

public interface RatingPageRow {
    Long getMovieId();
    String getTitle();
    String getOriginalTitle();
    String getPosterPath();
    Boolean getAdult();
    String[] getGenres();
    String[] getCountries();
    LocalDate getReleaseDate();
    Double getMyRating();          // 0.5 ~ 5.0
    Boolean getWishlisted();
    Instant getSortTs();    // GREATEST(updated_at, created_at)
}