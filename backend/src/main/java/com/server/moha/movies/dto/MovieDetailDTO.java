package com.server.moha.movies.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MovieDetailDTO {
    private long movieId;
    private long tmdbMovieId;
    private String title;
    private String originalTitle;
    private String overview;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] countries;
    private Integer runtime;
    private String director;
    //포스터
    private String posterPath;
    //스틸컷
    private String backdropPath;
    //장르들
    private String[] genres;
    //키워드들
    private String[] keywords;

    // 유사한 영화 목록
    private List<SimilarMovieDto> similarMovies;

    // 로그인 유저 관련 필드 (nullable)
    private Double myRating;
    private boolean wishlisted;

}
