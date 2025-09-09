package com.server.moha.common.exception;

import lombok.Getter;

@Getter
public class CustomException extends RuntimeException {
    private final ErrorCode errorCode;

    public CustomException(ErrorCode errorCode) {
        super(errorCode.getMessage());
        this.errorCode = errorCode;
    }

    /**
     *  errorCode enum에 별도의 메시지 커스텀이 필요할 경우 사용하는 CustomException
     *  @param errorCode 에러 코드 enum
     *  @param message 변경할 커스텀 메시지
     *  */
    public CustomException(ErrorCode errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }
}
