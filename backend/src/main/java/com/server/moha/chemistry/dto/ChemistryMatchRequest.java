package com.server.moha.chemistry.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ChemistryMatchRequest {
    @NotBlank
    @Email
    private String email;   // 파트너 이메일
    private String comment; // optional
}
