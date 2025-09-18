package com.server.moha.users.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class SignoutRequest {
    @NotBlank(message = "회원 탈퇴를 위해 비밀번호를 확인해 주세요.")
    private String password;
}
