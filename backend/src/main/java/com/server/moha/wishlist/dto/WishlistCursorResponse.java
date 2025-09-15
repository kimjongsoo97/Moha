// WishlistCursorResponse.java
package com.server.moha.wishlist.dto;

import com.server.moha.common.dto.CursorMetaDTO;
import lombok.*;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class WishlistCursorResponse {
    private List<WishlistItemDTO> content;
    private CursorMetaDTO meta;
}
