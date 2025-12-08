package com.herotopia.controller;

import com.herotopia.entity.Initiative;
import com.herotopia.entity.InitiativeParticipant;
import com.herotopia.entity.User;
import com.herotopia.repository.UserRepository;
import com.herotopia.security.services.UserDetailsImpl;
import com.herotopia.service.InitiativeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/initiatives")
public class InitiativeController {
    @Autowired
    private InitiativeService initiativeService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Initiative>> getAllInitiatives() {
        return ResponseEntity.ok(initiativeService.getAllInitiatives());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Initiative> getInitiativeById(@PathVariable Long id) {
        return initiativeService.getInitiativeById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/participants")
    public ResponseEntity<List<InitiativeParticipant>> getParticipants(@PathVariable Long id) {
        return ResponseEntity.ok(initiativeService.getParticipants(id));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Initiative> createInitiative(@RequestBody Initiative initiative,
            Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User organizer = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        initiative.setOrganizer(organizer);
        return ResponseEntity.ok(initiativeService.createInitiative(initiative));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Initiative> updateInitiative(@PathVariable Long id, @RequestBody Initiative initiative) {
        return ResponseEntity.ok(initiativeService.updateInitiative(id, initiative));
    }

    @PostMapping("/{id}/join")
    public ResponseEntity<?> joinInitiative(@PathVariable Long id, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        initiativeService.joinInitiative(id, userDetails.getId());
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<?> deleteInitiative(@PathVariable Long id) {
        initiativeService.deleteInitiative(id);
        return ResponseEntity.ok().build();
    }
}
