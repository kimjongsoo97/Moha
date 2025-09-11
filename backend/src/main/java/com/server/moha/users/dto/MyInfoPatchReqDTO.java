package com.server.moha.users.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.Map;

@Getter
@Setter
public class MyInfoPatchReqDTO {
    private String nickname;
    private Map<String, Boolean> hashtags;
    private Boolean showMyRating;
}
