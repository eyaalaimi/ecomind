package com.herotopia.repository;

import com.herotopia.entity.SpecialistProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SpecialistProfileRepository extends JpaRepository<SpecialistProfile, Long> {
    Optional<SpecialistProfile> findByUserId(Long userId);

    List<SpecialistProfile> findBySpecialization(String specialization);
}
