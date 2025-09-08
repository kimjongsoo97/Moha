package com.server.moha.common.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponseDTO<T> {

    private boolean success;
    private T data;
    private String message;

    // 성공 응답 (데이터 포함)
    public static <T> ApiResponseDTO<T> success(T data) {
        return new ApiResponseDTO<>(true, data, null);
    }

    // 성공 응답 (데이터 없이 메시지만)
    public static <T> ApiResponseDTO<T> successMessage(String message) {
        return new ApiResponseDTO<>(true, null, message);
    }

    // 실패 응답
    public static <T> ApiResponseDTO<T> fail(String message) {
        return new ApiResponseDTO<>(false, null, message);
    }
}