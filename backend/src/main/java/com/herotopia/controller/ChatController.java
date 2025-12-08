package com.herotopia.controller;

import com.herotopia.entity.Message;
import com.herotopia.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
public class ChatController {
    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private MessageRepository messageRepository;

    @MessageMapping("/chat.send")
    @SendTo("/topic/public")
    public Message sendMessage(@Payload Message message) {
        Message savedMessage = messageRepository.save(message);
        return savedMessage;
    }

    @MessageMapping("/chat.private")
    public void sendPrivateMessage(@Payload Message message) {
        Message savedMessage = messageRepository.save(message);
        messagingTemplate.convertAndSendToUser(
                message.getReceiver().getUsername(),
                "/queue/messages",
                savedMessage);
    }

    @RestController
    @RequestMapping("/api/messages")
    @CrossOrigin(origins = "*", maxAge = 3600)
    public static class MessageRestController {
        @Autowired
        private MessageRepository messageRepository;

        @GetMapping("/conversation/{userId1}/{userId2}")
        public List<Message> getConversation(@PathVariable Long userId1, @PathVariable Long userId2) {
            return messageRepository.findConversation(userId1, userId2);
        }

        @GetMapping("/group/{groupId}")
        public List<Message> getGroupMessages(@PathVariable Long groupId) {
            return messageRepository.findByGroupId(groupId);
        }
    }
}
