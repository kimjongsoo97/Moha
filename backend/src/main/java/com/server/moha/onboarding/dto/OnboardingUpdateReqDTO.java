package com.server.moha.onboarding.dto;

import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class OnboardingUpdateReqDTO {
    private String type;
    private String profileUrl;

}
