package com.server.moha.chemistry.dto;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OtherUserResponse {
    private int myLevel;                    // 요청자 레벨
    private OtherProfileDTO otherUser; // 상대 프로필
}
