package com.jdeckermusic.api.service;

import com.jdeckermusic.api.dto.BlogRequest;
import com.jdeckermusic.api.dto.BlogResponse;
import com.jdeckermusic.api.model.Blog;
import com.jdeckermusic.api.repository.BlogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Instant;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class BlogService {

    private final BlogRepository repository;
    private final Clock clock;

    public BlogService(BlogRepository repository, Clock clock) {
        this.repository = repository;
        this.clock = clock;
    }

    public List<BlogResponse> all() {
        return repository.findAllByOrderByPostDateDesc().stream().map(BlogResponse::from).toList();
    }

    public BlogResponse byId(long id) {
        return repository.findById(id).map(BlogResponse::from)
                .orElseThrow(() -> new NotFoundException("Blog post " + id + " not found"));
    }

    @Transactional
    public BlogResponse create(BlogRequest request) {
        Blog blog = new Blog(request.title().trim(), request.content(), Instant.now(clock));
        return BlogResponse.from(repository.save(blog));
    }

    @Transactional
    public void delete(long id) {
        if (!repository.existsById(id)) {
            throw new NotFoundException("Blog post " + id + " not found");
        }
        repository.deleteById(id);
    }
}
