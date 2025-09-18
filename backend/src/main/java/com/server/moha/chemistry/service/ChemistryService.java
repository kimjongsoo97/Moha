package com.server.moha.chemistry.service;

import com.server.moha.chemistry.dto.ChemistryMatchResponse;
import com.server.moha.chemistry.dto.ChemistryPreviewResponse;
import com.server.moha.chemistry.dto.OtherProfileDTO;
import com.server.moha.chemistry.dto.OtherUserResponse;
import com.server.moha.chemistry.repository.ChemistryPreviewRow;
import com.server.moha.chemistry.repository.ChemistryRepository;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.integrations.recommendation.RecommendationEngineClient;
import com.server.moha.integrations.recommendation.dto.ChemistryAiRequest;
import com.server.moha.integrations.recommendation.dto.ChemistryAiResponse;
import com.server.moha.movies.entity.Movie;
import com.server.moha.movies.repository.MovieRepository;
import com.server.moha.profiles.entity.UserProfile;
import com.server.moha.profiles.repository.UserGenreRepository;
import com.server.moha.profiles.repository.UserProfileRepository;
import com.server.moha.ratings.repository.UserRatingRepository;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Executor;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
public class ChemistryService {

    private final ChemistryRepository chemistryRepository;
    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final UserGenreRepository userGenreRepository;
    private final UserRatingRepository ratingRepository;
    private final MovieRepository movieRepository;
    private final ImageUrlService imageUrlService;
    private final RecommendationEngineClient recoClient;
    private final Executor ioExecutor;
    private final UserProfileReader userProfileReader;


