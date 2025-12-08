package com.herotopia.repository;

import com.herotopia.entity.Initiative;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InitiativeRepository extends JpaRepository<Initiative, Long> {
    List<Initiative> findByOrganizerId(Long organizerId);
}
