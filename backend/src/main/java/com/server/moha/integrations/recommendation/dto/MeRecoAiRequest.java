package com.server.moha.integrations.recommendation.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class MeRecoAiRequest {
    private Long userId;
    private String comment; // optional
}
