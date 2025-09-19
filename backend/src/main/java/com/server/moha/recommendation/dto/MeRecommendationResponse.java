package com.server.moha.recommendation.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class MeRecommendationResponse {
    private String comment;          // 분석 한마디
    private List<Content> content;   // 추천 목록 (최대 20)

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class Content {
        private Long movieId;
        private String title;
        private String posterPath;
        private Boolean wishlisted;
    }
}
