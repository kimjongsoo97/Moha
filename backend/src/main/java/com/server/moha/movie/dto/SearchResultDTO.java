package com.server.moha.movie.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class SearchResultDTO {
    private Long movieId;
    private String title;
    private String originalTitle;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] countries;
    private String posterPath;
    private String[] genres;

    public SearchResultDTO(Long movieId, String title, String originalTitle,
                           Boolean adult, LocalDate releaseDate, String[] countries,
                           String posterPath, String[] genres) {
        this.movieId = movieId;
        this.title = title;
        this.originalTitle = originalTitle;
        this.adult = adult;
        this.releaseDate = releaseDate;
        this.countries = countries;
        this.posterPath = posterPath;
        this.genres = genres;
    }
}
