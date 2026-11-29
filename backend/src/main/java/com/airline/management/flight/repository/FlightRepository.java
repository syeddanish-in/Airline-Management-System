package com.airline.management.flight.repository;

import java.util.List;

import com.airline.management.flight.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    @Query("""
            SELECT f FROM Flight f
            WHERE LOWER(f.origin) = LOWER(COALESCE(:origin, f.origin))
              AND LOWER(f.destination) = LOWER(COALESCE(:destination, f.destination))
              AND f.price >= COALESCE(:minPrice, f.price)
              AND f.price <= COALESCE(:maxPrice, f.price)
            ORDER BY f.price ASC
            """)
    List<Flight> searchFlights(
            @Param("origin") String origin,
            @Param("destination") String destination,
            @Param("minPrice") Double minPrice,
            @Param("maxPrice") Double maxPrice);
}
