package com.mansirajprojects.studymate_backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mansirajprojects.studymate_backend.model.User;

// JpaRepository gives us built-in methods like save(), findAll(), findById() without writing SQL.
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
}