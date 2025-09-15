package com.server.moha.onboarding.dto;

import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class OnboardingEntryResponse {
    // "GUEST" | "CREATE" | "UPDATE"
    private String status;
}
