package com.jdeckermusic.api.service;

import com.jdeckermusic.api.config.AppProperties;
import com.jdeckermusic.api.model.Blog;
import com.jdeckermusic.api.model.Event;
import com.jdeckermusic.api.model.User;
import com.jdeckermusic.api.repository.BlogRepository;
import com.jdeckermusic.api.repository.EventRepository;
import com.jdeckermusic.api.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

/**
 * Creates the first admin account when the users table is empty and a password
 * is configured (APP_ADMIN_PASSWORD), and optionally some sample content.
 */
@Component
public class DataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final AppProperties props;
    private final UserRepository users;
    private final BlogRepository blogs;
    private final EventRepository events;
    private final PasswordEncoder encoder;
    private final Clock clock;

    public DataSeeder(AppProperties props, UserRepository users, BlogRepository blogs,
                      EventRepository events, PasswordEncoder encoder, Clock clock) {
        this.props = props;
        this.users = users;
        this.blogs = blogs;
        this.events = events;
        this.encoder = encoder;
        this.clock = clock;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedAdmin();
        if (props.seedSampleData()) {
            seedSamples();
        }
    }

    private void seedAdmin() {
        if (users.count() > 0) {
            return;
        }
        AppProperties.Admin admin = props.admin();
        if (admin.password() == null || admin.password().isBlank()) {
            log.warn("No users exist and APP_ADMIN_PASSWORD is not set; nobody can log in.");
            return;
        }
        users.save(new User(admin.username(), admin.name(), encoder.encode(admin.password())));
        log.info("Created admin user '{}'", admin.username());
    }

    private void seedSamples() {
        if (blogs.count() == 0) {
            blogs.save(new Blog("Welcome to the new site",
                    "The website has been rebuilt from the ground up.\n\n"
                            + "You can find upcoming performances on the Events page.",
                    Instant.now(clock).minus(2, ChronoUnit.DAYS)));
        }
        if (events.count() == 0) {
            LocalDateTime now = LocalDateTime.now(clock).truncatedTo(ChronoUnit.HOURS);
            events.save(new Event("Sample upcoming event (log in to delete)", "Columbus, OH", "", false,
                    now.plusDays(21), now.plusDays(21)));
            events.save(new Event("Sample past multi-day event", "Columbus, OH", "", true,
                    now.minusDays(60), now.minusDays(56)));
        }
    }
}
