package com.server.moha.movie.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class MovieListDTO {
    private long movieId;
    private String title;
    private String originalTitle;
    private String overview;
    private LocalDate releaseDate;
    private String[] originCountry;
    private int runtime;
    private String director;
}
