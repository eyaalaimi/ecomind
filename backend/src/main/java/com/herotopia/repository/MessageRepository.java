package com.herotopia.repository;

import com.herotopia.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {
    @Query("SELECT m FROM Message m WHERE (m.sender.id = ?1 AND m.receiver.id = ?2) OR (m.sender.id = ?2 AND m.receiver.id = ?1) ORDER BY m.createdAt")
    List<Message> findConversation(Long userId1, Long userId2);

    List<Message> findByGroupId(Long groupId);

    List<Message> findByReceiverId(Long receiverId);
}
