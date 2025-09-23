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
public class SearchResultForUserDTO {
    private Long movieId;
    private String title;
    private String originalTitle;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] countries;
    private String posterPath;
    private String[] genres;
    private Double myRating;
    private boolean wishlisted;


}
