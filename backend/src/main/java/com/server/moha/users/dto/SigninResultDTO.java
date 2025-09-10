package com.server.moha.users.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SigninResultDTO {
    private final SigninResDTO userInfo;
    private final String accessToken;
    private final int expiresInSec;
}
