package com.server.moha.ratings.dto;

import com.server.moha.ratings.validation.HalfStep;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class RatingRequest {
    @NotNull(message = "영화 평가 점수는 필수값입니다.")
    @DecimalMin(value = "0.5", message = "영화 평가 점수는 0.5점 이상이어야 합니다.")
    @DecimalMax(value = "5.0", message = "영화 평가 점수는 5점 이하여야 합니다.")
    @HalfStep
    private Double rating;
}
