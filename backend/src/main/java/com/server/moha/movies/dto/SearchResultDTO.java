package com.server.moha.movies.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class SearchResultDTO {
    private Long movieId;
    private long tmdbMovieId;
    private String title;
    private String originalTitle;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] countries;
    private String posterPath;
    private String[] genres;

    public SearchResultDTO(Long movieId, long tmdbMovieId, String title, String originalTitle,
                           Boolean adult, LocalDate releaseDate, String[] countries,
                           String posterPath, String[] genres) {
        this.movieId = movieId;
        this.tmdbMovieId = tmdbMovieId;
        this.title = title;
        this.originalTitle = originalTitle;
        this.adult = adult;
        this.releaseDate = releaseDate;
        this.countries = countries;
        this.posterPath = posterPath;
        this.genres = genres;
    }
}
