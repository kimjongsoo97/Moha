package com.server.moha.users.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.profiles.entity.UserProfile;
import com.server.moha.profiles.repository.UserProfileRepository;
import com.server.moha.users.dto.*;
import com.server.moha.users.entity.User;
import com.server.moha.users.entity.OAuthProviderType; // ENUM import 추가
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.*;

@Log4j2
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserProfileRepository userProfileRepository;

    // String 상수를 ENUM으로 변경
    private static final OAuthProviderType LOCAL_PROVIDER = OAuthProviderType.LOCAL;

    // 닉네임 정책
    private static final int NICK_MIN_LEN = 2;
    private static final int NICK_MAX_LEN = 12;
    private static final int MIN_DIGITS = 2;
    private static final int MAX_DIGITS = 4;
    private static final int MAX_ATTEMPTS = 100;

    private static final int[] POW10 = {1, 10, 100, 1000, 10000};

    private static final List<String> NICK_PREFIXES = List.of(
            "발랄한","신중한","꼼꼼한","재치있는","솔직한","심심한",
            "느긋한","열정적인","상냥한","차분한","호기심많은","졸린"
    );
    private static final List<String> NICK_SUFFIXES = List.of(
            "시네필","영화광","팝콘마니아","감독꿈나무",
            "매표소달인","엔딩수집가","무비러버","관객","배우지망생"
    );

    @Transactional
    public void signup(SignupDTO req) {
        String nickname = req.getNickname();
        if(userRepository.existsByEmailAndIsActiveTrue(req.getEmail())) {
            throw new CustomException(ErrorCode.DUPLICATED_EMAIL);
        }
        if (!StringUtils.hasText(nickname)) {
            nickname = generateUniqueNickname();
        } else {
            if (userRepository.existsByNicknameAndIsActiveTrue(nickname)) {
                throw new CustomException(ErrorCode.DUPLICATED_NICKNAME);
            }
        }

        User user = User.builder()
                .email(req.getEmail())
                .passwordHash(passwordEncoder.encode(req.getPassword()))
                .nickname(nickname)
                .oauthProvider(LOCAL_PROVIDER) // ENUM 사용
                .build();

        try {
            userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
//            log.error("DB 입력 에러: " + e.getMessage());
            throw new IllegalArgumentException("회원가입에 실패했습니다.");
        }

        Map<String, Boolean> tags = toTrueMap(req.getHashtag());
        boolean onboarding = (req.getOnboardingType() != null && !req.getOnboardingType().isBlank())
                || (req.getProfileUrl() != null && !req.getProfileUrl().isBlank())
                || (req.getOneLiner() != null && !req.getOneLiner().isBlank())
                || (req.getHashtag() != null && !req.getHashtag().isEmpty());

        UserProfile profile = UserProfile.builder()
                .user(user) // @MapsId: PK=FK 자동 세팅
                .onboardingType(req.getOnboardingType())
                .onboardingProfileUrl(req.getProfileUrl())
                .oneLiner(req.getOneLiner())
                .hashtags(tags)
                .build();

        userProfileRepository.save(profile);

        if (onboarding) {
            userProfileRepository.promoteToLevel1AndEnableRefreshIfLevelZero(user.getUserId());
        }

    }

    private Map<String, Boolean> toTrueMap(List<String> list) {
        Map<String, Boolean> map = new LinkedHashMap<>();
        if (list == null) return map;
        for (String k : list) {
            if (k == null) continue;
            String key = k.trim();
            if (!key.isEmpty()) map.put(key, true);
        }
        return map;
    }

    // unique 닉네임 (임시 닉네임 발급)
    public String generateUniqueNickname() {

        var rnd = java.util.concurrent.ThreadLocalRandom.current();

        for (int attempts = 0; attempts < MAX_ATTEMPTS; attempts++) {
            String base = NICK_PREFIXES.get(rnd.nextInt(NICK_PREFIXES.size()))
                    + NICK_SUFFIXES.get(rnd.nextInt(NICK_SUFFIXES.size()));

            int allowedBaseLen = NICK_MAX_LEN - MIN_DIGITS;
            if(base.length() > allowedBaseLen) {
                base = base.substring(0, allowedBaseLen);
            }

            int remaining = NICK_MAX_LEN - base.length();
            int maxDigits = Math.min(MAX_DIGITS, remaining);
            int minDigits = Math.min(MIN_DIGITS, maxDigits);
            int digits = (maxDigits == minDigits)
                    ? maxDigits
                    : rnd.nextInt(minDigits, maxDigits + 1);

            int start = POW10[digits - 1];
            int endExclusive = POW10[digits];
            int n = rnd.nextInt(start, endExclusive);
            String number = String.valueOf(n);

            String candidate = base + number;

            if (!userRepository.existsByNicknameAndIsActiveTrue(candidate)) {
                return candidate;
            }
        }

        // 최종 fallback
        String ts = String.valueOf(System.currentTimeMillis());
        String tail = ts.substring(Math.max(0, ts.length() - 6));
        String fallbackBase = "모하";
        int keep = Math.min(fallbackBase.length(), Math.max(NICK_MIN_LEN, NICK_MAX_LEN - tail.length()));
        return fallbackBase.substring(0, keep)
                + tail.substring(0, Math.min(tail.length(), NICK_MAX_LEN - keep));
    }

    @Transactional
    public void deactivateUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if(Boolean.FALSE.equals(user.getIsActive())) return;

        userRepository.delete(user);
