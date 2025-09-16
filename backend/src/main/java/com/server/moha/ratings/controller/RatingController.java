package com.server.moha.ratings.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.ratings.dto.RatingAction;
import com.server.moha.ratings.dto.RatingListCursorResponse;
import com.server.moha.ratings.dto.RatingRequest;
import com.server.moha.ratings.dto.RatingResponse;
import com.server.moha.ratings.service.RatingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/ratings")
@RequiredArgsConstructor
public class RatingController {
    private final RatingService ratingService;

    @PostMapping("/{movieId}")
    public ResponseEntity<ApiResponseDTO<RatingResponse>> rate(
            @PathVariable Long movieId,
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestBody @Valid RatingRequest req
    ) {
        RatingService.RateResult result = ratingService.rate(userId, movieId, req.getRating());

        RatingResponse res = new RatingResponse(result.action(), movieId, result.currentRating());

        ApiResponseDTO<RatingResponse> body = ApiResponseDTO.success(res);

        if(result.action() == RatingAction.CREATED) {
            return ResponseEntity.status(HttpStatus.CREATED).body(body);
        }
        return ResponseEntity.ok(body);
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponseDTO<RatingListCursorResponse>> myRatingListCursor(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String cursor
    ) {
        var res = ratingService.getMyRatings(userId, size, cursor);
        return ResponseEntity.ok(ApiResponseDTO.success(res));
    }
}
