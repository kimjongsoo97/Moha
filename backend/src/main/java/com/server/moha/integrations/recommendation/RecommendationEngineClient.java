package com.server.moha.integrations.recommendation;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.properties.RecoEngineProperties;
import com.server.moha.integrations.recommendation.dto.ChemistryAiRequest;
import com.server.moha.integrations.recommendation.dto.ChemistryAiResponse;
import com.server.moha.integrations.recommendation.dto.MeRecoAiRequest;
import com.server.moha.integrations.recommendation.dto.MeRecoAiResponse;
import com.server.moha.profiles.dto.UserInfoRequest;
import com.server.moha.profiles.dto.UserInfoResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.time.Duration;

@Component
@RequiredArgsConstructor
@Slf4j
public class RecommendationEngineClient {

    private final RestTemplate restTemplate;
    private final RecoEngineProperties recoEngineProperties;
    private final WebClient recoWebClient;

    private String baseUrl() {
        String base = recoEngineProperties.getBaseUrl();
        return base.endsWith("/") ? base.substring(0, base.length() - 1) : base;
    }

    public UserInfoResponse reanalyzeUserProfile(Long userId) {
        String url = baseUrl() + "/v1/users/info";
        UserInfoRequest payload = UserInfoRequest.builder().userId(userId).build();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<UserInfoRequest> entity = new HttpEntity<>(payload, headers);

        try {
            ResponseEntity<UserInfoResponse> response =
                    restTemplate.exchange(url, HttpMethod.POST, entity, UserInfoResponse.class);
            if(!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
                log.error("FastAPI 응답이 200번대가 아니거나 응답 값이 없음: status={}, body={}", response.getStatusCode(), response.getBody());
                throw new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR);
            }
            return response.getBody();
        } catch (RestClientResponseException e) {
            log.error("FastAPI 응답 에러: status={} {}, body={}",  e.getRawStatusCode(), e.getMessage(), e.getResponseBodyAsString());
            throw new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR);
        } catch (RestClientException e) {
            log.error("FastAPI 요청 실패", e);
            throw new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR);
        }
    }


    /**
     * FastAPI: 케미스트리 매칭
     * POST /v1/users/chemistry
     */
    public ChemistryAiResponse chemistry(ChemistryAiRequest req) {
        try {
            return recoWebClient.post()
                    .uri("/v1/users/chemistry")
                    .header(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(req)
                    .retrieve()
                    .onStatus(HttpStatusCode::is4xxClientError, resp ->
                            resp.bodyToMono(String.class).defaultIfEmpty("")
                                    .flatMap(body -> {
                                        log.error("[RecoEngine] 4xx  /v1/users/chemistry error status={}, body={}",
                                                resp.statusCode(), body);
                                        return Mono.error(new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR));
                                    })
                    )
                    .onStatus(
                            HttpStatusCode::is5xxServerError,
                            resp -> resp.bodyToMono(String.class).defaultIfEmpty("")
                                    .flatMap(b -> {
                                        log.error("[RecoEngine] 5xx /v1/users/chemistry status={}, body={}",
                                                resp.statusCode(), b);
                                        return Mono.error(new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR));
                                    })
                    )
                    .bodyToMono(ChemistryAiResponse.class)
                    .timeout(Duration.ofSeconds(18))
                    .block();
        } catch (Exception e) {
            log.error("[RecoEngine] /v1/users/chemistry call failed", e);
            throw new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR);
        }
    }


    /** FastAPI: 개인 추천 (POST /v1/movies/reco/me) */
    public MeRecoAiResponse recommendForMe(MeRecoAiRequest req) {
        try {
            return recoWebClient.post()
                    .uri("/v1/movies/reco/me")
                    .header(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(req)
                    .retrieve()
                    .onStatus(HttpStatusCode::is4xxClientError, resp ->
                            resp.bodyToMono(String.class).defaultIfEmpty("")
                                    .flatMap(body -> {
                                        log.warn("[RecoEngine] 4xx /v1/movies/reco/me status={}, body={}",
                                                resp.statusCode(), body);
                                        return Mono.error(new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR));
                                    })
                    )
                    .onStatus(HttpStatusCode::is5xxServerError, resp ->
                            resp.bodyToMono(String.class).defaultIfEmpty("")
                                    .flatMap(body -> {
                                        log.error("[RecoEngine] 5xx /v1/movies/reco/me status={}, body={}",
                                                resp.statusCode(), body);
                                        return Mono.error(new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR));
                                    })
                    )
                    .bodyToMono(MeRecoAiResponse.class)
                    .timeout(Duration.ofSeconds(18))
                    .block();
        } catch (Exception e) {
            log.error("[RecoEngine] /v1/movies/reco/me call failed", e);
            throw new CustomException(ErrorCode.UPSTREAM_PY_SERVICE_ERROR);
        }
    }
}
