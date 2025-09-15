package com.server.moha.users.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.security.JwtUtil;
import com.server.moha.common.util.CookieUtil; // 추가
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import com.server.moha.users.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse; // 추가
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/v1/oauth")
@RequiredArgsConstructor
@Slf4j
public class OauthController {

    @Value("${spring.security.oauth2.client.registration.google.client-id}")
    private String googleClientId;

    @Value("${spring.security.oauth2.client.registration.google.client-secret}")
    private String googleClientSecret;

    @Value("${spring.security.oauth2.client.registration.google.redirect-uri:}")
    private String googleRedirectUriProp;

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final UserService userService;

    @GetMapping("/google/login")
    public ResponseEntity<?> googleLogin(@RequestParam(value = "code", required = false) String code,
                                         HttpServletRequest request,
                                         HttpServletResponse response) { // HttpServletResponse 추가
        try {
            String redirectUri = resolveRedirectUri(request);

            // 1) code 없으면 구글 로그인 페이지로 리다이렉트
            if (code == null || code.isBlank()) {
                URI authorize = UriComponentsBuilder
                        .fromHttpUrl("https://accounts.google.com/o/oauth2/v2/auth")
                        .queryParam("client_id", googleClientId)
                        .queryParam("redirect_uri", redirectUri)
                        .queryParam("response_type", "code")
                        .queryParam("scope", "email")
                        .build(true)
                        .toUri();

                return ResponseEntity.status(HttpStatus.FOUND)
                        .location(authorize)
                        .build();
            }

            // 2) 토큰 교환
            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

            String tokenBody = new StringBuilder()
                    .append("code=").append(urlEncode(code))
                    .append("&client_id=").append(urlEncode(googleClientId))
                    .append("&client_secret=").append(urlEncode(googleClientSecret))
                    .append("&redirect_uri=").append(urlEncode(redirectUri))
                    .append("&grant_type=authorization_code")
                    .toString();

            HttpEntity<String> tokenRequest = new HttpEntity<>(tokenBody, headers);
            ResponseEntity<String> tokenResponse = restTemplate.exchange(
                    "https://oauth2.googleapis.com/token",
                    HttpMethod.POST,
                    tokenRequest,
                    String.class);

            ObjectMapper mapper = new ObjectMapper();
            JsonNode tokenJson = mapper.readTree(tokenResponse.getBody());
            String accessToken = tokenJson.get("access_token").asText();

            // 3) 사용자 정보 조회
            HttpHeaders userInfoHeaders = new HttpHeaders();
            userInfoHeaders.setBearerAuth(accessToken);
            HttpEntity<String> userInfoRequest = new HttpEntity<>(userInfoHeaders);
            ResponseEntity<String> userInfoResponse = restTemplate.exchange(
                    "https://www.googleapis.com/oauth2/v2/userinfo",
                    HttpMethod.GET,
                    userInfoRequest,
                    String.class);

            JsonNode userInfo = mapper.readTree(userInfoResponse.getBody());
            String email = userInfo.get("email").asText();
            String providerUid = userInfo.has("id") ? userInfo.get("id").asText()
                    : userInfo.path("sub").asText();

            // 4) DB upsert (name/profile 미저장) + 닉네임 유니크 생성
            User user = userRepository.findByEmail(email).orElseGet(() -> {
                String uniqueNickname = userService.generateUniqueNickname();
                User u = User.builder()
                        .email(email)
                        .nickname(uniqueNickname)
                        .oauthProvider("GOOGLE")
                        .providerUid(providerUid)
                        .build();
                return userRepository.save(u);
            });

            if (user.getProviderUid() == null) {
                user.setProviderUid(providerUid);
                userRepository.save(user);
            }

            // 5) JWT 발급 및 쿠키 설정 - CookieUtil 사용으로 변경
            String jwt = jwtUtil.createAccessToken(
                    user.getUserId(),
                    user.getEmail(),
                    user.getNickname()
            );

            // CookieUtil을 사용하여 쿠키 설정
            response.addHeader(HttpHeaders.SET_COOKIE, CookieUtil.createOAuthAccessTokenCookie(
                    jwt,
                    jwtUtil.getAccessValiditySeconds()
            ).toString());

            // 응답 바디에는 사용자 정보만 포함
            Map<String, Object> body = new HashMap<>();
            Map<String, Object> userBrief = new HashMap<>();
            userBrief.put("userId", user.getUserId());
            userBrief.put("email", user.getEmail());
            userBrief.put("nickname", user.getNickname());
            body.put("user", userBrief);

            // 응답 바디에다가 ApiResponseDTO 로 전부다 처리하고 싶지만, 구글 로그인의 경우 리다이렉트가 필수라 불가능
            // 로그인 성공 후 프론트엔드로 리다이렉트
            URI frontendRedirect = URI.create("http://localhost:3000/v1/oauth/callback?success=true");
            return ResponseEntity.status(HttpStatus.FOUND)
                    .location(frontendRedirect)
                    .build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponseDTO.fail("구글 로그인 중 오류가 발생했습니다: " + e.getMessage()));
        }
    }

    private String resolveRedirectUri(HttpServletRequest request) {
        if (googleRedirectUriProp != null && !googleRedirectUriProp.isBlank()) {
            return googleRedirectUriProp;
        }
        String url = request.getRequestURL().toString();
        return url; // 현재 엔드포인트를 그대로 사용
    }

    private String urlEncode(String val) {
        return UriComponentsBuilder
                .fromPath("")
                .queryParam("v", val)
                .build()
                .getQueryParams()
                .getFirst("v");
    }
}