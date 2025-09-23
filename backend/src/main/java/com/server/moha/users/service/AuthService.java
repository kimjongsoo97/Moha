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
                user.getUserId()
        );
    }

    public SigninResultDTO signin(SigninRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CREDENTIALS));

        if(user.getPasswordHash() == null || !passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        if(Boolean.FALSE.equals(user.getIsActive())) {
            throw new CustomException(ErrorCode.INACTIVE_USER);
        }

        String token = generateAccessToken(user);
        SigninResponse userInfo = new SigninResponse(user.getNickname(), user.getOauthProvider().toString());

        return new SigninResultDTO(userInfo, token, (int) jwtUtil.getAccessValiditySeconds());
    }

    public boolean isEmailAvailable(String email) {
        if (email == null || email.isBlank()) {
            return false;
        }
        String normalized = email.trim();

        boolean exists = userRepository.existsByEmailAndIsActiveTrue(normalized);
        return !exists;
    }
}
