package com.fitness.tracker.controller;

import com.fitness.tracker.dto.MealDTO;
import com.fitness.tracker.entity.Meal;
import com.fitness.tracker.model.ApiResponse;
import com.fitness.tracker.service.MealService;
import com.fitness.tracker.utils.ResponseHandler;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/meals")
@CrossOrigin(origins = "*")
public class MealController {

    @Autowired
    private MealService mealService;

    @PostMapping
    public ResponseEntity<ApiResponse<Meal>> createMeal(@Valid @RequestBody MealDTO mealDTO) {
        try {
            Meal meal = mealService.createMeal(mealDTO);
            return ResponseHandler.success("Meal created successfully", meal);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Meal>>> getMealsByUser(@PathVariable Long userId) {
        try {
            List<Meal> meals = mealService.getMealsByUser(userId);
            return ResponseHandler.success("Meals retrieved successfully", meals);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/date-range")
    public ResponseEntity<ApiResponse<List<Meal>>> getMealsByDateRange(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            List<Meal> meals = mealService.getMealsByUserAndDateRange(userId, startDate, endDate);
            return ResponseHandler.success("Meals retrieved successfully", meals);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Meal>> getMealById(@PathVariable Long id) {
        try {
            Meal meal = mealService.getMealById(id);
            return ResponseHandler.success("Meal retrieved successfully", meal);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Meal>> updateMeal(@PathVariable Long id, @Valid @RequestBody MealDTO mealDTO) {
        try {
            Meal meal = mealService.updateMeal(id, mealDTO);
            return ResponseHandler.success("Meal updated successfully", meal);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMeal(@PathVariable Long id) {
        try {
            mealService.deleteMeal(id);
            return ResponseHandler.success("Meal deleted successfully", null);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/calories-consumed")
    public ResponseEntity<ApiResponse<Double>> getTotalCaloriesConsumed(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        try {
            Double totalCalories = mealService.getTotalCaloriesConsumed(userId, date);
            return ResponseHandler.success("Total calories consumed retrieved successfully", totalCalories);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }
}