package com.server.moha.common.util;

import jakarta.servlet.http.Cookie;
import lombok.experimental.UtilityClass;

@UtilityClass
public class CookieUtil {

    public static final String AT_COOKIE = "AT";

    public Cookie createAccessTokenCookie(String token, int maxAgeSec) {
        Cookie c = new Cookie(AT_COOKIE, token);
        c.setHttpOnly(true);
        c.setSecure(true);
        c.setPath("/");
        c.setMaxAge(maxAgeSec);
        c.setAttribute("SameSite", "Lax");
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
