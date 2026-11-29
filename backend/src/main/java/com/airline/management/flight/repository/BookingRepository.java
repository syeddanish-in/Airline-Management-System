package com.airline.management.flight.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.airline.management.flight.model.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    Optional<Booking> findByBookingReference(String bookingReference);

    List<Booking> findByPassenger_Id(Long passengerId);

    List<Booking> findByFlight_Id(Long flightId);

    List<Booking> findByPassenger_EmailIgnoreCase(String email);

    Optional<Booking> findByBookingReferenceAndPassenger_EmailIgnoreCase(
            String reference, String email);
}
