package com.jdeckermusic.api.repository;

import com.jdeckermusic.api.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findAllByOrderByStartDateAsc();

    List<Event> findByEndDateGreaterThanEqualOrderByStartDateAsc(LocalDateTime now);

    List<Event> findByEndDateLessThanOrderByStartDateDesc(LocalDateTime now);
}
