package com.server.moha.common.properties;

import jakarta.validation.constraints.NotBlank;
import org.hibernate.validator.constraints.URL;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

import java.util.Map;

@Validated
@ConfigurationProperties(prefix = "app.tmdb.image")
public record ImageProperties(
        @URL @NotBlank
        String baseUrl,

        @NotBlank
        String defaultSize,

        Map<String, String> fallback // poster / backdrop
) {}
