package com.server.moha.users.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SigninResDTO {
    private String tokentype;
    private String accessToken;
    private long expiresIn;
    private UserBrief user;

    @Getter
    @AllArgsConstructor
    public static class UserBrief {
        private String nickname;
        private String type;
    }
}
