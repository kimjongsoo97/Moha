package com.server.moha.users.controller;

import com.server.moha.common.ApiResponseDTO;
import com.server.moha.users.dto.SignupDTO;
import com.server.moha.users.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;

    @PostMapping("/signup")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponseDTO<Void> signup(@RequestBody SignupDTO req) {
        userService.signup(req);
        return ApiResponseDTO.successMessage("회원가입이 완료되었습니다.");
    }
}
