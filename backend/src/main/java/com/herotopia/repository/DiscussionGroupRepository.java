package com.herotopia.repository;

import com.herotopia.entity.DiscussionGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DiscussionGroupRepository extends JpaRepository<DiscussionGroup, Long> {
    List<DiscussionGroup> findByIsPrivate(Boolean isPrivate);

    List<DiscussionGroup> findByCreatedById(Long userId);
}
