package com.jdeckermusic.api.dto;

import com.jdeckermusic.api.model.Blog;

import java.time.Instant;

public record BlogResponse(Long id, String title, String content, Instant postDate) {
    public static BlogResponse from(Blog b) {
        return new BlogResponse(b.getId(), b.getTitle(), b.getContent(), b.getPostDate());
    }
}
