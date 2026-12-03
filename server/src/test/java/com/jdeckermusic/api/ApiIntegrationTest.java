package com.jdeckermusic.api;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import jakarta.servlet.http.Cookie;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:test-${random.uuid};MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DEFAULT_NULL_ORDERING=HIGH",
        "app.admin.username=josh",
        "app.admin.password=correct-horse",
        "app.seed-sample-data=false",
})
@AutoConfigureMockMvc
class ApiIntegrationTest {

    @Autowired
    MockMvc mvc;

    private Cookie login() throws Exception {
        MvcResult result = mvc.perform(post("/api/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"josh\",\"password\":\"correct-horse\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("josh"))
                .andExpect(jsonPath("$.password").doesNotExist())
                .andReturn();
        Cookie cookie = result.getResponse().getCookie("JOSHSITE_SESSION");
        assertThat(cookie).isNotNull();
        assertThat(cookie.isHttpOnly()).isTrue();
        return cookie;
    }

    @Test
    void healthIsPublic() throws Exception {
        mvc.perform(get("/actuator/health")).andExpect(status().isOk());
    }

    @Test
    void badCredentialsAre401() throws Exception {
        mvc.perform(post("/api/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"josh\",\"password\":\"nope\"}"))
                .andExpect(status().isUnauthorized());
        mvc.perform(get("/api/me")).andExpect(status().isUnauthorized());
    }

    @Test
    void writesRequireLogin() throws Exception {
        mvc.perform(post("/api/blog").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"t\",\"content\":\"c\"}"))
                .andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/events/1")).andExpect(status().isUnauthorized());
    }

    @Test
    void blogLifecycle() throws Exception {
        Cookie session = login();
        mvc.perform(get("/api/me").cookie(session)).andExpect(jsonPath("$.name").exists());

        String body = mvc.perform(post("/api/blog").cookie(session).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"  Hello  \",\"content\":\"Line one\\n\\nLine two\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("Hello"))
                .andExpect(jsonPath("$.postDate").exists())
                .andReturn().getResponse().getContentAsString();
        String id = body.replaceAll(".*\"id\":(\\d+).*", "$1");

        mvc.perform(get("/api/blog")).andExpect(jsonPath("$[0].title").value("Hello"));
        mvc.perform(get("/api/blog/" + id)).andExpect(jsonPath("$.content").value("Line one\n\nLine two"));
        mvc.perform(delete("/api/blog/" + id).cookie(session)).andExpect(status().isNoContent());
        mvc.perform(get("/api/blog/" + id)).andExpect(status().isNotFound());

        mvc.perform(post("/api/logout").cookie(session)).andExpect(status().isNoContent());
        mvc.perform(get("/api/me").cookie(session)).andExpect(status().isUnauthorized());
    }

    @Test
    void eventsSplitUpcomingAndPast() throws Exception {
        Cookie session = login();
        mvc.perform(post("/api/events").cookie(session).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Old gig\",\"startDate\":\"2020-01-01T19:30\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.endDate").value("2020-01-01T19:30:00"));
        mvc.perform(post("/api/events").cookie(session).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Long series\",\"multiDay\":true,\"startDate\":\"2020-01-01T19:30\","
                                + "\"endDate\":\"2999-01-01T19:30\",\"link\":\"https://example.com\"}"))
                .andExpect(status().isCreated());

        mvc.perform(get("/api/events?when=upcoming")).andExpect(jsonPath("$[*].name").value("Long series"));
        mvc.perform(get("/api/events?when=past")).andExpect(jsonPath("$[*].name").value("Old gig"));
        mvc.perform(get("/api/events?when=bogus")).andExpect(status().isBadRequest());
    }

    @Test
    void eventValidation() throws Exception {
        Cookie session = login();
        mvc.perform(post("/api/events").cookie(session).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"x\",\"startDate\":\"2026-01-01T19:30\",\"link\":\"javascript:alert(1)\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.link").exists());
        mvc.perform(post("/api/events").cookie(session).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"x\",\"multiDay\":true,\"startDate\":\"2026-01-05T19:30\",\"endDate\":\"2026-01-01T19:30\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void corsAllowsOnlyTheSite() throws Exception {
        mvc.perform(options("/api/blog").header("Origin", "http://localhost:3065")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:3065"))
                .andExpect(header().string("Access-Control-Allow-Credentials", "true"));
        mvc.perform(options("/api/blog").header("Origin", "https://evil.example")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isForbidden());
    }
}
