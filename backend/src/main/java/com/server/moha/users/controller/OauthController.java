package com.server.moha.users.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.security.JwtUtil;
import com.server.moha.common.util.CookieUtil; // 추가
import com.server.moha.users.dto.OauthSignUpDTO;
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
import org.springframework.web.bind.annotation.*;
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

    @Value("${GOOGLE_OAUTH_ID}")
    private String googleClientId;

    @Value("${GOOGLE_OAUTH_PASSWORD}")
    private String googleClientSecret;

    @Value("${GOOGLE_REDIRECT_URI}")
    private String googleRedirectUriProp;

    @Value("${SERVER_URL}")
    private String serverUrl;

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final UserService userService;

    @GetMapping("/google/login")
    public ResponseEntity<?> googleLogin(@RequestParam(value = "code", required = false) String code,
                                         @RequestParam(value = "redirect", required = false) String redirectParam,
//                                         @RequestBody(required = false) OauthSignUpDTO req, // ⭐ 추가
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



//            // 4) DB upsert (name/profile 미저장) + 닉네임 유니크 생성
//            User user = userRepository.findByEmail(email).orElseGet(() ->
//                    userService.createOauthUserWithProfile(email, "GOOGLE", providerUid, req)
//            );

                User user = userRepository.findByEmail(email).orElseGet(() ->
                       userService.createOauthUser(email, "GOOGLE", providerUid)
                );

            if (user.getProviderUid() == null) {
                user.setProviderUid(providerUid);
                userRepository.save(user);
            }

            // 5) JWT 발급 및 쿠키 설정 - CookieUtil 사용으로 변경
            String jwt = jwtUtil.createAccessToken(
                    user.getUserId()
            );

            // CookieUtil을 사용하여 쿠키 설정
            response.addHeader(HttpHeaders.SET_COOKIE, CookieUtil.createOAuthAccessTokenCookie(
                    jwt,
                    jwtUtil.getAccessValiditySeconds()
            ).toString());

            // 모드 결정: redirect 파라미터가 "false"면 Auth처럼 JSON 응답, 그 외엔 리다이렉트
            boolean doRedirect = redirectParam == null || !"false".equalsIgnoreCase(redirectParam);

            if (!doRedirect) {
                Map<String, Object> body = new HashMap<>();
                Map<String, Object> userInfoMap = new HashMap<>();
                userInfoMap.put("userId", user.getUserId());
                userInfoMap.put("email", user.getEmail());
                userInfoMap.put("nickname", user.getNickname());

                // AuthController처럼 token + expiresIn + userInfo로 반환
                body.put("token", jwt);
                body.put("expiresIn", jwtUtil.getAccessValiditySeconds());
                body.put("userInfo", userInfoMap);

                return ResponseEntity.ok(ApiResponseDTO.success(body));
            }

            // URL 서버로 바꿈
            URI frontendRedirect = URI.create(serverUrl + "/v1/oauth/callback?success=true");
            //이거는 프론트 서버로 메인에서는 위에 사용
            //   URI frontendRedirect = URI.create("http://localhost:3000/v1/oauth/callback?success=true");
            //   URI frontendRedirect = URI.create("http://localhost:3000/v1/oauth/callback?success=true");
//     URI frontendRedirect = URI.create("http://localhost:3000/v1/oauth/callback?success=true");
//            URI frontendRedirect = URI.create("http://localhost:8080/?success=true");
            return ResponseEntity.status(HttpStatus.FOUND).location(frontendRedirect).build();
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