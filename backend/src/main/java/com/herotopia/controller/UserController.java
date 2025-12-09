package com.herotopia.controller;

import com.herotopia.entity.User;
import com.herotopia.repository.*;
import com.herotopia.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private InitiativeParticipantRepository initiativeParticipantRepository;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(null); // Don't send password
        return ResponseEntity.ok(user);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(null); // Don't send password
        return ResponseEntity.ok(user);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        users.forEach(user -> user.setPassword(null));
        return ResponseEntity.ok(users);
    }

    @GetMapping("/specialists")
    public ResponseEntity<List<User>> getSpecialists() {
        List<User> users = userRepository.findAll();
        List<User> specialists = users.stream()
                .filter(user -> user.getRole() == com.herotopia.entity.Role.SPECIALIST)
                .peek(user -> user.setPassword(null))
                .collect(java.util.stream.Collectors.toList());
        return ResponseEntity.ok(specialists);
    }

    @PutMapping("/me")
    public ResponseEntity<User> updateProfile(@RequestBody User userDetails, Authentication authentication) {
        UserDetailsImpl userDetailsImpl = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetailsImpl.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (userDetails.getBio() != null) {
            user.setBio(userDetails.getBio());
        }
        if (userDetails.getPhotoUrl() != null) {
            user.setPhotoUrl(userDetails.getPhotoUrl());
        }

        User updatedUser = userRepository.save(user);
        updatedUser.setPassword(null);
        return ResponseEntity.ok(updatedUser);
    }

    @GetMapping("/me/stats")
    public ResponseEntity<Map<String, Object>> getUserStats(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Long userId = userDetails.getId();

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Map<String, Object> stats = new HashMap<>();
        stats.put("greenPoints", user.getGreenPoints() != null ? user.getGreenPoints() : 0);
        stats.put("forumPosts", postRepository.findByUserId(userId).size());
        stats.put("initiativesJoined", initiativeParticipantRepository.findByUserId(userId).size());
        stats.put("orders", orderRepository.findByBuyerId(userId).size());

        return ResponseEntity.ok(stats);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
