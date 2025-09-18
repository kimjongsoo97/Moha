package com.server.moha.chemistry.dto;


import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL) // null 필드 제외
public class ChemistryPreviewResponse {

    private String email;
    private String nickname;

    @JsonInclude(JsonInclude.Include.NON_EMPTY) // 빈 문자열일 경우 제외
    private String profileUrl;

    @JsonInclude(JsonInclude.Include.NON_EMPTY) // 빈 리스트일 경우 제외
    private List<String> hashtags;
}
