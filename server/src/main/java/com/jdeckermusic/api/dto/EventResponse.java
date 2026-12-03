package com.jdeckermusic.api.dto;

import com.jdeckermusic.api.model.Event;

import java.time.LocalDateTime;

public record EventResponse(Long id, String name, String location, String link, boolean multiDay,
                            LocalDateTime startDate, LocalDateTime endDate) {
    public static EventResponse from(Event e) {
        return new EventResponse(e.getId(), e.getName(), e.getLocation(), e.getLink(), e.isMultiDay(),
                e.getStartDate(), e.getEndDate());
    }
}
