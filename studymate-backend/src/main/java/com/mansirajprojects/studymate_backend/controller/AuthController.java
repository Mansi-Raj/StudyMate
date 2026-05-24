package com.mansirajprojects.studymate_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.mansirajprojects.studymate_backend.model.User;
import com.mansirajprojects.studymate_backend.repository.UserRepository;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    public record RegisterRequest(String email, String name, String password) {}
    public record DeleteRequest(String email) {}

    // Instantly registers the user without sending a code
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        if (userRepository.findByEmail(req.email()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already in use.");
        }

        User user = new User();
        user.setEmail(req.email());
        user.setName(req.name());
        user.setPassword(passwordEncoder.encode(req.password()));
        user.setRole("ROLE_USER");
        
        userRepository.save(user);

        return ResponseEntity.ok("Registration successful.");
    }

    // Instantly deletes the user account
    @PostMapping("/delete")
    public ResponseEntity<?> deleteAccount(@RequestBody DeleteRequest req) {
        Optional<User> userOpt = userRepository.findByEmail(req.email());
        if (userOpt.isPresent()) {
            userRepository.delete(userOpt.get());
            return ResponseEntity.ok("Account deleted.");
        }
        return ResponseEntity.badRequest().body("User not found.");
    }
}