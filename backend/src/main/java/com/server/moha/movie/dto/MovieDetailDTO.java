package com.server.moha.movie.dto;

import com.server.moha.movie.entity.Movie;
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
    private String title;
    private String originalTitle;
    private String overview;
    private Boolean adult;
    private LocalDate releaseDate;
    private String[] originCountry;
    private int runtime;
    private String director;
    //포스터
    private String posterPath;
    //스틸컷
    private String backdropPath;
    //장르들
    private List<GenreDTO> genres; // 이 부분 추가!
    //키워드들
    private String[] keywords;

    // 유사한 영화 목록
    private List<SimilarMovieDto> similarMovies;

}
