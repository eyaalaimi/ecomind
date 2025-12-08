package com.herotopia.repository;

import com.herotopia.entity.InitiativeParticipant;
import com.herotopia.entity.InitiativeParticipantId;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InitiativeParticipantRepository extends JpaRepository<InitiativeParticipant, InitiativeParticipantId> {
    List<InitiativeParticipant> findByInitiativeId(Long initiativeId);

    List<InitiativeParticipant> findByUserId(Long userId);
}
