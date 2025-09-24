package com.server.moha.onboarding.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.onboarding.dto.OnboardingCreateRequest;
import com.server.moha.onboarding.dto.OnboardingEntryResponse;
import com.server.moha.onboarding.dto.OnboardingUpdateRequest;
import com.server.moha.profiles.entity.UserProfile;
import com.server.moha.profiles.repository.UserProfileRepository;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import org.springframework.transaction.annotation.Transactional;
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


    @Transactional(readOnly = true)
    public OnboardingEntryResponse getEntryStatus(Long userId) {
        if (userId == null) {
            return OnboardingEntryResponse.builder().status("GUEST").build();
        }

        return userProfileRepository.findById(userId)
                .filter(p -> p.getHashtags() != null && !p.getHashtags().isEmpty())
                .map(p -> OnboardingEntryResponse.builder().status("UPDATE").build())
                .orElseGet(() -> OnboardingEntryResponse.builder().status("CREATE").build());
    }



    @Transactional
    public void createMyResult(Long userId, OnboardingCreateRequest req) {
        // 유저 확인
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 존재 여부로 막지 말고, 있으면 불러와서 채우는 upsert 형태
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseGet(() -> UserProfile.builder().user(user).build());



        if (req.getType() != null) profile.setOnboardingType(req.getType());
        if (req.getProfileUrl() != null) profile.setOnboardingProfileUrl(req.getProfileUrl());
        if (req.getOneLiner() != null) profile.setOneLiner(req.getOneLiner());

        boolean empty = profile.getHashtags() == null || profile.getHashtags().isEmpty();
        if (empty && req.getHashtag() != null && !req.getHashtag().isEmpty()) {
            profile.setHashtags(toTrueMap(req.getHashtag()));
        }

        userProfileRepository.save(profile);
        // userProfileRepository.promoteLevelToOneIfZero(user.getUserId());
        userProfileRepository.promoteToLevel1AndEnableRefreshIfLevelZero(user.getUserId());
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
    public void updateMyResult(Long userId, OnboardingUpdateRequest req) {
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.ONBOARDING_NOT_FOUND));

        if (req.getType() != null) {
            profile.setOnboardingType(req.getType());
        }
        if (req.getProfileUrl() != null) {
            profile.setOnboardingProfileUrl(req.getProfileUrl());
        }
    }


}