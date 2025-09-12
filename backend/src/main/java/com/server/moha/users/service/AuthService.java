package com.server.moha.users.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.security.JwtUtil;
import com.server.moha.users.dto.SigninRequest;
import com.server.moha.users.dto.SigninResponse;
import com.server.moha.users.dto.SigninResultDTO;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public String generateAccessToken(User user) {
        return jwtUtil.createAccessToken(
                user.getUserId(),
                user.getEmail(),
                user.getNickname()
        );
    }

    public SigninResultDTO signin(SigninRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CREDENTIALS));

        if(user.getPasswordHash() == null || !passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        // 기한 내일 경우 inactive 해제 안내?
        if(Boolean.FALSE.equals(user.getIsActive())) {
            throw new CustomException(ErrorCode.INACTIVE_USER);
        }

        String token = generateAccessToken(user);
        SigninResponse userInfo = new SigninResponse(user.getNickname(), "프로필 타입 임시값");

        return new SigninResultDTO(userInfo, token, (int) jwtUtil.getAccessValiditySeconds());// 유저 타입으로 변경 필요
    }
}
