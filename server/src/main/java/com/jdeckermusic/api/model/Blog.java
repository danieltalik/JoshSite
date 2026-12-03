package com.jdeckermusic.api.model;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "blog")
public class Blog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "post_date", nullable = false)
    private Instant postDate;

    protected Blog() {
    }

    public Blog(String title, String content, Instant postDate) {
        this.title = title;
        this.content = content;
        this.postDate = postDate;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getContent() { return content; }
    public Instant getPostDate() { return postDate; }
}
