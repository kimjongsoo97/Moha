package com.server.moha.onboarding.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class OnboardingUpdateRequest {

    @NotBlank
    private String type;

    @NotBlank
    private String profileUrl;

}
