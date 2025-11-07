package com.fitness.tracker.controller;

import com.fitness.tracker.dto.ProgressDTO;
import com.fitness.tracker.entity.Progress;
import com.fitness.tracker.model.ApiResponse;
import com.fitness.tracker.service.ProgressService;
import com.fitness.tracker.utils.ResponseHandler;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "*")
public class ProgressController {

    @Autowired
    private ProgressService progressService;

    @PostMapping
    public ResponseEntity<ApiResponse<Progress>> createProgress(@Valid @RequestBody ProgressDTO progressDTO) {
        try {
            Progress progress = progressService.createProgress(progressDTO);
            return ResponseHandler.success("Progress record created successfully", progress);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Progress>>> getProgressByUser(@PathVariable Long userId) {
        try {
            List<Progress> progressRecords = progressService.getProgressByUser(userId);
            return ResponseHandler.success("Progress records retrieved successfully", progressRecords);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/latest")
    public ResponseEntity<ApiResponse<Progress>> getLatestProgress(@PathVariable Long userId) {
        try {
            Progress progress = progressService.getLatestProgressByUser(userId);
            return ResponseHandler.success("Latest progress record retrieved successfully", progress);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/daily")
    public ResponseEntity<ApiResponse<Progress>> getOrCreateDailyProgress(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        try {
            Progress progress = progressService.getOrCreateDailyProgress(userId, date);
            return ResponseHandler.success("Daily progress record retrieved successfully", progress);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Progress>> getProgressById(@PathVariable Long id) {
        try {
            Progress progress = progressService.getProgressById(id);
            return ResponseHandler.success("Progress record retrieved successfully", progress);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Progress>> updateProgress(@PathVariable Long id, @Valid @RequestBody ProgressDTO progressDTO) {
        try {
            Progress progress = progressService.updateProgress(id, progressDTO);
            return ResponseHandler.success("Progress record updated successfully", progress);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProgress(@PathVariable Long id) {
        try {
            progressService.deleteProgress(id);
            return ResponseHandler.success("Progress record deleted successfully", null);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/calculate-bmi")
    public ResponseEntity<ApiResponse<Double>> calculateBMI(
            @RequestParam Double weight,
            @RequestParam Double height) {
        try {
            Double bmi = progressService.calculateBMI(weight, height);
            return ResponseHandler.success("BMI calculated successfully", bmi);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }
}