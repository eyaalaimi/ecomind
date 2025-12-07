package com.herotopia.service;

import com.herotopia.entity.Initiative;
import com.herotopia.entity.InitiativeParticipant;
import com.herotopia.entity.InitiativeParticipantId;
import com.herotopia.entity.User;
import com.herotopia.repository.InitiativeParticipantRepository;
import com.herotopia.repository.InitiativeRepository;
import com.herotopia.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class InitiativeService {
    @Autowired
    private InitiativeRepository initiativeRepository;

    @Autowired
    private InitiativeParticipantRepository participantRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Initiative> getAllInitiatives() {
        return initiativeRepository.findAll();
    }

    public Optional<Initiative> getInitiativeById(Long id) {
        return initiativeRepository.findById(id);
    }

    public Initiative createInitiative(Initiative initiative) {
        return initiativeRepository.save(initiative);
    }

    public Initiative updateInitiative(Long id, Initiative initiativeDetails) {
        Initiative initiative = initiativeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Initiative not found"));

        initiative.setTitle(initiativeDetails.getTitle());
        initiative.setDescription(initiativeDetails.getDescription());
        initiative.setLocation(initiativeDetails.getLocation());
        initiative.setDateTime(initiativeDetails.getDateTime());
        initiative.setGreenPointsReward(initiativeDetails.getGreenPointsReward());

        return initiativeRepository.save(initiative);
    }

    public void joinInitiative(Long initiativeId, Long userId) {
        Initiative initiative = initiativeRepository.findById(initiativeId)
                .orElseThrow(() -> new RuntimeException("Initiative not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        InitiativeParticipant participant = new InitiativeParticipant();
        participant.setId(new InitiativeParticipantId(initiativeId, userId));
        participant.setInitiative(initiative);
        participant.setUser(user);

        participantRepository.save(participant);

        // Award green points
        user.setGreenPoints(user.getGreenPoints() + initiative.getGreenPointsReward());
        userRepository.save(user);
    }

    public List<InitiativeParticipant> getParticipants(Long initiativeId) {
        return participantRepository.findByInitiativeId(initiativeId);
    }

    public void deleteInitiative(Long id) {
        initiativeRepository.deleteById(id);
    }
}
