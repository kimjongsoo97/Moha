package com.server.moha.users.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.security.AuthPrincipal;
import com.server.moha.common.util.CookieUtil;
import com.server.moha.users.dto.*;
import com.server.moha.users.service.AuthService;
import com.server.moha.users.service.UserService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;
    private final AuthService authService;


    @PostMapping("/signup")
    public ResponseEntity<ApiResponseDTO<Void>> signup(@RequestBody @Valid SignupDTO req) {
        userService.signup(req);
        URI location = URI.create("/v1/users/me");
        return ResponseEntity
                .created(location)
                .body(ApiResponseDTO.successMessage("회원가입이 완료되었습니다."));
    }

    /*
    //기존 로그인 코드 개발 종료되면 이걸로 교체
     @PostMapping("/login")
    @ResponseStatus(HttpStatus.OK)
    public ApiResponseDTO<SigninResponse> signin(@RequestBody @Valid SigninRequest req,
                                                 HttpServletResponse res) {
        SigninResultDTO result = authService.signin(req);

        res.addHeader(HttpHeaders.SET_COOKIE, CookieUtil.createAccessTokenCookie(
                result.getAccessToken(),
                result.getExpiresInSec()
        ).toString());

        return ApiResponseDTO.success(result.getUserInfo());
    }

    * */


    @PostMapping("/login")
    @ResponseStatus(HttpStatus.OK)
    public ApiResponseDTO<Map<String, Object>> signin(
            @RequestBody @Valid SigninRequest req,
            HttpServletResponse res) {

        SigninResultDTO result = authService.signin(req);

        // 쿠키 세팅
        res.addHeader(HttpHeaders.SET_COOKIE, CookieUtil.createAccessTokenCookie(
                result.getAccessToken(),
                result.getExpiresInSec()
        ).toString());

        // body에 token + userInfo 같이 내려주기
        Map<String, Object> body = new HashMap<>();
        body.put("token", result.getAccessToken());
        body.put("expiresIn", result.getExpiresInSec());
        body.put("userInfo", result.getUserInfo());

        return ApiResponseDTO.success(body);
    }

    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(@AuthenticationPrincipal AuthPrincipal me, HttpServletResponse res) {
        res.addHeader(HttpHeaders.SET_COOKIE, CookieUtil.expireAccessTokenCookie().toString());
    }

    @GetMapping("/nickname")
    public ResponseEntity<ApiResponseDTO<AvailabilityResponse>> checkNickname(
            @RequestParam("value") String value) {
        boolean available = userService.isNicknameAvailable(value,null);
        return ResponseEntity.ok(ApiResponseDTO.success(new AvailabilityResponse(available)));
    }

    @GetMapping("/email")
    public ResponseEntity<ApiResponseDTO<AvailabilityResponse>> checkEmail(
            @RequestParam("value") String value) {
        boolean available = authService.isEmailAvailable(value);
        return ResponseEntity.ok(ApiResponseDTO.success(new AvailabilityResponse(available)));
    }

}
