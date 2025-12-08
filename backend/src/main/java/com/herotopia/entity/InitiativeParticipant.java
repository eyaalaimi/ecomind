package com.herotopia.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "initiative_participants")
@Data
public class InitiativeParticipant {
    @EmbeddedId
    private InitiativeParticipantId id;

    @ManyToOne
    @MapsId("initiativeId")
    @JoinColumn(name = "initiative_id")
    private Initiative initiative;

    @ManyToOne
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "joined_at")
    private LocalDateTime joinedAt;

    @PrePersist
    protected void onCreate() {
        joinedAt = LocalDateTime.now();
    }
}
