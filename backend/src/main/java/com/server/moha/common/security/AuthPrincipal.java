package com.server.moha.common.security;

import lombok.Getter;

import java.io.Serializable;

@Getter
public class AuthPrincipal implements Serializable {
    private final Long userId;
    private final String email;
    private final String nickname;

    public AuthPrincipal(Long userId, String email, String nickname) {
        this.userId = userId;
        this.email = email;
        this.nickname = nickname;
    }
}
