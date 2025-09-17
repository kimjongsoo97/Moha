package com.server.moha.chemistry.dto;

import lombok.Builder;
import java.util.List;
import java.util.Map;

@Builder
public record OtherProfileResponse(
        String nickname,
        String type,
        String profileUrl,
        String oneLiner,
        List<String> hashtags,             // true만 필터된 키
        Ratings ratings,
        Map<String, Double> userGenre,
        List<Item> items,                  // showMyRating=true일 때만 채워서 반환
        int level
) {
    @Builder
    public record Ratings(int total, double ratingAvg, List<Bucket> histogram) {
        @Builder
        public record Bucket(double score, int count) {}
    }

    @Builder
    public record Item(Long tmdbMovieId, String title, String posterPath) {}
}
