package com.server.moha.chemistry.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChemistryMatchResponse {
    private UserSummary me;
    private UserSummary partner;
    private Metrics metrics;
    private List<MovieCard> recommendations;
    private List<MovieCard> togetherLiked;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class UserSummary {
        private String nickname;
        private String profileUrl;
        private Map<String, Double> userGenre;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class Metrics {
        private double distance;
        private String comment;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class MovieCard {
        private Long movieId;
        private String title;
        private String posterPath;
        private Boolean wishlisted;
        private Boolean watched;
    }
}
