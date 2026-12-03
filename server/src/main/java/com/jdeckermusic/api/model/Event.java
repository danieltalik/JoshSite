package com.jdeckermusic.api.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

/** Start/end are wall-clock times as entered by the admin (no time zone), as in the old site. */
@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private String link;

    @Column(name = "multi_day", nullable = false)
    private boolean multiDay;

    @Column(name = "start_date", nullable = false)
    private LocalDateTime startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDateTime endDate;

    protected Event() {
    }

    public Event(String name, String location, String link, boolean multiDay,
                 LocalDateTime startDate, LocalDateTime endDate) {
        this.name = name;
        this.location = location;
        this.link = link;
        this.multiDay = multiDay;
        this.startDate = startDate;
        this.endDate = endDate;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getLocation() { return location; }
    public String getLink() { return link; }
    public boolean isMultiDay() { return multiDay; }
    public LocalDateTime getStartDate() { return startDate; }
    public LocalDateTime getEndDate() { return endDate; }
}
