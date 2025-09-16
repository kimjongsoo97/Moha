package com.server.moha.ratings.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class RatingResponse {
    private RatingAction action;
    private Long movieId;
    private Double rating;
}
