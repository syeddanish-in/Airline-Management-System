package com.airline.management.flight.controller;

import com.airline.management.flight.dto.AuthResponse;
import com.airline.management.flight.dto.RegisterRequest;
import com.airline.management.flight.model.User;
import com.airline.management.flight.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        User user = authService.register(request);

        AuthResponse response = new AuthResponse(
                user.getId(),
                user.getEmail(),
                user.getRole().name(),
                "Registration successful");

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}