package com.server.moha.profiles.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.profiles.dto.MyProfileResponse;
import com.server.moha.profiles.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/v1/profiles")
@RequiredArgsConstructor
public class ProfileController {
    private final ProfileService profileService;

    @GetMapping("/me")
    public ResponseEntity<ApiResponseDTO<MyProfileResponse>> getMyProfile(
            @AuthenticationPrincipal(expression = "userId") Long userId
    ) {
        MyProfileResponse body = profileService.getMyProfile(userId);
        return ResponseEntity.ok(ApiResponseDTO.success(body));
    }

    @PostMapping("/me/analysis")
    public ResponseEntity<ApiResponseDTO<MyProfileResponse>> createAnalysisProfile(
            @AuthenticationPrincipal(expression = "userId") Long userId
    ) {
        profileService.refreshPreferenceProfile(userId);

        MyProfileResponse updated = profileService.getMyProfile(userId);
        return ResponseEntity.ok(ApiResponseDTO.success(updated));
    }
}
