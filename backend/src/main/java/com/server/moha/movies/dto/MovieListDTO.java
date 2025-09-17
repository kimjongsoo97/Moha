package com.server.moha.movies.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MovieListDTO {
    private long movieId;
    private long tmdbMovieId;
    private String title;
    private String originalTitle;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] countries;
    //포스터
    private String posterPath;
    //장르
    private String[] genres;
}
