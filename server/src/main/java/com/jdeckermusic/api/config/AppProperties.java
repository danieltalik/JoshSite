package com.jdeckermusic.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.bind.DefaultValue;

import java.util.List;

@ConfigurationProperties(prefix = "app")
public record AppProperties(Cors cors, Admin admin, @DefaultValue("false") boolean seedSampleData) {

    public record Cors(List<String> allowedOrigins) {
    }

    public record Admin(String username, String name, String password) {
    }
}
