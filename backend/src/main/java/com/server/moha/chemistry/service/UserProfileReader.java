package com.server.moha.chemistry.service;

import com.server.moha.chemistry.dto.ChemistryMatchResponse;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.profiles.entity.UserGenre;
import com.server.moha.profiles.repository.UserGenreRepository;
import com.server.moha.profiles.repository.UserProfileRepository;
import com.server.moha.users.entity.User;
import com.server.moha.profiles.entity.UserProfile;
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class UserProfileReader {

    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final UserGenreRepository userGenreRepository;

    /**
     * 유저 요약
     * - user 미존재: USER_NOT_FOUND
     * - 닉네임 null/공백: NICKNAME_EMPTY
     * - profileUrl: UserProfile.onboardingProfileUrl (없으면 null 허용)
     * - userGenre: trait.displayName -> score(소수 1자리 반올림)
     */
    public ChemistryMatchResponse.UserSummary readUserSummary(Long userId) {
        // 유저 필수
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        String nickname = user.getNickname();
        if (nickname == null || nickname.isBlank()) {
            throw new CustomException(ErrorCode.NICKNAME_EMPTY);
        }

        // 프로필 URL (없어도 null 허용)
        String profileUrl = userProfileRepository.findById(userId)
                .map(UserProfile::getOnboardingProfileUrl)
                .orElse(null);

        // 장르 점수: displayName -> 소수 1자리
        List<UserGenre> rows = userGenreRepository.findByUserId(userId);
        Map<String, Double> userGenre = new LinkedHashMap<>();
        for (UserGenre r : rows) {
            if (r.getTraitCode() == null || r.getScore() == null) continue;
            String label = r.getTraitCode().getDisplayName();
            double rounded = Math.round(r.getScore().doubleValue() * 10) / 10.0;
            userGenre.put(label, rounded);
        }

        return new ChemistryMatchResponse.UserSummary(nickname, profileUrl, userGenre);
    }
}
