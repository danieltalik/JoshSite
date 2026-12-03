package com.jdeckermusic.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class JoshSiteApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(JoshSiteApiApplication.class, args);
    }
}
