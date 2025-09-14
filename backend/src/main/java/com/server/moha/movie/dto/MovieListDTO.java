package com.server.moha.movie.dto;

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
    private String title;
    private String originalTitle;
    private String overview;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] originCountry;
    //포스터
    private String posterPath;
}
