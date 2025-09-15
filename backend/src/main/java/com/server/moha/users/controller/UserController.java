package com.server.moha.users.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.security.AuthPrincipal;
import com.server.moha.common.util.CookieUtil;
import com.server.moha.users.dto.ChangePasswordRequest;
import com.server.moha.users.dto.MyInfoPatchRequest;
import com.server.moha.users.dto.MyInfoResponse;
import com.server.moha.users.dto.NicknameAvailabilityResponse;
import com.server.moha.users.service.UserService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @DeleteMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deactivateMe(@AuthenticationPrincipal AuthPrincipal me,
                                           HttpServletResponse res) {
        userService.deactivateUser(me.getUserId());

        res.addHeader(HttpHeaders.SET_COOKIE,CookieUtil.expireAccessTokenCookie().toString());
    }


    @GetMapping("/me")
    public ResponseEntity<ApiResponseDTO<MyInfoResponse>> getMyInfo(
            @AuthenticationPrincipal(expression = "userId") Long userId
    ) {
        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED);
        }

        MyInfoResponse body = userService.getMyInfo(userId);
        return ResponseEntity.ok(ApiResponseDTO.success(body));
    }

    @PatchMapping("/me")
    public ResponseEntity<ApiResponseDTO<MyInfoResponse>> patchMyInfo(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestBody MyInfoPatchRequest req
    ) {
        if (userId == null) throw new CustomException(ErrorCode.UNAUTHORIZED);
        MyInfoResponse updated = userService.patchMyInfo(userId, req);
        return ResponseEntity.ok(ApiResponseDTO.success(updated));
    }

    @PutMapping("/me/password")
    public ResponseEntity<ApiResponseDTO<Void>> changePassword(
            @AuthenticationPrincipal(expression = "userId") Long userId,
            @RequestBody @Valid ChangePasswordRequest req
    ) {
        if (userId == null) throw new CustomException(ErrorCode.UNAUTHORIZED);

        userService.changePassword(userId, req);
        return ResponseEntity.ok(ApiResponseDTO.successMessage("비밀번호가 변경되었습니다."));
    }

    @GetMapping("/nickname")
    public ResponseEntity<ApiResponseDTO<NicknameAvailabilityResponse>> checkNickname(
            @RequestParam("value") String value,
            @AuthenticationPrincipal(expression = "userId") Long userId) {
        boolean available = userService.isNicknameAvailable(value,userId);
        return ResponseEntity.ok(ApiResponseDTO.success(new NicknameAvailabilityResponse(available)));
    }





}
