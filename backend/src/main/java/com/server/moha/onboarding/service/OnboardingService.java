package com.server.moha.onboarding.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.onboarding.dto.OnboardingCreateReqDTO;
import com.server.moha.onboarding.dto.OnboardingUpdateReqDTO;
import com.server.moha.onboarding.entity.UserProfile;
import com.server.moha.onboarding.repository.UserProfileRepository;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OnboardingService {
    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;


    @Transactional
    public void createMyResult(Long userId, OnboardingCreateReqDTO req) {
        // 유저 확인
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 중복 방지
        if (userProfileRepository.existsById(userId)) {
            throw new CustomException(ErrorCode.ONBOARDING_ALREADY_EXISTS);
        }

        // hashtag[] -> {"키": true}
        Map<String, Boolean> tags = toTrueMap(req.getHashtag());

        UserProfile profile = UserProfile.builder()
                .user(user) // @MapsId: PK=FK 자동 세팅
                .onboardingType(req.getType())
                .onboardingProfileUrl(req.getProfileUrl())
                .hashtags(tags)
                .build();

        userProfileRepository.save(profile);
    }

    private Map<String, Boolean> toTrueMap(List<String> list) {
        Map<String, Boolean> map = new LinkedHashMap<>();
        if (list == null) return map;
        for (String k : list) {
            if (k == null) continue;
            String key = k.trim();
            if (!key.isEmpty()) {
                map.put(key, true);
            }
        }
        return map;
    }

    @Transactional
    public void updateMyResult(Long userId, OnboardingUpdateReqDTO req) {
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.NOT_FOUND, "온보딩 결과가 존재하지 않습니다."));

        if (req.getType() != null) {
            profile.setOnboardingType(req.getType());
        }
        if (req.getProfileUrl() != null) {
            profile.setOnboardingProfileUrl(req.getProfileUrl());
        }
    }


}