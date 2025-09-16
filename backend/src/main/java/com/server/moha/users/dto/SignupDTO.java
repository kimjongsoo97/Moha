package com.server.moha.users.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SignupDTO {
    @Email(message = "올바른 이메일 형식이 아닙니다.")
    @NotBlank(message = "이메일은 비워둘 수 없습니다.")
    private String email;

    @NotBlank(message = "비밀번호는 비워둘 수 없습니다.")
    @Size(min = 8, max = 64, message = "비밀번호는 8~64자 이내여야 합니다.")
    @Pattern(regexp = "^[0-9a-zA-Z~!@#$%^&*()_\\-+=]+$",
            message = "비밀번호는 영문 대소문자, 숫자, 특수문자(~!@#$%^&*()_-+=)로만 구성해야 합니다.")
    private String password;

    @NotBlank(message = "비밀번호 확인은 비워둘 수 없습니다.")
    private String confirmPassword;

    @Pattern(
            regexp = "^$|^[가-힣a-zA-Z0-9]{2,12}$",
            message = "닉네임은 2~12자의 한글, 영어, 숫자만 사용할 수 있습니다."
    )
    private String nickname;

    private String onboardingType;
    private String profileUrl;
    private List<String> hashtag;
    private String oneLiner;

    @AssertTrue(message = "비밀번호와 비밀번호 확인이 일치하지 않습니다.")
    public boolean isPasswordConfirmed() {
        return password != null && password.equals(confirmPassword);
    }
}
