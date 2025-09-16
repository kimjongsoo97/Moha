package com.server.moha.users.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.properties.LevelProperties;
import com.server.moha.ratings.repository.UserRatingRepository;
import com.server.moha.users.entity.UserProfile;
import com.server.moha.users.repository.UserProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final UserProfileRepository userProfileRepository;
    private final UserRatingRepository ratingRepository;
    private final LevelProperties props;

    @Transactional
    public void onRatingChanged(Long userId) {
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
        if(profile.getLevel() >= props.getMaxLevel()) return;
        int count = ratingRepository.countByUserRatingIdUserId(userId);
        int before = profile.getLevel();
        int cur = before;

        while(cur < props.getMaxLevel() && count >= props.required(cur + 1)) {
            cur++;
        }

        if(cur > before) {
            profile.setLevel(cur);
            profile.setCanRefresh(true);
        }
    }

    /**
     * 취향 프로필 새로고침 수행
     * */
    @Transactional
    public void refreshPreferenceProfile(Long userId) {

    }
}
