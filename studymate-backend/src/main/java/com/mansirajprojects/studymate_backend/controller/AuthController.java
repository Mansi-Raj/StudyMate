package com.mansirajprojects.studymate_backend.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mansirajprojects.studymate_backend.model.User;
import com.mansirajprojects.studymate_backend.repository.UserRepository;
import com.mansirajprojects.studymate_backend.security.JwtUtil;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private UserDetailsService userDetailsService;

    public record RegisterRequest(String email, String name, String password) {}
    public record DeleteRequest(String email) {}
    public record LoginRequest(String email, String password) {} 
    public record AuthResponse(String jwt, String name) {}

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

    //LOGIN ENDPOINT
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(req.email(), req.password())
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Incorrect email or password");
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(req.email());
        final String jwt = jwtUtil.generateToken(userDetails.getUsername());
        
        // Fetch the user's name to send back to the frontend
        User user = userRepository.findByEmail(req.email()).get();

        return ResponseEntity.ok(new AuthResponse(jwt, user.getName()));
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