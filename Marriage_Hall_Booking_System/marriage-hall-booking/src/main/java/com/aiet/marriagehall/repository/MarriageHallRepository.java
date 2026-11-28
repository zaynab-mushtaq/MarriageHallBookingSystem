package com.aiet.marriagehall.repository;

import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.aiet.marriagehall.entity.MarriageHallBooking;

public interface MarriageHallRepository extends JpaRepository<MarriageHallBooking, Integer> {
    List<MarriageHallBooking> findByEventDateBetween(LocalDate start, LocalDate end);
    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(Integer capacity);
    List<MarriageHallBooking> findByBookingStatusIgnoreCase(String status);
    List<MarriageHallBooking> findByHallNameIgnoreCaseAndEventDate(String hallName, LocalDate eventDate);
}
