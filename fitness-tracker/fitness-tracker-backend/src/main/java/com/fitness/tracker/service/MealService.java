package com.fitness.tracker.service;

import java.time.LocalDate;
import java.util.List;

import com.fitness.tracker.dto.MealDTO;
import com.fitness.tracker.entity.Meal;

public interface MealService {
    Meal createMeal(MealDTO mealDTO);
    Meal getMealById(Long id);
    List<Meal> getMealsByUser(Long userId);
    List<Meal> getMealsByUserAndDateRange(Long userId, LocalDate startDate, LocalDate endDate);
    Meal updateMeal(Long id, MealDTO mealDTO);
    void deleteMeal(Long id);
    Double getTotalCaloriesConsumed(Long userId, LocalDate date);
}