package com.server.moha.ratings.dto;

import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Getter @Builder @AllArgsConstructor
public class RatingListItemDTO {
    private Long movieId;
    private Long tmdbMovieId;
    private String title;
    private String originalTitle;
    private String posterPath;
    private boolean isAdult;
    private List<String> genres;
    private List<String> countries;
    private LocalDate releaseDate;
    private Double myRating;    // 0.5 ~ 5.0
    private Boolean wishlisted;

}
