package com.server.moha.common.security;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jws;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    private static final String BEARER = "Bearer ";
    private static final String AT_COOKIE = "AT";

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) throws ServletException, IOException {
        if (SecurityContextHolder.getContext().getAuthentication() != null) {
            chain.doFilter(req, res);
            return;
        }

        String token = null;
        String auth = req.getHeader("Authorization");

        if(auth != null && auth.regionMatches(true, 0, BEARER, 0, BEARER.length())) {
            token = auth.substring(BEARER.length()).trim();
            if (token.isEmpty()) { // Bearer는 있는데 토큰이 빈 경우만 invalid 플래그
                requestSetAttr(req, "jwt_error", "invalid");
                chain.doFilter(req, res);
                return;
            }
        }

        if (token == null) {
            Cookie[] cookies = req.getCookies();
            if (cookies != null) {
                for (Cookie c : cookies) {
                    if (AT_COOKIE.equals(c.getName())) {
                        token = c.getValue();
                        break;
                    }
                }
            }
        }

        if (token == null || token.isBlank()) {
            chain.doFilter(req, res);
            return;
        }

        try {
            Jws<Claims> jws = jwtUtil.parseAndValidate(token);
            Long userId = jwtUtil.getUserIdFromToken(jws);

            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

            if(Boolean.FALSE.equals(user.getIsActive())) {
                throw new CustomException(ErrorCode.INACTIVE_USER);
            }

            AuthPrincipal principal = new AuthPrincipal(
                    user.getUserId(),
                    user.getEmail(),
                    user.getNickname()
            );

            UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(principal, null, Collections.emptyList());

            SecurityContextHolder.getContext().setAuthentication(authentication);
        } catch (ExpiredJwtException e) {
            requestSetAttr(req, "jwt_error", "expired");
        } catch (JwtException | IllegalArgumentException | CustomException e) {
            requestSetAttr(req, "jwt_error", "invalid");
        }

        chain.doFilter(req, res);
    }

    private void requestSetAttr(HttpServletRequest req, String key, String value) {
        req.setAttribute(key, value);
    }
}
