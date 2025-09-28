package com.server.moha.recommendation.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.recommendation.dto.MeRecommendationRequest;
import com.server.moha.recommendation.dto.MeRecommendationResponse;
import com.server.moha.recommendation.dto.RecommendationLevelResponse;
import com.server.moha.recommendation.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/recommendation")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService service;

    @PostMapping("/me")
    public ResponseEntity<ApiResponseDTO<MeRecommendationResponse>> recommendForMe(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestBody MeRecommendationRequest req
    ) {
        MeRecommendationResponse body = service.recommendForMe(userId, req);
        return ResponseEntity.ok(ApiResponseDTO.success(body));
    }

    @GetMapping
    public ResponseEntity<ApiResponseDTO<RecommendationLevelResponse>> getLevel(
            @AuthenticationPrincipal(expression = "userId") Long userId
    ) {
        int level = service.getMyLevel(userId);
        return ResponseEntity.ok(ApiResponseDTO.success(new RecommendationLevelResponse(level)));
    }

}
