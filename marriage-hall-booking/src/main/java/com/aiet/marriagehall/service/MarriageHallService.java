package com.aiet.marriagehall.service;

import java.time.LocalDate;
import java.util.List;
import com.aiet.marriagehall.dto.HallBookingDTO;

public interface MarriageHallService {
    HallBookingDTO create(HallBookingDTO dto);
    List<HallBookingDTO> getAll();
    HallBookingDTO getById(Integer id);
    HallBookingDTO update(Integer id, HallBookingDTO dto);
    void delete(Integer id);
    List<HallBookingDTO> findByDates(LocalDate start, LocalDate end);
    List<HallBookingDTO> findByCapacity(Integer minCapacity);
    List<HallBookingDTO> findByStatus(String status);
}
