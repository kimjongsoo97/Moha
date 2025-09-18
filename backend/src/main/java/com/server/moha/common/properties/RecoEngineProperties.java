package com.server.moha.common.properties;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "external.recoengine")
public class RecoEngineProperties {
    private String baseUrl;
}