//        log.info("유저 탈퇴 완료: {}", userId);
    }


    @Transactional(readOnly = true)
    public MyInfoResponse getMyInfo(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        UserProfile profile = userProfileRepository.findById(userId).orElse(null);

        Map<String, Boolean> hashtags = (profile != null && profile.getHashtags() != null)
                ? profile.getHashtags()
                : Collections.emptyMap();

        String profileUrl = (profile != null) ? profile.getOnboardingProfileUrl() : null;

        OAuthProviderType type = user.getOauthProvider() != null ? user.getOauthProvider() : OAuthProviderType.LOCAL;


        return MyInfoResponse.builder()
                .email(user.getEmail())
                .nickname(user.getNickname())
                .profileUrl(profileUrl)              // 조회 전용
                .hashtags(hashtags)
                .showMyRating(user.getShowMyRating())
                .type(type.toString())
                .build();
    }


    @Transactional
    public MyInfoResponse patchMyInfo(Long userId, MyInfoPatchRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if (req.getNickname() != null) {
            String trimmed = req.getNickname().trim();
            if (trimmed.isEmpty()) throw new CustomException(ErrorCode.NICKNAME_EMPTY);
            boolean dup = userRepository.existsByNicknameAndIsActiveTrueAndUserIdNot(trimmed, userId);
            if (dup) throw new CustomException(ErrorCode.DUPLICATED_NICKNAME);
            user.setNickname(trimmed);
        }

        if (req.getShowMyRating() != null) {
            user.setShowMyRating(req.getShowMyRating());
        }

        UserProfile profile = userProfileRepository.findById(userId)
                .orElseGet(() -> UserProfile.builder()
                        .userId(userId)
                        .user(user)
                        .hashtags(new HashMap<>())
                        .build());

        if (req.getHashtags() != null) {
            profile.setHashtags(new HashMap<>(req.getHashtags()));
        }

        // ✔ 각각 자기 저장소로 저장
        userRepository.save(user);
        userProfileRepository.save(profile);

        Map<String, Boolean> hashtags = profile.getHashtags() != null
                ? profile.getHashtags()
                : Collections.emptyMap();
        String profileUrl = profile.getOnboardingProfileUrl();

        return MyInfoResponse.builder()
                .email(user.getEmail())
                .nickname(user.getNickname())
                .profileUrl(profileUrl) // 조회 전용
                .hashtags(hashtags)
                .showMyRating(user.getShowMyRating())
                .build();
    }



    // 비밀번호 변경
    @Transactional
    public void changePassword(Long userId, ChangePasswordRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // LOCAL 계정만 허용 - ENUM 비교로 변경
        if (user.getOauthProvider() != OAuthProviderType.LOCAL) {
            throw new CustomException(ErrorCode.NOT_LOCAL_ACCOUNT);
        }
        if (user.getPasswordHash() == null) {
            throw new CustomException(ErrorCode.NOT_LOCAL_ACCOUNT);
        }

        // 현재 비밀번호 확인
        if (!passwordEncoder.matches(req.getCurrentPassword(), user.getPasswordHash())) {
            throw new CustomException(ErrorCode.INVALID_CURRENT_PASSWORD);
        }

        // 기존 비밀번호와 동일한지 검사
        if (passwordEncoder.matches(req.getNewPassword(), user.getPasswordHash())) {
            throw new CustomException(ErrorCode.SAME_AS_OLD_PASSWORD);
        }

        // 새 비밀번호 저장
        user.setPasswordHash(passwordEncoder.encode(req.getNewPassword()));
        userRepository.save(user);
    }

    public boolean isNicknameAvailable(String newNickname, Long userId) {
        if (newNickname == null || newNickname.isBlank()) {
            return false;
        }
        String normalized = newNickname.trim();

        boolean exists;
        if (userId == null) {
            exists = userRepository.existsByNicknameAndIsActiveTrue(normalized);
        } else {
            exists = userRepository.existsByNicknameAndIsActiveTrueAndUserIdNot(normalized, userId);
        }
        return !exists;
    }


    //oauth용 유저생성
    @Transactional
    public User createOauthUserWithProfile(String email,
                                           String provider,
                                           String providerUid,
                                           OauthSignUpDTO req) {
//        log.info("▶️ OAuth 회원가입 요청: email={}, provider={}, providerUid={}", email, provider, providerUid);

        if (req != null) {
//            log.info("▶️ OnboardingType={}, profileUrl={}, oneLiner={}, hashtags={}",
//                    req.getOnboardingType(), req.getProfileUrl(), req.getOneLiner(), req.getHashtag());
        } else {
//            log.info("▶️ Onboarding 정보 없음 (req=null)");
        }

        String uniqueNickname = generateUniqueNickname();

        // String provider를 ENUM으로 변환
        OAuthProviderType oauthProviderType = parseOAuthProvider(provider);

        User user = User.builder()
                .email(email)
                .nickname(uniqueNickname)
                .oauthProvider(oauthProviderType) // ENUM 사용
                .providerUid(providerUid)
                .build();

        User savedUser = userRepository.save(user);

        Map<String, Boolean> tags = toTrueMap(req != null ? req.getHashtag() : null);

        UserProfile profile = UserProfile.builder()
                .user(savedUser)
                .onboardingType(req != null ? req.getOnboardingType() : null)
                .onboardingProfileUrl(req != null ? req.getProfileUrl() : null)
                .oneLiner(req != null ? req.getOneLiner() : null)
                .hashtags(tags)
                .build();

        userProfileRepository.save(profile);

//        log.info("✅ UserProfile 저장 완료: userId={}, profileId={}", savedUser.getUserId(), profile.getUser().getUserId());

        return savedUser;
    }

    // OAuth용 유저생성 (기본 프로필)
    @Transactional
    public User createOauthUser(String email, String provider, String providerUid) {
//        log.info("▶️ OAuth 회원가입 요청 (기본 프로필): email={}, provider={}, providerUid={}", email, provider, providerUid);

        String uniqueNickname = generateUniqueNickname();

        // String provider를 ENUM으로 변환
        OAuthProviderType oauthProviderType = parseOAuthProvider(provider);

        User user = User.builder()
                .email(email)
                .nickname(uniqueNickname)
                .oauthProvider(oauthProviderType) // ENUM 사용
                .providerUid(providerUid)
                .build();

        User savedUser = userRepository.save(user);

        // 기본 빈 프로필 생성
        UserProfile profile = UserProfile.builder()
                .user(savedUser)
                .onboardingType(null)
                .onboardingProfileUrl(null)
                .oneLiner(null)
                .hashtags(new HashMap<>()) // 빈 해시태그 맵
                .build();

        userProfileRepository.save(profile);

//        log.info("✅ 기본 UserProfile 저장 완료: userId={}, profileId={}", savedUser.getUserId(), profile.getUser().getUserId());

        return savedUser;
    }

    // String을 OAuthProviderType으로 변환하는 헬퍼 메서드
    private OAuthProviderType parseOAuthProvider(String provider) {
        if (provider == null) {
            return OAuthProviderType.LOCAL;
        }

        try {
            return OAuthProviderType.valueOf(provider.toUpperCase());
        } catch (IllegalArgumentException e) {
//            log.warn("알 수 없는 OAuth provider: {}, LOCAL로 설정", provider);
            return OAuthProviderType.LOCAL;
        }
    }
}