package com.jdeckermusic.api.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Clock;

@Configuration
public class ClockConfig {

    /** Injected so services are testable; set TZ on the container to control "now" for events. */
    @Bean
    Clock clock() {
        return Clock.systemDefaultZone();
    }
}
