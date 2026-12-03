package com.jdeckermusic.api.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public record EventRequest(
        @NotBlank @Size(max = 300) String name,
        @Size(max = 300) String location,
        // Only http(s) links: the site renders this as an href.
        @Size(max = 2000) @Pattern(regexp = "^$|^https?://\\S+$", message = "must be an http(s) URL") String link,
        boolean multiDay,
        @NotNull LocalDateTime startDate,
        LocalDateTime endDate) {

    /** Single-day events (or a missing end date) end when they start, as in the old EventsDAO. */
    public LocalDateTime effectiveEndDate() {
        return multiDay && endDate != null ? endDate : startDate;
    }

    @AssertTrue(message = "endDate must not be before startDate")
    public boolean isEndDateValid() {
        return startDate == null || !effectiveEndDate().isBefore(startDate);
    }
}
