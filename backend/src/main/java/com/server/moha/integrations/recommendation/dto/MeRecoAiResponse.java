package com.server.moha.integrations.recommendation.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

/** FastAPI 응답 그대로 매핑 */
@Getter @Setter
public class MeRecoAiResponse {
    private List<MovieSimple> movieSimple; // 최대 20
    private String comment;

    @Getter @Setter
    public static class MovieSimple {
        private Long movieId;     // 예: "278" (문자열로 온다고 가정)
        private String movieTitle;  // 예: "쇼생크 탈출"
        private String posterPath;  // 예: "/poster1.jpg"
        private Boolean wishlisted; // 예: true
    }
}
