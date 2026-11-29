package com.airline.management.flight.dto;

public record AuthResponse(
        Long id,
        String email,
        String role,
        String token,
        String message) {
}