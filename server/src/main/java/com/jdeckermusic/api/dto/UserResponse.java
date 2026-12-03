package com.jdeckermusic.api.dto;

import com.jdeckermusic.api.model.User;

public record UserResponse(Long id, String username, String name) {
    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getUsername(), u.getName());
    }
}
