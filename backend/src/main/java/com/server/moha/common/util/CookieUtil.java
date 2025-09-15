package com.server.moha.common.util;

import jakarta.servlet.http.Cookie;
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
                        .partitioned(true)
                        .build();
        return cookie;
    }

    // OAuth 전용 메서드 추가
    public static Cookie createOAuthAccessTokenCookie(String token, long maxAgeSec) {
        Cookie c = new Cookie(AT_COOKIE, token);
        c.setHttpOnly(true);
        c.setSecure(true);
        c.setPath("/");
        c.setMaxAge((int) maxAgeSec);
        c.setAttribute("SameSite", "None"); // OAuth만 None
        return c;
    }

    public Cookie expireAccessTokenCookie() {
        Cookie c = new Cookie(AT_COOKIE, "");
        c.setHttpOnly(true);
        c.setSecure(true);
        c.setPath("/");
        c.setMaxAge(0);
        c.setAttribute("SameSite", "Lax");
        return c;
    }
}
