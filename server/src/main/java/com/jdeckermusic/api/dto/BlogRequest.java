package com.jdeckermusic.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record BlogRequest(
        @NotBlank @Size(max = 300) String title,
        @NotBlank @Size(max = 100_000) String content) {
}
