package com.server.moha.common.properties;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "level")
public class LevelProperties {
    private double start = 12.0;
    private double linear = 6.5;
    private double quad = 1.5;
    private int maxLevel = 30;

    public long required(int level) {
        double x = level - 1.0;
        double v = start + linear * x + quad * x * x;
        return (long) Math.ceil(v);
    }
}
