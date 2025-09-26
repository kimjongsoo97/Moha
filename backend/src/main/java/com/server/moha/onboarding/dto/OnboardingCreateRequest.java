package com.server.moha.onboarding.dto;

import com.server.moha.profiles.model.GenreTrait;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OnboardingCreateRequest {

    @NotBlank
    private String type;          // "A1" 등

    @NotBlank
    private String profileUrl;    // 이미지 URL

    private List<String> hashtag; // ["액션","스릴러", ...]  // null/빈 배열 허용

    @NotBlank
    private String oneLiner;

    private List<GenreTrait> userGenre;

}
