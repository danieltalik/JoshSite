package com.jdeckermusic.api.controller;

import com.jdeckermusic.api.dto.BlogRequest;
import com.jdeckermusic.api.dto.BlogResponse;
import com.jdeckermusic.api.service.BlogService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blog")
public class BlogController {

    private final BlogService service;

    public BlogController(BlogService service) {
        this.service = service;
    }

    @GetMapping
    public List<BlogResponse> all() {
        return service.all();
    }

    @GetMapping("/{id}")
    public BlogResponse one(@PathVariable long id) {
        return service.byId(id);
    }

    @PostMapping(consumes = "application/json")
    @ResponseStatus(HttpStatus.CREATED)
    public BlogResponse create(@Valid @RequestBody BlogRequest request) {
        return service.create(request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable long id) {
        service.delete(id);
    }
}
