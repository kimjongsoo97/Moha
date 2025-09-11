package com.server.moha.users.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.onboarding.entity.UserProfile;
import com.server.moha.onboarding.repository.UserProfileRepository;
import com.server.moha.users.dto.MyInfoPatchReqDTO;
import com.server.moha.users.dto.MyInfoResDTO;
import com.server.moha.users.dto.SignupDTO;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserProfileRepository userProfileRepository;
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


    @Transactional(readOnly = true)
    public MyInfoResDTO getMyInfo(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // profile이 없으면 {}로 반환
        Map<String, Boolean> hashtags = userProfileRepository.findById(userId)
                .map(UserProfile::getHashtags)
                .orElse(Collections.emptyMap());

        return MyInfoResDTO.builder()
                .email(user.getEmail())
                .nickname(user.getNickname())
                .hashtags(hashtags)
                .showMyRating(user.getShowMyRating())
                .build();
    }


    @Transactional
    public MyInfoResDTO patchMyInfo(Long userId, MyInfoPatchReqDTO req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 1) 닉네임
        if (req.getNickname() != null) {
            String trimmed = req.getNickname().trim();
            if (trimmed.isEmpty()) throw new CustomException(ErrorCode.NICKNAME_EMPTY);
            boolean dup = userRepository.existsByNicknameAndIsActiveTrueAndUserIdNot(trimmed, userId);
            if (dup) throw new CustomException(ErrorCode.DUPLICATED_NICKNAME);
            user.setNickname(trimmed);
        }

        // 2) 공개 여부
        if (req.getShowMyRating() != null) {
            user.setShowMyRating(req.getShowMyRating());
        }

        // 3) 해시태그 (전체 교체)
        if (req.getHashtags() != null) {
            UserProfile profile = userProfileRepository.findById(userId)
                    .orElseGet(() -> UserProfile.builder()
                            .id(userId)
                            .user(user)
                            .hashtags(new HashMap<>())
                            .build());

            // 프론트가 준 스냅샷 그대로 덮어쓰기
            profile.setHashtags(new HashMap<>(req.getHashtags()));
            userProfileRepository.save(profile);
        }

        userRepository.save(user);

        // 최신 스냅샷 응답
        Map<String, Boolean> hashtags = userProfileRepository.findById(userId)
                .map(UserProfile::getHashtags)
                .orElse(Collections.emptyMap());

        return MyInfoResDTO.builder()
                .email(user.getEmail())
                .nickname(user.getNickname())
                .hashtags(hashtags)
                .showMyRating(user.getShowMyRating())
                .build();
    }

}
