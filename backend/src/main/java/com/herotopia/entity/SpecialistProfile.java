package com.herotopia.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "specialist_profiles")
@Data
public class SpecialistProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String specialization;

    @Column(columnDefinition = "TEXT")
    private String credentials;

    @Column(columnDefinition = "TEXT")
    private String availability;
}
