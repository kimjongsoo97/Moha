package com.server.moha.common.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.server.moha.common.dto.ApiResponseDTO;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void commence(HttpServletRequest req, HttpServletResponse res, AuthenticationException e) throws IOException {
        res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        res.setContentType("application/json;charset=UTF-8");

        String reason = null;
        Object attr = req.getAttribute("jwt_error");
        if (attr instanceof String) {
            reason = (String) attr;
        }

        String message = "인증이 필요합니다.";
        if ("expired".equals(reason)) {
            message = "토큰이 만료되었습니다.";
        } else if ("invalid".equals(reason)) {
            message = "유효하지 않은 토큰입니다.";
        }

        ApiResponseDTO<Void> body = ApiResponseDTO.fail(message);
        String json = objectMapper.writeValueAsString(body);

        res.getWriter().write(json);
    }
}
