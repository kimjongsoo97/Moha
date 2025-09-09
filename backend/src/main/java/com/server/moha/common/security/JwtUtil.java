package com.server.moha.common.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jws;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;

@Component
public class JwtUtil {
    private final byte[] secretKey;
    private final long accessValidityMs;
    private static final long CLOCK_SKEW_SEC = 30;

    public JwtUtil(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.access-token-validity-ms}") long accessValidityMs
    ) {
        this.secretKey = secret.getBytes(StandardCharsets.UTF_8);
        this.accessValidityMs = accessValidityMs;
    }

    public String createAccessToken(Long userId, String email, String nickname) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim("email", email)
                .claim("nickname", nickname)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(accessValidityMs)))
                .signWith(Keys.hmacShaKeyFor(secretKey), Jwts.SIG.HS256)
                .compact();
    }

    public Jws<Claims> parseAndValidate(String token) {
        return Jwts.parser()
                .clockSkewSeconds(CLOCK_SKEW_SEC)
                .verifyWith(Keys.hmacShaKeyFor(secretKey))
                .build()
                .parseSignedClaims(token);
    }

    public Long getUserIdFromToken(Jws<Claims> jws) {
        return Long.parseLong(jws.getPayload().getSubject());
    }

    public Instant getIssuedAtFromToken(Jws<Claims> jws) {
        Date iat = jws.getPayload().getIssuedAt();
        return iat == null ? null : iat.toInstant();
    }

    public long getAccessValiditySeconds() {
        return accessValidityMs / 1000;
    }

}
