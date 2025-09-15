package com.server.moha.wishlist.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.wishlist.dto.WishlistCursorResponse;
import com.server.moha.wishlist.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/v1/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;


    // 찜 추가
    @PostMapping("/{movieId}")
    public ResponseEntity<ApiResponseDTO<Void>> like(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @PathVariable Long movieId
    ) {
        boolean created = wishlistService.add(userId, movieId);
        String msg = created ? "찜에 추가되었습니다." : "이미 찜 상태입니다.";
        return ResponseEntity.ok(ApiResponseDTO.successMessage(msg));
    }

    // 찜 해제
    @DeleteMapping("/{movieId}")
    public ResponseEntity<ApiResponseDTO<Void>> unlike(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @PathVariable Long movieId
    ) {
        wishlistService.remove(userId, movieId);
        return ResponseEntity.ok(ApiResponseDTO.successMessage("찜이 해제되었습니다."));
    }

    // 찜목록 조회
    @GetMapping("/me")
    public ResponseEntity<ApiResponseDTO<WishlistCursorResponse>> myWishlistCursor(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String cursor
    ) {
        var res = wishlistService.getMyWishlistCursor(userId, size, cursor);
        return ResponseEntity.ok(ApiResponseDTO.success(res));
    }
}
