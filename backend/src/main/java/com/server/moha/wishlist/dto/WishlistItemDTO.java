package com.server.moha.wishlist.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class WishlistItemDTO {
    private Long movieId;
    private String title;
    private String originalTitle;
    private String posterPath;
    private boolean isAdult;
    private List<String> genres;
    private List<String> countries;
    private LocalDate releaseDate;

    // null이면 JSON에서 생략됨
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Integer myRating;
}
