package com.server.moha.profiles.dto;

import lombok.*;

import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserInfoResponse {
    private String oneLiner;
    private Map<String, Boolean> hashtags;
    private Map<String, Double> genreScores;
}