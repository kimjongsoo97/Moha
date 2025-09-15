package com.server.moha.movie.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class SimilarMovieDto {
    private Long tmdbMovieId;
    private String title;
    private String originalTitle;
    private String posterPath;
    private Double similarityScore;

    public SimilarMovieDto(Long tmdbMovieId, String title, String originalTitle,
                           String posterPath, Double similarityScore) {
        this.tmdbMovieId = tmdbMovieId;
        this.title = title;
        this.originalTitle = originalTitle;
        this.posterPath = posterPath;
        this.similarityScore = similarityScore;
    }

    // getter, setter 생략
}