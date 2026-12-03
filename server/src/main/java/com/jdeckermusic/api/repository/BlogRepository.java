package com.jdeckermusic.api.repository;

import com.jdeckermusic.api.model.Blog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BlogRepository extends JpaRepository<Blog, Long> {
    List<Blog> findAllByOrderByPostDateDesc();
}
