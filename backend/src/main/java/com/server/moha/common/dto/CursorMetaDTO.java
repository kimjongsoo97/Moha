package com.server.moha.common.dto;


import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CursorMetaDTO {
    private int size;
    private String nextCursor;
    private boolean hasNext;
}