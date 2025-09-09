package com.server.moha.users.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.users.dto.SignupDTO;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String LOCAL_PROVIDER = "LOCAL";

    @Transactional
    public void signup(SignupDTO req) {
        if(userRepository.existsByEmail(req.getEmail())) {
            throw new CustomException(ErrorCode.DUPLICATED_EMAIL);
        }
        if(userRepository.existsByNickname(req.getNickname())) {
            throw new CustomException(ErrorCode.DUPLICATED_NICKNAME);
        }

        User user = User.builder()
                .email(req.getEmail())
                .passwordHash(passwordEncoder.encode(req.getPassword()))
                .nickname(req.getNickname())
                .oauthProvider(LOCAL_PROVIDER)
                .build();

        try {
            userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalArgumentException("email or nickname already exists");
        }
    }
}
