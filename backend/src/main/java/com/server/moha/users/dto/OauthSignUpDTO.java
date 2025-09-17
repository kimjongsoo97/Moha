package com.server.moha.users.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OauthSignUpDTO {
    private String onboardingType;
    private String profileUrl;
    private String oneLiner;
    private List<String> hashtag;
}
