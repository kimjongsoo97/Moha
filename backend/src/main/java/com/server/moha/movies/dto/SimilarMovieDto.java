package com.server.moha.movies.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class SimilarMovieDto {
    private Long movieId;
    private String title;
    private String originalTitle;
    private String posterPath;
    private Double similarityScore;

    public SimilarMovieDto(Long movieId, String title, String originalTitle,
                           String posterPath, Double similarityScore) {
        this.movieId = movieId;
        this.title = title;
        this.originalTitle = originalTitle;
        this.posterPath = posterPath;
        this.similarityScore = similarityScore;
    }

    // getter, setter 생략
}