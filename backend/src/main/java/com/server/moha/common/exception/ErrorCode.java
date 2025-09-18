package com.server.moha.common.exception;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.HttpStatus;

@AllArgsConstructor
@Getter
public enum ErrorCode {
    BAD_REQUEST(HttpStatus.BAD_REQUEST, "잘못된 요청입니다."),
    NOT_FOUND(HttpStatus.NOT_FOUND, "리소스를 찾을 수 없습니다."),
    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "서버 오류가 발생했습니다."),

    // auth
    DUPLICATED_EMAIL(HttpStatus.CONFLICT, "이미 존재하는 이메일입니다."),
    DUPLICATED_NICKNAME(HttpStatus.CONFLICT, "이미 존재하는 닉네임입니다."),
    INVALID_CREDENTIALS(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다."),
    INACTIVE_USER(HttpStatus.FORBIDDEN, "비활성화된 계정입니다."),
    USER_NOT_FOUND(HttpStatus.NOT_FOUND, "해당 유저를 찾을 수 없습니다."),
    UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "인증이 필요합니다."),

    // user
    PASSWORD_NOT_SET_FOR_OAUTH_USER(HttpStatus.UNPROCESSABLE_ENTITY, "소셜 로그인 계정은 패스워드를 사용할 수 없습니다."),
    INVALID_PASSWORD(HttpStatus.BAD_REQUEST, "비밀번호가 일치하지 않습니다."),

    // onboarding
    ONBOARDING_ALREADY_EXISTS(HttpStatus.CONFLICT, "온보딩 결과가 이미 존재합니다."),
    ONBOARDING_NOT_FOUND(HttpStatus.NOT_FOUND,"온보딩 결과가 존재하지 않습니다."),

    //myPage
    NICKNAME_EMPTY(HttpStatus.BAD_REQUEST, "닉네임은 공백 불가"),
    NOT_LOCAL_ACCOUNT(HttpStatus.FORBIDDEN, "LOCAL 계정만 비밀번호를 변경할 수 있습니다."),
    INVALID_CURRENT_PASSWORD(HttpStatus.UNAUTHORIZED, "현재 비밀번호가 올바르지 않습니다."),
    SAME_AS_OLD_PASSWORD(HttpStatus.BAD_REQUEST, "기존 비밀번호와 동일합니다."),

    // movies
    MOVIE_NOT_FOUND(HttpStatus.NOT_FOUND, "해당 영화를 찾을 수 없습니다."),
    GENRE_NOT_FOUND(HttpStatus.NOT_FOUND, "해당 장르를 찾을 수 없습니다."),
    SEARCH_NOT_FOUND(HttpStatus.NO_CONTENT , "해당 검색어에 해당하는 영화가 없습니다"),
    SEARCH_ERROR(HttpStatus.BAD_REQUEST,"검색 중 오류가 발생했습니다."),
    DATA_MAPPING_ERROR(HttpStatus.NO_CONTENT, "데이터 변환 중 오류가 발생했습니다."),
    SEARCH_KEYWORD_TOO_SHORT(HttpStatus.BAD_REQUEST,"검색어가 너무 짧습니다 두글자 이상 입력해주세요"),

    // rating
    INVALID_RATING(HttpStatus.BAD_REQUEST, "영화 평가 점수는 0.5점~5점 사이여야 합니다."),

    // chemistry
    SELF_SEARCH_NOT_ALLOWED(HttpStatus.BAD_REQUEST, "SELF_SEARCH_NOT_ALLOWED"),

    // profile
    PROFILE_REANALYSIS_NOT_ALLOWED(HttpStatus.CONFLICT, "프로필 업데이트가 가능한 상태가 아닙니다."),
    UPSTREAM_PY_SERVICE_ERROR(HttpStatus.BAD_GATEWAY, "외부 분석 서버 호출에 실패했습니다.");

    private final HttpStatus status;
    private final String message;
}
