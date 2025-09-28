package com.server.moha.users.dto;

import lombok.*;

import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MyInfoResponse {

    private String email;
    private String nickname;
    private String profileUrl;
    private Map<String, Boolean> hashtags;
    private boolean showMyRating;
    private String type;

}
