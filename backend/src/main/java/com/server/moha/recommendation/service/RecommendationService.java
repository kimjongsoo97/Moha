package com.server.moha.recommendation.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.integrations.recommendation.RecommendationEngineClient;
import com.server.moha.integrations.recommendation.dto.MeRecoAiRequest;
import com.server.moha.integrations.recommendation.dto.MeRecoAiResponse;
import com.server.moha.profiles.entity.UserProfile;
import com.server.moha.profiles.repository.UserProfileRepository;
import com.server.moha.recommendation.dto.MeRecommendationRequest;
import com.server.moha.recommendation.dto.MeRecommendationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final RecommendationEngineClient recoClient;
    private final UserProfileRepository userProfileRepository;

    @Transactional(readOnly = true)
    public int getMyLevel(Long userId) {
        if (userId == null) throw new CustomException(ErrorCode.UNAUTHORIZED);
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
        Integer level = profile.getLevel();
        return level == null ? 0 : level;
    }

    @Transactional(readOnly = true)
    public MeRecommendationResponse recommendForMe(Long userId, MeRecommendationRequest req) {
        if (userId == null) throw new CustomException(ErrorCode.UNAUTHORIZED);

        // FastAPI 호출 (동기식)
        MeRecoAiResponse ai = recoClient.recommendForMe(
                new MeRecoAiRequest(userId, req.getComment())
        );

        // 매핑 (AI 응답 → 프론트 응답)
        MeRecommendationResponse resp = new MeRecommendationResponse();
        resp.setComment(ai.getComment());
        resp.setContent(
                ai.getMovieSimple().stream().map(item ->
                        new MeRecommendationResponse.Content(
                                item.getMovieId(),         // ← 그대로 사용
                                item.getMovieTitle(),
                                item.getPosterPath(),
                                item.getWishlisted()
                        )
                ).toList()
        );
        return resp;
    }


}
