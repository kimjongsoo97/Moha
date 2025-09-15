package com.server.moha.common.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

public final class CursorUtil {
    private static final ObjectMapper M = new ObjectMapper()
            .registerModule(new JavaTimeModule())
            .disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);

    private CursorUtil() {}

    /** 객체 -> URL-safe Base64(JSON) */
    public static String encode(Object payload) {
        try {
            byte[] json = M.writeValueAsBytes(payload);
            return Base64.getUrlEncoder().withoutPadding().encodeToString(json);
        } catch (Exception e) {
            throw new IllegalArgumentException("Failed to encode cursor", e);
        }
    }

    /** URL-safe Base64(JSON) -> 객체, 잘못된 값은 null */
    public static <T> T decode(String token, Class<T> type) {
        if (token == null || token.isBlank()) return null;
        try {
            byte[] bytes = Base64.getUrlDecoder().decode(token.getBytes(StandardCharsets.UTF_8));
            return M.readValue(bytes, type);
        } catch (Exception e) {
            return null; // 실패 내성
        }
    }
}
