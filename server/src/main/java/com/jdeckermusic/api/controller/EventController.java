package com.jdeckermusic.api.controller;

import com.jdeckermusic.api.dto.EventRequest;
import com.jdeckermusic.api.dto.EventResponse;
import com.jdeckermusic.api.service.EventService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService service;

    public EventController(EventService service) {
        this.service = service;
    }

    /** GET /api/events, /api/events?when=upcoming, /api/events?when=past */
    @GetMapping
    public List<EventResponse> list(@RequestParam(required = false) String when) {
        return service.list(when);
    }

    @GetMapping("/{id}")
    public EventResponse one(@PathVariable long id) {
        return service.byId(id);
    }

    @PostMapping(consumes = "application/json")
    @ResponseStatus(HttpStatus.CREATED)
    public EventResponse create(@Valid @RequestBody EventRequest request) {
        return service.create(request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable long id) {
        service.delete(id);
    }
}
