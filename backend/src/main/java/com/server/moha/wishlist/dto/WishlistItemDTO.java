// WishlistItemDTO.java
package com.server.moha.wishlist.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class WishlistItemDTO {
    private Long movieId;
    private String title;
    private String posterPath;
    private boolean isAdult;

    // null이면 JSON에서 생략됨
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Integer myRating;
}