    @Transactional(readOnly = true)
    public ChemistryPreviewResponse previewByEmail(Long requesterUserId, String rawEmail) {
        String email = normalizeEmail(rawEmail);

        if (requesterUserId != null) {
            String myEmail = userRepository.findById(requesterUserId)
                    .filter(User::getIsActive)
                    .map(u -> u.getEmail() == null ? null : u.getEmail().trim().toLowerCase())
                    .orElse(null);
            if (myEmail != null && myEmail.equals(email)) {
                throw new CustomException(ErrorCode.SELF_SEARCH_NOT_ALLOWED);
            }
        }

        ChemistryPreviewRow row = chemistryRepository.findPreviewByEmail(email)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));


        String profileUrl = (row.getProfileUrl() == null || row.getProfileUrl().isBlank())
                ? null : row.getProfileUrl();


        List<String> tags = null;
        if (row.getHashtags() != null && row.getHashtags().length > 0) {
            // 빈 문자열 제거
            String[] cleaned = Arrays.stream(row.getHashtags())
                    .filter(s -> s != null && !s.isBlank())
                    .toArray(String[]::new);
            if (cleaned.length > 0) tags = List.of(cleaned);
        }

        return new ChemistryPreviewResponse(
                row.getEmail(),
                row.getNickname(),
                profileUrl,
                tags
        );
    }

    private String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase();
    }

    @Transactional(readOnly = true)
    public OtherUserResponse getOtherProfileEnvelope(Long me, String email) {
        // 내 레벨 (me가 null일 가능성 방어)
        int myLevel = 0;
        if (me != null) {
            myLevel = userProfileRepository.findById(me)
                    .map(UserProfile::getLevel)
                    .orElse(0);
        }

        // 상대 프로필 (이미 구현된 로직 재사용)
        OtherProfileDTO other = getOtherProfile(me, email);

        return OtherUserResponse.builder()
                .myLevel(myLevel)
                .otherUser(other)
                .build();
    }



    @Transactional(readOnly = true)
    public OtherProfileDTO getOtherProfile(Long me, String email) {
        User target = userRepository.findByEmail(email)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 나 자신 검색 금지
        if (Objects.equals(me, target.getUserId())) {
            throw new CustomException(ErrorCode.SELF_SEARCH_NOT_ALLOWED, "자기 자신은 검색할 수 없습니다.");
        }

        UserProfile profile = userProfileRepository.findById(target.getUserId())
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 해시태그: true만 노출
        List<String> hashtags = Optional.ofNullable(profile.getHashtags())
                .orElseGet(Map::of)
                .entrySet().stream()
                .filter(Map.Entry::getValue)
                .map(Map.Entry::getKey)
                .sorted()
                .toList();

        // 평점 히스토그램 + 평균
        OtherProfileDTO.Ratings ratings = buildRatings(target.getUserId());

        // 장르 성향 맵
        Map<String, Double> userGenre = getUserGenreMap(target.getUserId());

        // 좋아요(=상대의 평점 공개)일 때만 아이템 제공
        List<OtherProfileDTO.Item> items = List.of();
        if (Boolean.TRUE.equals(target.getShowMyRating())) {
            List<Long> topIds = ratingRepository.findTopMovieIdsByScoreThenRecent(
                    target.getUserId(), PageRequest.of(0, 6));
            items = mapMovies(topIds);
        }

        return OtherProfileDTO.builder()
                .nickname(target.getNickname())
                .type(profile.getOnboardingType())
                .profileUrl(profile.getOnboardingProfileUrl())
                .oneLiner(profile.getOneLiner())
                .hashtags(hashtags)
                .ratings(ratings)
                .userGenre(userGenre)
                .items(items)
                .level(profile.getLevel())
                .build();
    }

    private OtherProfileDTO.Ratings buildRatings(Long userId) {
        List<UserRatingRepository.RatingHistogram> rows = ratingRepository.findHistogramByUserId(userId);

        int[] counts = new int[10];
        int total = 0;

        for (UserRatingRepository.RatingHistogram row : rows) {
            Short rating = row.getRating();   // 1~10 (0.5 단위)
            Long cnt = row.getCnt();
            if (rating == null || cnt == null) continue;
            int idx = rating - 1;
            if (idx >= 0 && idx < 10) {
                counts[idx] = cnt.intValue();
                total += cnt.intValue();
            }
        }

        // 평균 = Σ(버킷 점수 * 개수) / total  (0.5~5.0 스케일)
        double sum = 0.0;
        List<OtherProfileDTO.Ratings.Bucket> buckets = new java.util.ArrayList<>(10);

        for (int units = 1; units <= 10; units++) {
            double score = units / 2.0;     // 0.5 ~ 5.0
            int c = counts[units - 1];      // 해당 버킷 개수
            sum += score * c;               // 0.5~5.0 스케일로 누적
            buckets.add(OtherProfileDTO.Ratings.Bucket.builder()
                    .score(score)
                    .count(c)
                    .build());
        }

        double ratingAvg = (total == 0) ? 0.0
                : Math.round((sum / total) * 100.0) / 100.0;
        return OtherProfileDTO.Ratings.builder()
                .total(total)
                .ratingAvg(ratingAvg)
                .histogram(buckets)
                .build();
    }

    // sumHolder용 작은 트릭 (람다에서 캡쳐 위해 배열 사용)
    private final double[] sumHolder = new double[]{0.0};

    private Map<String, Double> getUserGenreMap(Long userId) {
        return userGenreRepository.findByUserId(userId).stream()
                .collect(LinkedHashMap::new, (m, r) -> {
                    double rounded = Math.round(r.getScore().doubleValue() * 10) / 10.0;
                    m.put(r.getTraitCode().getDisplayName(), rounded);
                }, Map::putAll);
    }

    private List<OtherProfileDTO.Item> mapMovies(List<Long> topIds) {
        if (topIds == null || topIds.isEmpty()) return List.of();

        Map<Long, Movie> byId = movieRepository.findAllByMovieIdIn(topIds).stream()
                .collect(Collectors.toMap(
                        Movie::getMovieId, m -> m, (a, b) -> a, LinkedHashMap::new
                ));

        return topIds.stream()
                .map(byId::get)
                .filter(Objects::nonNull)
                .map(m -> OtherProfileDTO.Item.builder()
                        .tmdbMovieId(m.getMovieId())
                        .title(m.getTitle())
                        .posterPath(imageUrlService.poster(m.getPosterPath()))
                        .build())
                .toList();
    }

    // 궁합보기

    public ChemistryMatchResponse match(Long meUserId, String partnerEmail, String commentRaw) {
        final String comment = Optional.ofNullable(commentRaw).orElse("");

        // (1) me + partner 병렬 조회
        CompletableFuture<User> meF = CompletableFuture.supplyAsync(
                () -> userRepository.findById(meUserId)
                        .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND)),
                ioExecutor);

        CompletableFuture<User> partnerF = CompletableFuture.supplyAsync(
                () -> userRepository.findByEmail(partnerEmail)
                        .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND)),
                ioExecutor);

        User me = meF.join();
        User partner = partnerF.join();

        if (Objects.equals(me.getUserId(), partner.getUserId())) {
            throw new CustomException(ErrorCode.SELF_SEARCH_NOT_ALLOWED);
        }

        // (2) 병렬: 요약 2개 + FastAPI 호출
        CompletableFuture<ChemistryMatchResponse.UserSummary> meSummaryF =
                CompletableFuture.supplyAsync(() -> userProfileReader.readUserSummary(me.getUserId()), ioExecutor);

        CompletableFuture<ChemistryMatchResponse.UserSummary> partnerSummaryF =
                CompletableFuture.supplyAsync(() -> userProfileReader.readUserSummary(partner.getUserId()), ioExecutor);

        CompletableFuture<ChemistryAiResponse> aiF =
                CompletableFuture.supplyAsync(() -> recoClient.chemistry(
                        new ChemistryAiRequest(me.getUserId(), partner.getUserId(), comment)), ioExecutor);

        ChemistryAiResponse ai = aiF.join();

        // (3) 합성 — 영화 목록은 FastAPI 그대로 패스스루
        ChemistryMatchResponse resp = new ChemistryMatchResponse();
        resp.setMe(meSummaryF.join());
        resp.setPartner(partnerSummaryF.join());
        resp.setMetrics(new ChemistryMatchResponse.Metrics(ai.getDistance(), ai.getComment()));
        resp.setRecommendations(copy(ai.getRecommendations()));
        resp.setTogetherLiked(copy(ai.getTogetherLiked()));
        return resp;
    }

    private List<ChemistryMatchResponse.MovieCard> copy(List<ChemistryAiResponse.Candidate> in) {
        if (in == null) return List.of();
        List<ChemistryMatchResponse.MovieCard> out = new ArrayList<>(in.size());
        for (ChemistryAiResponse.Candidate c : in) {
            out.add(new ChemistryMatchResponse.MovieCard(
                    c.getMovieId(), c.getTitle(), c.getPosterPath(), c.getWishlisted(), c.getWatched()
            ));
        }
        return out;
    }
}


