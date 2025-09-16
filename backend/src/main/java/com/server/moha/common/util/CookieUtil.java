package com.server.moha.common.util;

import lombok.experimental.UtilityClass;
import org.springframework.http.ResponseCookie;

@UtilityClass
public class CookieUtil {

    public static final String AT_COOKIE = "AT";

    public ResponseCookie createAccessTokenCookie(String token, int maxAgeSec) {
        ResponseCookie cookie = ResponseCookie.from(AT_COOKIE, token)
                        .httpOnly(true)
                        .secure(false)
                        .sameSite("None")
                        .path("/")
                        .maxAge(maxAgeSec)
                        .partitioned(false)
                        .build();
        return cookie;
    }

    // OAuth 전용 메서드 추가
    public ResponseCookie createOAuthAccessTokenCookie(String token, long maxAgeSec) {
        ResponseCookie cookie = ResponseCookie.from(AT_COOKIE, token)
                .httpOnly(true)
                .secure(false)
                .sameSite("None") // Oauth는 None
                .path("/")
                .maxAge(maxAgeSec)
                .partitioned(true)
                .build();
        return cookie;
    }

    public ResponseCookie expireAccessTokenCookie() {
        return ResponseCookie.from(AT_COOKIE, "")
                .httpOnly(true)
                .secure(false)
                .sameSite("None")
                .path("/")
                .maxAge(0)
                .build();
    }
}
