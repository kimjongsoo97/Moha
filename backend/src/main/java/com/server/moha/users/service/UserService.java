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

import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String LOCAL_PROVIDER = "LOCAL";

    @Transactional
    public void signup(SignupDTO req) {
        if(userRepository.existsByEmailAndIsActiveTrue(req.getEmail())) {
            throw new CustomException(ErrorCode.DUPLICATED_EMAIL);
        }
        if(userRepository.existsByNicknameAndIsActiveTrue(req.getNickname())) {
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

    // unique 닉네임 (임시 닉네임 발급)
    public String generateUniqueNickname() {
        // 영화 관련 단어 리스트 정의
        List<String> movieWords = Arrays.asList(
                "모하시네마","모하","moha","mohacinema"
        );

        // 랜덤으로 기본 닉네임 선택
        String base = movieWords.get(new Random().nextInt(movieWords.size()));

        String candidate = base;
        Random rnd = new Random();
        int guard = 1;
        while (userRepository.existsByNicknameAndIsActiveTrue(candidate)) {
            candidate = base + (rnd.nextInt(9000) + 1000);
            if (++guard > 20) {
                candidate = base + System.currentTimeMillis();
                break;
            }
        }
        return candidate;
    }

    @Transactional
    public void deactivateUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if(Boolean.FALSE.equals(user.getIsActive())) return;

        user.setIsActive(false);
    }


}
