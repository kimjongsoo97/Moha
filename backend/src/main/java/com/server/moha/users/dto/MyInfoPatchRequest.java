package com.server.moha.users.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.Map;

@Getter
@Setter
public class MyInfoPatchRequest {
    private String nickname;
    private Map<String, Boolean> hashtags;
    private Boolean showMyRating;
}
