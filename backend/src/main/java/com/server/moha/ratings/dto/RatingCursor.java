package com.server.moha.ratings.dto;


import java.time.Instant;

public record RatingCursor(Instant sortTs, Long movieId) {}