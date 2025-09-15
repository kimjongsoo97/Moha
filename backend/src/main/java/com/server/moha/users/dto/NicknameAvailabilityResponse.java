package com.server.moha.users.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class NicknameAvailabilityResponse {
    private boolean available;
}
