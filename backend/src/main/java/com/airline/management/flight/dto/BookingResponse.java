package com.airline.management.flight.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.airline.management.flight.model.BookingStatus;

public record BookingResponse(
    Long id,
    String bookingReference,
    LocalDateTime bookingDate,
    BookingStatus status,
    BigDecimal totalPrice,
    Long passengerId,
    String passengerName,
    Long flightId,
    String flightNumber,
    String origin,
    String destination
) {
}
