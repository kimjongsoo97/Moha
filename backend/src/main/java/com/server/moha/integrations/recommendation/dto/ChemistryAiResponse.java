package com.server.moha.integrations.recommendation.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class ChemistryAiResponse {
    private List<Candidate> recommendations;
    private List<Candidate> togetherLiked;
    private String comment;
    private double distance;

    @Getter
    @Setter
    public static class Candidate {
        private Long movieId;
        private String title;
        private String posterPath;
        private Boolean wishlisted;
        private Boolean watched;
    }
}
