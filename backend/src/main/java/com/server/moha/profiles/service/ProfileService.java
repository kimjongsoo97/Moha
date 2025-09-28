package com.server.moha.profiles.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.properties.LevelProperties;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.integrations.recommendation.RecommendationEngineClient;
import com.server.moha.movies.entity.Movie;
import com.server.moha.movies.repository.MovieRepository;
import com.server.moha.profiles.dto.UserInfoResponse;
import com.server.moha.profiles.entity.UserGenre;
import com.server.moha.profiles.model.GenreTrait;
import com.server.moha.ratings.repository.UserRatingRepository;
import com.server.moha.profiles.dto.MyProfileResponse;
import com.server.moha.users.entity.User;
import com.server.moha.profiles.entity.UserProfile;
import com.server.moha.profiles.repository.UserGenreRepository;
import com.server.moha.profiles.repository.UserProfileRepository;
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProfileService {

    private final UserProfileRepository userProfileRepository;
    private final UserRatingRepository ratingRepository;
    private final LevelProperties props;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final UserGenreRepository userGenreRepository;
    private final ImageUrlService imageUrlService;
    private final RecommendationEngineClient recommendationEngineClient;

    /**
     * 레이팅 수 변경 시 레벨/리프레시 기능 상태 갱신
     * */
    @Transactional
    public void onRatingChanged(Long userId) {
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if(profile.getLevel() >= props.getMaxLevel()) {
            return;
        }

        int count = ratingRepository.countByUserRatingIdUserId(userId);
        int before = profile.getLevel();
        int cur = before;

        while(cur < props.getMaxLevel() && count >= props.required(cur + 1)) {
            cur++;
        }

        if(cur > before) {
            profile.setLevel(cur);
            profile.setCanRefresh(true);
            return;
        }

        // 온보딩 후 레벨 1인 상태라도
        // 레이팅 개수가 레벨 1 임계치에 도달 시 canRefresh 켜기
        if (before == 1 && !profile.isCanRefresh() && count >= props.required(1)) {
            profile.setCanRefresh(true);
        }

    }

    /**
     * 내 프로필 조회
     * */
    @Transactional(readOnly = true)
    public MyProfileResponse getMyProfile(long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        List<Long> topIds = ratingRepository.findTopMovieIdsByScoreThenRecent(userId, PageRequest.of(0, 6));
        List<MyProfileResponse.Item> items = topIds.isEmpty() ? List.of() : mapMovies(topIds);

        boolean showMyRatings = Boolean.TRUE.equals(user.getShowMyRating());
        MyProfileResponse.Ratings ratings = buildRatings(userId);
        Map<String, Double> userGenre = getUserGenreMap(userId);
        Map<String, Boolean> hashtags = Optional.ofNullable(profile.getHashtags())
                .orElse(Collections.emptyMap());

        return MyProfileResponse.builder()
                .nickname(user.getNickname())
                .type(profile.getOnboardingType())
                .profileUrl(profile.getOnboardingProfileUrl())
                .oneLiner(profile.getOneLiner())
                .hashtags(hashtags)
                .showMyRatings(showMyRatings)
                .ratings(ratings)
                .userGenre(userGenre)
                .items(items)
                .level(profile.getLevel())
                .canRefresh(profile.isCanRefresh())
                .build();
    }

    private Map<String, Double> getUserGenreMap(Long userId) {
        return userGenreRepository.findByUserId(userId).stream()
                .collect(LinkedHashMap::new,
                        (m, r) -> m.put(r.getTraitCode().getDisplayName(),
                                Math.round(r.getScore().doubleValue() * 10) / 10.0),
                        Map::putAll);
    }

    /**
     * 취향 프로필 새로고침 수행
     * */
    @Transactional
    public void refreshPreferenceProfile(Long userId) {
        if(userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED);
        }
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if(!profile.isCanRefresh()) {
            throw new CustomException(ErrorCode.PROFILE_REANALYSIS_NOT_ALLOWED);
        }

        profile.setCanRefresh(false);

        UserInfoResponse body = recommendationEngineClient.reanalyzeUserProfile(userId);

        log.debug("[refreshPreferenceProfile] userId={} engineResponse oneLiner={}, hashtagsSize={}, genreSize={}",
                userId,
                body.getOneLiner(),
                body.getHashtags() == null ? 0 : body.getHashtags().size(),
                body.getGenreScores() == null ? 0 : body.getGenreScores().size());

        if(body.getOneLiner() != null) {
            profile.setOneLiner(body.getOneLiner());
        }
        if(body.getHashtags() != null) {
            profile.setHashtags(body.getHashtags());
        }
        if(body.getGenreScores() != null && !body.getGenreScores().isEmpty()) {
            upsertUserGenre(userId, body.getGenreScores());
        }
        log.info("[refreshPreferenceProfile] userId={} reanalyze done", userId);
    }

    private void upsertUserGenre(Long userId, Map<String, Double> genreScores) {
        if(genreScores == null || genreScores.isEmpty()) {
            return;
        }

        List<UserGenre> existing = userGenreRepository.findByUserId(userId);
        Map<GenreTrait, UserGenre> byTrait = existing.stream()
                .collect(Collectors.toMap(UserGenre::getTraitCode, userGenre -> userGenre));

        List<UserGenre> toSave = new ArrayList<>();

        for(Map.Entry<String, Double> entry : genreScores.entrySet()) {
            String label = entry.getKey();
            Double value = entry.getValue();

            log.debug("[upsertUserGenre] userId={} payload label='{}' value={}", userId, label, value);

            if(label == null || value == null) {
                log.warn("[upsertUserGenre] userId={} unmapped label='{}' -> skip", userId, label);
                continue;
            }

            GenreTrait trait = mapKoreanLabelToTrait(label);
            if (trait == null) {
//                log.warn("매핑되지 않은 장르 라벨: {}", label);
                continue;
            }

            BigDecimal rounded = BigDecimal.valueOf(value).setScale(1,  RoundingMode.HALF_UP);

            UserGenre userGenre = byTrait.get(trait);
            if(userGenre == null) {
                userGenre = UserGenre.builder()
                        .userId(userId)
                        .traitCode(trait)
                        .score(rounded)
                        .build();
            } else {
                userGenre.setScore(rounded);
            }
            toSave.add(userGenre);
        }

        if(!toSave.isEmpty()) {
            userGenreRepository.saveAll(toSave);
            log.info("[upsertUserGenre] userId={} saveAll completed", userId);
        }
    }

    private GenreTrait mapKoreanLabelToTrait(String label) {
        if (label == null) return null;
        String s = label.trim();
        for (GenreTrait trait : GenreTrait.values()) {
            if (trait.getDisplayName().equals(s)) {
                return trait;
            }
        }
        return null;
    }

    private MyProfileResponse.Ratings buildRatings(Long userId) {
        List<UserRatingRepository.RatingHistogram> rows = ratingRepository.findHistogramByUserId(userId);

        int[] counts = new int[10];
        int total = 0;

        for(UserRatingRepository.RatingHistogram row : rows) {
            Short ratingShort = row.getRating();
            Long cntLong = row.getCnt();

            if(ratingShort == null) {
                continue;
            }
            int idx = ratingShort - 1;
            int c = (cntLong == null) ? 0 : cntLong.intValue();

            if(idx >= 0 && idx < 10) {
                counts[idx] = c;
                total += c;
            }
        }

        List<MyProfileResponse.Ratings.Bucket> buckets = IntStream.rangeClosed(1, 10)
                .mapToObj(units -> MyProfileResponse.Ratings.Bucket.builder()
                        .score(units / 2.0)
                        .count(counts[units - 1])
                        .build())
                .collect(Collectors.toList());

        return MyProfileResponse.Ratings.builder()
                .total(total)
                .histogram(buckets)
                .build();
    }

    private List<MyProfileResponse.Item> mapMovies(List<Long> topIds) {
        List<Movie> movies = movieRepository.findAllByMovieIdIn(topIds);

        Map<Long, Movie> byId = movies.stream()
                .collect(Collectors.toMap(
                        Movie::getMovieId,
                        (Movie m) -> m,
                        (Movie a, Movie b) -> a,
                        LinkedHashMap::new
                ));
        List<MyProfileResponse.Item> items = topIds.stream()
                .map(byId::get)
                .filter(Objects::nonNull)
                .map((Movie m) -> MyProfileResponse.Item.builder()
                        .movieId(m.getMovieId())
                        .title(m.getTitle())
                        .posterPath(imageUrlService.poster(m.getPosterPath()))
                        .build())
                .collect(Collectors.toList());

        return items;
    }
}
