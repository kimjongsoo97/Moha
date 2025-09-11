package com.server.moha.onboarding.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.security.AuthPrincipal;
import com.server.moha.onboarding.dto.OnboardingCreateReqDTO;
import com.server.moha.onboarding.dto.OnboardingUpdateReqDTO;
import com.server.moha.onboarding.service.OnboardingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.security.Principal;

@RestController
@RequestMapping("/api/v1/onboarding")
@RequiredArgsConstructor
public class OnboardingController {

    private final OnboardingService onboardingService;

    @PostMapping("/result/me")
    public ResponseEntity<ApiResponseDTO<Void>>createMyResult(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestBody @Valid OnboardingCreateReqDTO req
    ) {

        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED, "인증 토큰이 필요합니다.");
        }

        onboardingService.createMyResult(userId, req);


        URI location = URI.create("/v1/onboarding/result/me");
        return ResponseEntity
                .created(location)
                .body(ApiResponseDTO.successMessage("온보딩 결과 저장 완료"));
    }

    @PutMapping("/result/me")
    public ResponseEntity<ApiResponseDTO<Void>> updateMyResult(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestBody @Valid OnboardingUpdateReqDTO req
    ) {
        if (userId == null) throw new CustomException(ErrorCode.UNAUTHORIZED, "인증 토큰이 필요합니다.");
        onboardingService.updateMyResult(userId, req);
        return ResponseEntity.ok(ApiResponseDTO.successMessage("온보딩 결과 수정 완료"));
    }
}
