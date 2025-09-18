package com.server.moha.chemistry.controller;

import com.server.moha.chemistry.dto.ChemistryMatchRequest;
import com.server.moha.chemistry.dto.ChemistryMatchResponse;
import com.server.moha.chemistry.dto.ChemistryPreviewResponse;
import com.server.moha.chemistry.dto.OtherProfileResponse;
import com.server.moha.chemistry.service.ChemistryService;
import com.server.moha.common.dto.ApiResponseDTO;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/chemistry")
@RequiredArgsConstructor
public class ChemistryController {

    private final ChemistryService chemistryService;

    @GetMapping("/search")
    public ResponseEntity<ApiResponseDTO<ChemistryPreviewResponse>> searchByEmail(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestParam("email") @NotBlank @Email String email
    ) {
        ChemistryPreviewResponse result = chemistryService.previewByEmail(userId, email);
        return ResponseEntity.ok(ApiResponseDTO.success(result));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponseDTO<OtherProfileResponse>> getOtherProfile(
            @AuthenticationPrincipal(expression = "userId") Long me,
            @RequestParam("email") @NotBlank @Email String email
    ) {
        OtherProfileResponse body = chemistryService.getOtherProfile(me, email);
        return ResponseEntity.ok(ApiResponseDTO.success(body));
    }

    // 궁합보기
    @PostMapping("/match")
    public ApiResponseDTO<ChemistryMatchResponse> match(
            @AuthenticationPrincipal(expression = "userId") Long me,
            @Valid @RequestBody ChemistryMatchRequest req
    ) {
        ChemistryMatchResponse resp = chemistryService.match(me, req.getEmail(),
                req.getComment() == null ? "" : req.getComment());
        return ApiResponseDTO.success(resp);
    }
}
