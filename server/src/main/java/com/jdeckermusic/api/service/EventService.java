package com.jdeckermusic.api.service;

import com.jdeckermusic.api.dto.EventRequest;
import com.jdeckermusic.api.dto.EventResponse;
import com.jdeckermusic.api.model.Event;
import com.jdeckermusic.api.repository.EventRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class EventService {

    private final EventRepository repository;
    private final Clock clock;

    public EventService(EventRepository repository, Clock clock) {
        this.repository = repository;
        this.clock = clock;
    }

    /** when = null -> all, "upcoming" -> end date not passed, "past" -> end date passed. */
    public List<EventResponse> list(String when) {
        LocalDateTime now = LocalDateTime.now(clock);
        List<Event> events = switch (when == null ? "" : when) {
            case "upcoming" -> repository.findByEndDateGreaterThanEqualOrderByStartDateAsc(now);
            case "past" -> repository.findByEndDateLessThanOrderByStartDateDesc(now);
            case "" -> repository.findAllByOrderByStartDateAsc();
            default -> throw new IllegalArgumentException("when must be 'upcoming' or 'past'");
        };
        return events.stream().map(EventResponse::from).toList();
    }

    public EventResponse byId(long id) {
        return repository.findById(id).map(EventResponse::from)
                .orElseThrow(() -> new NotFoundException("Event " + id + " not found"));
    }

    @Transactional
    public EventResponse create(EventRequest r) {
        Event event = new Event(
                r.name().trim(),
                r.location() == null ? "" : r.location().trim(),
                r.link() == null ? "" : r.link().trim(),
                r.multiDay(),
                r.startDate(),
                r.effectiveEndDate());
        return EventResponse.from(repository.save(event));
    }

    @Transactional
    public void delete(long id) {
        if (!repository.existsById(id)) {
            throw new NotFoundException("Event " + id + " not found");
        }
        repository.deleteById(id);
    }
}
