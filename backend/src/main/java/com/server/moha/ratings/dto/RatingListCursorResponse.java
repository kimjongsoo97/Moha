package com.server.moha.ratings.dto;
import com.server.moha.common.dto.CursorMetaDTO;
import lombok.*;

import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class RatingListCursorResponse {
    private List<RatingListItemDTO> content;
    private CursorMetaDTO meta;
}
