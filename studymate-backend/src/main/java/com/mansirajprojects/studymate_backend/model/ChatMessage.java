package com.mansirajprojects.studymate_backend.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "chat_messages")
@Data // Lombok automatically generates getters, setters, equals, and toString methods
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Indicates if the message is from the "user" or the "ai"
    @Column(nullable = false)
    private String role; 

    // columnDefinition = "TEXT" is required because AI responses can be very long
    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    // CRITICAL: Links the message to the specific user who sent it
    // This prevents all users from seeing each other's chats
    @Column(nullable = false)
    private String userEmail; 

}