package com.aiet.marriagehall.service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.aiet.marriagehall.dto.HallBookingDTO;
import com.aiet.marriagehall.entity.MarriageHallBooking;
import com.aiet.marriagehall.exception.BadRequestException;
import com.aiet.marriagehall.exception.ResourceNotFoundException;
import com.aiet.marriagehall.repository.MarriageHallRepository;

@Service
@Transactional
public class MarriageHallServiceImpl implements MarriageHallService {
    private final MarriageHallRepository repository;
    public MarriageHallServiceImpl(MarriageHallRepository repository) { this.repository = repository; }

    @Override public HallBookingDTO create(HallBookingDTO dto) {
        MarriageHallBooking booking = toEntity(dto);
        checkHallConflict(booking, null);
        return toDTO(repository.save(booking));
    }
    @Override @Transactional(readOnly = true) public List<HallBookingDTO> getAll() {
        return repository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }
    @Override @Transactional(readOnly = true) public HallBookingDTO getById(Integer id) {
        return toDTO(getEntity(id));
    }
    @Override public HallBookingDTO update(Integer id, HallBookingDTO dto) {
        MarriageHallBooking existing = getEntity(id);
        MarriageHallBooking updated = toEntity(dto);
        updated.setBookingId(existing.getBookingId());
        checkHallConflict(updated, id);
        return toDTO(repository.save(updated));
    }
    @Override public void delete(Integer id) { repository.delete(getEntity(id)); }
    @Override @Transactional(readOnly = true) public List<HallBookingDTO> findByDates(LocalDate start, LocalDate end) {
        if (start == null || end == null || end.isBefore(start)) throw new BadRequestException("Enter a valid date range (end date must not be before start date)");
        return repository.findByEventDateBetween(start, end).stream().map(this::toDTO).collect(Collectors.toList());
    }
    @Override @Transactional(readOnly = true) public List<HallBookingDTO> findByCapacity(Integer minCapacity) {
        if (minCapacity == null || minCapacity <= 50) throw new BadRequestException("Minimum capacity must be greater than 50");
        return repository.findByHallCapacityGreaterThanEqual(minCapacity).stream().map(this::toDTO).collect(Collectors.toList());
    }
    @Override @Transactional(readOnly = true) public List<HallBookingDTO> findByStatus(String status) {
        if (status == null || status.isBlank()) throw new BadRequestException("Booking status is required");
        return repository.findByBookingStatusIgnoreCase(status.trim()).stream().map(this::toDTO).collect(Collectors.toList());
    }
    private MarriageHallBooking getEntity(Integer id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
    }
    private void checkHallConflict(MarriageHallBooking booking, Integer currentId) {
        if (!"CANCELLED".equalsIgnoreCase(booking.getBookingStatus())) {
            boolean conflict = repository.findByHallNameIgnoreCaseAndEventDate(booking.getHallName().trim(), booking.getEventDate())
                .stream().anyMatch(existing -> !"CANCELLED".equalsIgnoreCase(existing.getBookingStatus())
                    && (currentId == null || !existing.getBookingId().equals(currentId)));
            if (conflict) throw new BadRequestException("This hall is already booked for the selected date. Choose another hall or date.");
        }
    }
    private MarriageHallBooking toEntity(HallBookingDTO dto) {
        MarriageHallBooking e = new MarriageHallBooking();
        e.setCustomerName(dto.getCustomerName().trim()); e.setHallName(dto.getHallName().trim());
        e.setEventDate(dto.getEventDate()); e.setHallCapacity(dto.getHallCapacity());
        e.setRentAmount(dto.getRentAmount()); e.setBookingStatus(dto.getBookingStatus().trim().toUpperCase());
        return e;
    }
    private HallBookingDTO toDTO(MarriageHallBooking e) {
        HallBookingDTO d = new HallBookingDTO(); d.setBookingId(e.getBookingId());
        d.setCustomerName(e.getCustomerName()); d.setHallName(e.getHallName()); d.setEventDate(e.getEventDate());
        d.setHallCapacity(e.getHallCapacity()); d.setRentAmount(e.getRentAmount()); d.setBookingStatus(e.getBookingStatus());
        return d;
    }
}
