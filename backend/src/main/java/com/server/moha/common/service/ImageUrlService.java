package com.server.moha.common.service;

import com.server.moha.common.properties.ImageProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ImageUrlService {

    private final ImageProperties props;

    public String build(String filePath, String type) {
        if (filePath == null || filePath.isBlank()) {
            return props.fallback().getOrDefault(type, "/images/default.jpg");
        }
        if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
            return filePath;
        }
        String normalized = filePath.startsWith("/") ? filePath : "/" + filePath;
        return props.baseUrl() + props.defaultSize() + normalized;
    }

    public String poster(String path)   {
        return build(path, "poster");
    }

    public String backdrop(String path) {
        return build(path, "backdrop");
    }
}