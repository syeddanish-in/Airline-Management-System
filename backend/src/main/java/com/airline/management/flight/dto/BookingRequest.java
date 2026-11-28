package com.airline.management.flight.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record BookingRequest(

    @NotNull(message = "Passenger ID is required")
    @Positive(message = "Passenger ID must be positive")
    Long passengerId,

    @NotNull(message = "Flight ID is required")
    @Positive(message = "Flight ID must be positive")
    Long flightId

) {
}
