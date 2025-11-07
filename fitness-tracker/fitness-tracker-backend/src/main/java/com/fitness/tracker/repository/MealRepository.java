package com.fitness.tracker.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.fitness.tracker.entity.Meal;

@Repository
public interface MealRepository extends JpaRepository<Meal, Long> {
    List<Meal> findByUserId(Long userId);
    List<Meal> findByUserIdAndMealDateBetween(Long userId, LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT SUM(m.calories) FROM Meal m WHERE m.user.id = :userId AND m.mealDate = :date")
    Double findTotalCaloriesConsumedByUserAndDate(@Param("userId") Long userId, @Param("date") LocalDate date);
}