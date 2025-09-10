package com.server.moha.users.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.security.AuthPrincipal;
import com.server.moha.users.dto.SigninReqDTO;
import com.server.moha.users.dto.SigninResDTO;
import com.server.moha.users.dto.SigninResultDTO;
import com.server.moha.users.dto.SignupDTO;
import com.server.moha.users.repository.UserRepository;
import com.server.moha.users.service.AuthService;
import com.server.moha.users.service.UserService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;
    private final AuthService authService;
    private final UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponseDTO<Void>> signup(@RequestBody @Valid SignupDTO req) {
        userService.signup(req);
        URI location = URI.create("/v1/users/me");
        return ResponseEntity
                .created(location)
                .body(ApiResponseDTO.successMessage("회원가입이 완료되었습니다."));
    }

    @PostMapping("/login")
    @ResponseStatus(HttpStatus.OK)
    public ApiResponseDTO<SigninResDTO> signin(@RequestBody @Valid SigninReqDTO req,
                                               HttpServletResponse res) {
        SigninResultDTO result = authService.signin(req);

        Cookie at = new Cookie("AT", result.getAccessToken());
        at.setHttpOnly(true);
        at.setSecure(true);
        at.setPath("/");
        at.setMaxAge(result.getExpiresInSec());
        at.setAttribute("SameSite", "Lax");
        res.addCookie(at);

        return ApiResponseDTO.success(result.getUserInfo());
    }

    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(@AuthenticationPrincipal AuthPrincipal me, HttpServletResponse res) {
        Cookie dead = new Cookie("AT", "");
        dead.setHttpOnly(true);
        dead.setSecure(true);
        dead.setPath("/");
        dead.setMaxAge(0);
        dead.setAttribute("SameSite", "Lax");
        res.addCookie(dead);
    }
}
