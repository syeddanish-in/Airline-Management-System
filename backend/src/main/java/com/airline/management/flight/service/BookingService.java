package com.airline.management.flight.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.airline.management.flight.model.Booking;
import com.airline.management.flight.model.BookingStatus;
import com.airline.management.flight.model.Flight;
import com.airline.management.flight.model.Passenger;
import com.airline.management.flight.repository.BookingRepository;
import com.airline.management.flight.repository.FlightRepository;
import com.airline.management.flight.repository.PassengerRepository;

import com.airline.management.flight.dto.BookingResponse;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.security.core.GrantedAuthority;

@Service
public class BookingService {

        private final BookingRepository bookingRepository;
        private final PassengerRepository passengerRepository;
        private final FlightRepository flightRepository;

        public BookingService(
                        BookingRepository bookingRepository,
                        PassengerRepository passengerRepository,
                        FlightRepository flightRepository) {

                this.bookingRepository = bookingRepository;
                this.passengerRepository = passengerRepository;
                this.flightRepository = flightRepository;
        }

        private boolean isAdmin() {
                Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

                return authentication.getAuthorities()
                                .stream()
                                .map(GrantedAuthority::getAuthority)
                                .anyMatch("ROLE_ADMIN"::equals);
        }

        private String getCurrentUserEmail() {
                Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

                if (authentication == null || !authentication.isAuthenticated()) {
                        throw new ResponseStatusException(
                                        HttpStatus.UNAUTHORIZED,
                                        "Authentication required");
                }

                return authentication.getName();
        }

        @Transactional
        public BookingResponse createBooking(Long passengerId, Long flightId) {

                Passenger passenger = passengerRepository.findById(passengerId)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND, "Passenger not found"));

                // Users can only create bookings for their own passenger profile.
                if (!isAdmin()
                                && !passenger.getEmail().equalsIgnoreCase(getCurrentUserEmail())) {
                        throw new ResponseStatusException(
                                        HttpStatus.FORBIDDEN,
                                        "You can only create bookings for your own passenger profile");
                }

                Flight flight = flightRepository.findById(flightId)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND, "Flight not found"));

                Booking booking = new Booking();

                booking.setBookingReference(
                                "AIR-" + UUID.randomUUID().toString()
                                                .substring(0, 8).toUpperCase());

                booking.setBookingDate(LocalDateTime.now());
                booking.setStatus(BookingStatus.CONFIRMED);
                booking.setTotalPrice(BigDecimal.valueOf(flight.getPrice()));
                booking.setPassenger(passenger);
                booking.setFlight(flight);

                return mapToResponse(bookingRepository.save(booking));
        }

        @Transactional(readOnly = true)
        public List<BookingResponse> getAllBookings() {

                return bookingRepository.findAll()
                                .stream()
                                .map(this::mapToResponse)
                                .toList();
        }

        @Transactional(readOnly = true)
        public BookingResponse getBookingById(Long id) {

                Booking booking = bookingRepository.findById(id)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND, "Booking not found"));

                return mapToResponse(booking);
        }

        @Transactional(readOnly = true)
        public BookingResponse getBookingByReference(String reference) {

                Booking booking = bookingRepository.findByBookingReference(reference)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND, "Booking not found"));

                return mapToResponse(booking);
        }

        @Transactional
        public BookingResponse cancelBooking(Long id) {

                Booking booking = bookingRepository.findById(id)
                                .orElseThrow(() -> new ResponseStatusException(
                                                HttpStatus.NOT_FOUND, "Booking not found"));

                if (booking.getStatus() == BookingStatus.CANCELLED) {
                        throw new ResponseStatusException(
                                        HttpStatus.CONFLICT,
                                        "Booking is already cancelled");
                }

                booking.setStatus(BookingStatus.CANCELLED);

                Booking updatedBooking = bookingRepository.save(booking);

                return mapToResponse(updatedBooking);
        }

        private BookingResponse mapToResponse(Booking booking) {

                Passenger passenger = booking.getPassenger();
                Flight flight = booking.getFlight();

                return new BookingResponse(
                                booking.getId(),
                                booking.getBookingReference(),
                                booking.getBookingDate(),
                                booking.getStatus(),
                                booking.getTotalPrice(),
                                passenger.getId(),
                                passenger.getFirstName() + " " + passenger.getLastName(),
                                flight.getId(),
                                flight.getFlightNumber(),
                                flight.getOrigin(),
                                flight.getDestination());
        }
}
