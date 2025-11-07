package com.fitness.tracker.controller;

import com.fitness.tracker.dto.WorkoutDTO;
import com.fitness.tracker.entity.Workout;
import com.fitness.tracker.model.ApiResponse;
import com.fitness.tracker.service.WorkoutService;
import com.fitness.tracker.utils.ResponseHandler;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/workouts")
@CrossOrigin(origins = "*")
public class WorkoutController {

    @Autowired
    private WorkoutService workoutService;

    @PostMapping
    public ResponseEntity<ApiResponse<Workout>> createWorkout(@Valid @RequestBody WorkoutDTO workoutDTO) {
        try {
            Workout workout = workoutService.createWorkout(workoutDTO);
            return ResponseHandler.success("Workout created successfully", workout);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Workout>>> getWorkoutsByUser(@PathVariable Long userId) {
        try {
            List<Workout> workouts = workoutService.getWorkoutsByUser(userId);
            return ResponseHandler.success("Workouts retrieved successfully", workouts);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/date-range")
    public ResponseEntity<ApiResponse<List<Workout>>> getWorkoutsByDateRange(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            List<Workout> workouts = workoutService.getWorkoutsByUserAndDateRange(userId, startDate, endDate);
            return ResponseHandler.success("Workouts retrieved successfully", workouts);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Workout>> getWorkoutById(@PathVariable Long id) {
        try {
            Workout workout = workoutService.getWorkoutById(id);
            return ResponseHandler.success("Workout retrieved successfully", workout);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Workout>> updateWorkout(@PathVariable Long id, @Valid @RequestBody WorkoutDTO workoutDTO) {
        try {
            Workout workout = workoutService.updateWorkout(id, workoutDTO);
            return ResponseHandler.success("Workout updated successfully", workout);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteWorkout(@PathVariable Long id) {
        try {
            workoutService.deleteWorkout(id);
            return ResponseHandler.success("Workout deleted successfully", null);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/calories-burned")
    public ResponseEntity<ApiResponse<Double>> getTotalCaloriesBurned(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        try {
            Double totalCalories = workoutService.getTotalCaloriesBurned(userId, date);
            return ResponseHandler.success("Total calories burned retrieved successfully", totalCalories);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }
}