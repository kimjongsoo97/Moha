package com.server.moha.integrations.recommendation.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ChemistryAiRequest {
    private Long userId;
    private Long partnerUserId;
    private String comment;
}
