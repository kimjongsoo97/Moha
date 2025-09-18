package com.server.moha.chemistry.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OtherProfileDTO {

    private String nickname;
    private String type;
    private String profileUrl;
    private String oneLiner;
    private List<String> hashtags;      // true만 필터된 키
    private Ratings ratings;
    private Map<String, Double> userGenre;
    private List<Item> items;           // showMyRating=true일 때만
    private int level;

    @Getter @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Ratings {
        private int total;
        private double ratingAvg;
        private List<Bucket> histogram;

        @Getter @Setter
        @NoArgsConstructor
        @AllArgsConstructor
        @Builder
        public static class Bucket {
            private double score;
            private int count;
        }
    }

    @Getter @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Item {
        private Long tmdbMovieId;
        private String title;
        private String posterPath;
    }
}
