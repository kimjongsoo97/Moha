package com.server.moha.profiles.dto;

import lombok.Builder;

import java.util.List;
import java.util.Map;

@Builder
public record MyProfileResponse (
    String nickname,
    String type,
    String profileUrl,
    String oneLiner,
    Map<String, Boolean> hashtags,
    boolean showMyRatings,
    Ratings ratings,
    Map<String, Double> userGenre,
    List<Item> items,
    int level,
    boolean canRefresh
) {
    @Builder
    public record Ratings(int total, List<Bucket> histogram) {
        @Builder
        public record Bucket(double score, int count) {}
    }

    @Builder
    public record Item(Long movieId, String title, String posterPath) {}
}
