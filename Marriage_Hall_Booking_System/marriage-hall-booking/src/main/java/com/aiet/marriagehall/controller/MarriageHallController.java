package com.aiet.marriagehall.controller;

import java.time.LocalDate;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import com.aiet.marriagehall.dto.HallBookingDTO;
import com.aiet.marriagehall.service.MarriageHallService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;

@RestController
@RequestMapping("/api/v1/hall-bookings")
@CrossOrigin
@Validated
public class MarriageHallController {
    private final MarriageHallService service;
    public MarriageHallController(MarriageHallService service) { this.service = service; }

    @PostMapping public ResponseEntity<HallBookingDTO> create(@Valid @RequestBody HallBookingDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }
    @GetMapping public ResponseEntity<List<HallBookingDTO>> getAll() { return ResponseEntity.ok(service.getAll()); }
    @GetMapping("/{id}") public ResponseEntity<HallBookingDTO> getById(@PathVariable @Min(1) Integer id) { return ResponseEntity.ok(service.getById(id)); }
    @PutMapping("/{id}") public ResponseEntity<HallBookingDTO> update(@PathVariable @Min(1) Integer id, @Valid @RequestBody HallBookingDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable @Min(1) Integer id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }
    @GetMapping("/reports/dates") public ResponseEntity<List<HallBookingDTO>> byDates(
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return ResponseEntity.ok(service.findByDates(start, end));
    }
    @GetMapping("/reports/capacity") public ResponseEntity<List<HallBookingDTO>> byCapacity(@RequestParam @Min(51) Integer minCapacity) {
        return ResponseEntity.ok(service.findByCapacity(minCapacity));
    }
    @GetMapping("/reports/status") public ResponseEntity<List<HallBookingDTO>> byStatus(@RequestParam String status) {
        return ResponseEntity.ok(service.findByStatus(status));
    }
}
