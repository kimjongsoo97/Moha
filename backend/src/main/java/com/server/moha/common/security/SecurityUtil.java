package com.server.moha.common.security;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.Optional;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public class SecurityUtil {

    private static Optional<AuthPrincipal> getCurrentPrincipal() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if(authentication == null) return Optional.empty();
        Object principal = authentication.getPrincipal();
        if(principal instanceof AuthPrincipal) {
            return Optional.of((AuthPrincipal) principal);
        }
        return Optional.empty();
    }

    public static AuthPrincipal getCurrentPrincipalOrThrow() {
        return getCurrentPrincipal()
                .orElseThrow(() -> new CustomException(ErrorCode.UNAUTHORIZED));
    }

    public static Long getCurrentUserIdOrThrow() {
        return getCurrentPrincipalOrThrow().getUserId();
    }
}
